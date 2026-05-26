import {
  FastifyInstance
} from "fastify";

import {
  prisma
} from "../../db/prisma.js";

export async function tagRoutes(
  app: FastifyInstance
) {

  // =====================================
  // GET ALL TAGS
  // =====================================

  app.get(
    "/tags",
    async () => {

      return await prisma.tag.findMany({

        include: {
          device: true
        }

      });

    }
  );

  // =====================================
  // CREATE TAG
  // =====================================

  app.post(
    "/tags",
    async (request) => {

      const body =
        request.body as any;

      return await prisma.tag.create({

        data: {

          deviceId:
            body.deviceId,

          tag:
            body.tag,

          label:
            body.label,

          terminal:
            body.terminal,

          channel:
            body.channel,

          unit:
            body.unit,

          type:
            body.type,

          sensorType:
            body.sensorType,

          enabled:
            body.enabled ?? true,

          rangeLow:
            body.rangeLow,

          rangeHigh:
            body.rangeHigh,

          alarmLow:
            body.alarmLow,

          alarmHigh:
            body.alarmHigh,

          faultLow:
            body.faultLow,

          faultHigh:
            body.faultHigh

        }

      });

    }
  );

}