import {
  FastifyInstance
} from "fastify";

import {
  prisma
} from "../../db/prisma.js";

export async function
eventRoutes(
  app: FastifyInstance
) {

  // =====================================
  // ALL EVENTS
  // =====================================

  app.get(
    "/events",
    async () => {

      const events =
        await prisma.event.findMany({

          orderBy: {

            timestamp:
              "desc"

          },

          take: 500,

          include: {

            device: {

              include: {

                site: true

              }

            }

          }

        });

      return events.map(

        (event) => ({

          ...event,

          deviceName:

            event.device?.code ||

            event.deviceId,

          siteName:

            event.device?.site?.name ||

            "Unknown Site"

        })

      );

    }
  );

  // =====================================
  // DEVICE EVENTS
  // =====================================

  app.get(
  "/events/site/:id",

  async (
    request: any
  ) => {

    const siteId =
      request.params.id;

    const events =
      await prisma.event.findMany({

        where: {

          device: {

            siteId

          }

        },

        include: {

          device: {

            include: {

              site: true

            }

          }

        },

        orderBy: {

          timestamp:
            "desc"

        },

        take: 500

      });

    return events.map(

      (event) => ({

        ...event,

        deviceName:

          event.device?.code ||

          event.deviceId,

        siteName:

          event.device?.site?.name ||

          "Unknown Site"

      })

    );

  }
);

}