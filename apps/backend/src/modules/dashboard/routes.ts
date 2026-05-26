import {
  FastifyInstance
} from "fastify";

import {
  prisma
} from "../../db/prisma.js";

export async function
dashboardRoutes(
  app: FastifyInstance
) {

  app.get(
    "/dashboard/global",

    async (
      request,
      reply
    ) => {

      try {

        const sites =
          await prisma.site.findMany({

            include: {

              devices: {

                include: {

                  runtime: true,

                  tags: true,

                  liveValues: {

                    orderBy: {

                      timestamp:
                        "desc"

                    }

                  }

                }

              }

            }

          });

        // =====================================
        // SITE CARDS
        // =====================================

        const siteCards =
          sites.map(

            (site) => {

              const devices =
                site.devices;

              // =========================
              // TAGS
              // =========================

              const totalTags =
                devices.reduce(

                  (sum, device) =>

                    sum +

                    device.tags.length,

                  0

                );

              // =========================
              // ALARMS
              // =========================

              const activeAlarms =
                devices.reduce(

                  (sum, device) =>

                    sum +

                    device.liveValues.filter(

                      (x) => x.alarm

                    ).length,

                  0

                );

              // =========================
              // CHANNEL FAULTS
              // =========================

              const activeChannelFaults =
                devices.reduce(

                  (sum, device) =>

                    sum +

                    device.liveValues.filter(

                      (x) => x.channelFault

                    ).length,

                  0

                );

              // =========================
              // ONLINE DEVICES
              // =========================

              const onlineDevices =
                devices.filter(

                  (device) => {

                    const latest =
                      device.liveValues[0];

                    if (!latest)
                      return false;

                    const diff =
                      Date.now()

                      -

                      new Date(
                        latest.timestamp
                      ).getTime();

                    return diff < 30000;

                  }

                ).length;

              // =========================
              // RUNTIME FAULTS
              // =========================

              const faultedDevices =
                devices.filter(

                  (device) =>

                    device.runtime
                      ?.isFaulted

                ).length;

              return {

                id:
                  site.id,

                code:
                  site.code,

                name:
                  site.name,

                region:
                  site.region,

                latitude:
                  site.latitude,

                longitude:
                  site.longitude,

                healthScore:
                  site.healthScore,

                isActive:
                  site.isActive,

                totalDevices:
                  devices.length,

                totalTags,

                onlineDevices,

                offlineDevices:
                  devices.length
                  -
                  onlineDevices,

                faultedDevices,

                activeAlarms,

                activeChannelFaults

              };

            }

          );

        // =====================================
        // GLOBAL SUMMARY
        // =====================================

        const summary = {

          totalSites:
            siteCards.length,

          totalDevices:
            siteCards.reduce(

              (acc, site) =>

                acc +
                site.totalDevices,

              0

            ),

          totalTags:
            siteCards.reduce(

              (acc, site) =>

                acc +
                site.totalTags,

              0

            ),

          onlineDevices:
            siteCards.reduce(

              (acc, site) =>

                acc +
                site.onlineDevices,

              0

            ),

          offlineDevices:
            siteCards.reduce(

              (acc, site) =>

                acc +
                site.offlineDevices,

              0

            ),

          faultedDevices:
            siteCards.reduce(

              (acc, site) =>

                acc +
                site.faultedDevices,

              0

            ),

          activeAlarms:
            siteCards.reduce(

              (acc, site) =>

                acc +
                site.activeAlarms,

              0

            ),

          activeChannelFaults:
            siteCards.reduce(

              (acc, site) =>

                acc +
                site.activeChannelFaults,

              0

            )

        };

        // =====================================
        // RECENT EVENTS
        // =====================================

        const recentEvents =
          await prisma.event.findMany({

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

            take: 100

          });

        // =====================================
        // CRITICAL DEVICES
        // =====================================

        const criticalDevices =
          [];

        for (
          const site
          of sites
        ) {

          for (
            const device
            of site.devices
          ) {

            const alarms =
              device.liveValues.filter(

                (x) =>

                  x.alarm ||
                  x.fault ||
                  x.channelFault

              ).length;

            if (
              alarms > 0
            ) {

              criticalDevices.push({

                site:
                  site.name,

                device:
                  device.code,

                alarmCount:
                  alarms

              });

            }

          }

        }

        return {

          summary,

          sites:
            siteCards,

          criticalDevices,

          recentEvents

        };

      }

      catch (err) {

        console.log(err);

        return reply
          .code(500)
          .send({

            error:
              "dashboard failed"

          });

      }

    }

  );

}