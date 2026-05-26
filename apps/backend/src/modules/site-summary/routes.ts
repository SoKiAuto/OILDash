import {
  FastifyInstance
} from "fastify";

import {
  prisma
} from "../../db/prisma.js";

export async function
siteSummaryRoutes(
  app: FastifyInstance
) {

  // =====================================
  // SITE SUMMARY
  // =====================================

  app.get(
    "/site/:id/summary",
    async (
      request: any,
      reply
    ) => {

      try {

        const id =
          request.params.id;

        // =========================
        // SITE
        // =========================

        const site =
          await prisma.site.findFirst({

            where: {

              OR: [

                {
                  id
                },

                {
                  code: id
                }

              ]

            }

          });

        if (!site) {

          return reply
            .code(404)
            .send({

              error:
                "site not found"

            });

        }

        // =========================
        // DEVICES
        // =========================

        const devices =
          await prisma.device.findMany({

            where: {
              siteId:
                site.id
            },

            include: {

              runtime: true,

              liveValues: true

            }

          });

        // =========================
        // BUILD DEVICE SUMMARY
        // =========================

        const finalDevices =
          devices.map(
            (device) => {

              const latest =
                device.liveValues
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

              const alarmCount =
                device.liveValues
                  .filter(

                    (x) =>
                      x.alarm

                  ).length;

              const faultCount =
                device.liveValues
                  .filter(

                    (x) =>
                      x.fault

                  ).length;

              const channelFaults =
                device.liveValues
                  .filter(

                    (x) =>
                      x.channelFault

                  ).length;

              return {

                id:
                  device.id,

                code:
                  device.code,

                name:
                  device.name,

                online,

                running:
                  device.runtime?.state === 1,

                faulted:
                  device.runtime?.isFaulted || false,

                alarmCount,

                faultCount,

                channelFaults,

                runtimeHours:
                  device.runtime?.hours || 0,

                lastUpdate:
                  latest?.timestamp || null

              };

            }
          );

        // =========================
        // TOTAL SUMMARY
        // =========================

        const totalDevices =
          finalDevices.length;

        const onlineDevices =
          finalDevices.filter(

            (x) =>
              x.online

          ).length;

        const faultedDevices =
          finalDevices.filter(

            (x) =>
              x.faulted

          ).length;

        const totalAlarms =
          finalDevices.reduce(

            (acc, d) =>

              acc +
              d.alarmCount,

            0

          );

        // =========================
        // RECENT EVENTS
        // =========================

        const recentEvents =
          await prisma.event.findMany({

            where: {

              device: {

                siteId:
                  site.id

              }

            },

            include: {

              device: true

            },

            orderBy: {

              timestamp:
                "desc"

            },

            take: 50

          });

        // =========================
        // RESPONSE
        // =========================

        return {

          site,

          summary: {

            totalDevices,

            onlineDevices,

            offlineDevices:
              totalDevices
              -
              onlineDevices,

            faultedDevices,

            totalAlarms

          },

          devices:
            finalDevices,

          recentEvents

        };

      } catch (err) {

        console.log(err);

        return reply
          .code(500)
          .send({

            error:
              "site summary failed"

          });

      }

    }
  );

}