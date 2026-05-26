import {
  FastifyInstance
} from "fastify";

import {
  prisma
} from "../../db/prisma.js";

export async function deviceRoutes(
  app: FastifyInstance
) {

  // =====================================
  // GET DEVICES
  // =====================================

  app.get(
    "/devices",
    async () => {

      return await prisma.device.findMany({

        include: {

          site: true

        }

      });

    }
  );

  // =====================================
  // CREATE DEVICE
  // =====================================

  app.post(
    "/devices",
    async (request) => {

      const body =
        request.body as any;

      return await prisma.device.create({

        data: {

          id:
            body.id,

          siteId:
            body.siteId,

          code:
            body.code,

          name:
            body.name,

          ipAddress:
            body.ipAddress,

          protocol:
            body.protocol

        }

      });

    }
  );

}