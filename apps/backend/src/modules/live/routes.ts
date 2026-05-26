import {
  FastifyInstance
} from "fastify";

import {
  prisma
} from "../../db/prisma.js";

export async function
liveRoutes(
  app: FastifyInstance
) {

  // =====================================
  // DEVICE LIVE API
  // =====================================

  app.get(
    "/device/:id/live",
    async (
      request: any,
      reply
    ) => {

      try {

        const id =
          request.params.id;

        // =========================
        // DEVICE
        // =========================

        const device =
          await prisma.device.findFirst({

            where: {

              OR: [

                {
                  id
                },

                {
                  code: id
                }

              ]

            },

            include: {

              site: true

            }

          });

        if (!device) {

          return reply
            .code(404)
            .send({

              error:
                "device not found"

            });

        }

        // =========================
        // RUNTIME
        // =========================

        const runtime =
          await prisma.deviceRuntime.findUnique({

            where: {
              deviceId:
                device.id
            }

          });

        // =========================
        // LIVE VALUES
        // =========================

        const live =
          await prisma.liveValue.findMany({

            where: {
              deviceId:
                device.id
            },

            include: {

              tag: true

            },

            orderBy: {

              tag: {
                terminal:
                  "asc"
              }

            }

          });

        // =========================
        // RECENT EVENTS
        // =========================

        const recentEvents =
          await prisma.event.findMany({

            where: {
              deviceId:
                device.id
            },

            orderBy: {
              timestamp:
                "desc"
            },

            take: 20

          });

        // =========================
        // SUMMARY
        // =========================

        const alarmCount =
          live.filter(

            (x) =>
              x.alarm

          ).length;

        const faultCount =
          live.filter(

            (x) =>
              x.fault

          ).length;

        const channelFaults =
          live.filter(

            (x) =>
              x.channelFault

          ).length;

        // ONLINE CHECK
        const latest =
          live
            .sort(

              (a, b) =>

                new Date(
                  b.timestamp
                ).getTime()

                -

                new Date(
                  a.timestamp
                ).getTime()

            )[0];

        let online =
          false;

        if (latest) {

          const diff =
            Date.now()

            -

            new Date(
              latest.timestamp
            ).getTime();

          online =
            diff < 30000;

        }

        // =========================
        // RESPONSE
        // =========================

        return {

          device: {

            id:
              device.id,

            code:
              device.code,

            name:
              device.name,

            ipAddress:
              device.ipAddress,

            protocol:
              device.protocol,

            site:
              device.site

          },

          runtime,

          summary: {

            online,

            alarmCount,

            faultCount,

            channelFaults,

            totalTags:
              live.length,

            lastUpdate:
              latest?.timestamp ||
              null

          },

          live,

          recentEvents

        };

      } catch (err) {

        console.log(err);

        return reply
          .code(500)
          .send({

            error:
              "live api failed"

          });

      }

    }
  );

}