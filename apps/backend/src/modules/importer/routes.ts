import { FastifyInstance } from "fastify";

import { prisma } from "../../db/prisma.js";

import {
  importMetadata
} from "../../services/acm/metadata.service.js";



export async function importerRoutes(
  app: FastifyInstance
) {

  app.post(
    "/import/backup",
    async (request, reply) => {

      try {

        const parts =
          request.parts();

        let deviceId = "";

        let filename = "";

        let fileContent = "";

        // =====================================
        // READ MULTIPART
        // =====================================

        for await (const part of parts) {

          // FIELD
          if (part.type === "field") {

            console.log(
              "FIELD:",
              part.fieldname,
              part.value
            );

            if (
              part.fieldname === "deviceId"
            ) {

              deviceId =
                String(part.value).trim();

            }

          }

          // FILE
          if (part.type === "file") {

            filename =
              part.filename;

            const chunks: Buffer[] = [];

            for await (
              const chunk of part.file
            ) {

              chunks.push(chunk);

            }

            fileContent =
              Buffer.concat(chunks)
                .toString();

          }

        }

        // =====================================
        // DEBUG
        // =====================================

        console.log("");
        console.log("========== DEBUG ==========");
        console.log("deviceId:", deviceId);
        console.log("filename:", filename);
        console.log("===========================");
        console.log("");

        // =====================================
        // VALIDATION
        // =====================================

        if (!deviceId) {

          return reply.code(400).send({
            error:
              "deviceId missing"
          });

        }

        // =====================================
        // FIND DEVICE
        // =====================================

        const allDevices =
          await prisma.device.findMany();

        console.log(
          "DATABASE DEVICES:",
          allDevices
        );

       const normalizedDeviceId =
  String(deviceId)
    .trim()
    .toLowerCase();

const device =
  await prisma.device.findFirst({

    where: {

      OR: [

        {
          id:
            normalizedDeviceId
        },

        {
          code:
            deviceId
        }

      ]

    }

  });

        console.log(
          "FOUND DEVICE:",
          device
        );

        if (!device) {

          return reply.code(404).send({
            error:
              "device not found"
          });

        }

        // =====================================
        // PARSE JSON
        // =====================================

        const rawJson =
          JSON.parse(fileContent);

        // =====================================
        // SAVE BACKUP
        // =====================================

        const backup =
          await prisma.backupConfig.create({

            data: {

              deviceId:
                device.id,

              filename,

              rawData:
                rawJson,

              metadata: {}

            }

          });

          // =====================================
// IMPORT METADATA
// =====================================

const metadataResult =
  await importMetadata(

    device.id,
    rawJson

  );

return {

  success: true,

  backupId:
    backup.id,

  totalTags:
    metadataResult.totalTags,

  device:
    device.name

};

      } catch (err) {

        console.log(err);

        return reply.code(500).send({
          error:
            "import failed"
        });

      }

    }
  );

}