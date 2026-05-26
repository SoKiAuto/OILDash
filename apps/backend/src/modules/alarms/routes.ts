import {
  FastifyInstance
} from "fastify";

import {
  prisma
} from "../../db/prisma.js";

export async function
alarmRoutes(
  app: FastifyInstance
) {

  // =====================================
  // ACTIVE ALARMS
  // =====================================

  app.get(
    "/alarms/active",
    async (
      request: any,
      reply
    ) => {

      try {

        const site =
          request.query.site;

        const device =
          request.query.device;

        // =========================
        // FILTER
        // =========================

        const where: any = {

          OR: [

            {
              alarm: true
            },

            {
              fault: true
            },

            {
              channelFault: true
            }

          ]

        };

        // =========================
        // SITE FILTER
        // =========================

        if (site) {

          where.device = {

            site: {

              OR: [

                {
                  id: site
                },

                {
                  code: site
                }

              ]

            }

          };

        }

        // =========================
        // DEVICE FILTER
        // =========================

        if (device) {

          where.device = {

            OR: [

              {
                id: device
              },

              {
                code: device
              }

            ]

          };

        }

        // =========================
        // QUERY
        // =========================

        const alarms =
          await prisma.liveValue.findMany({

            where,

            include: {

              device: {

                include: {

                  site: true

                }

              },

              tag: true

            },

            orderBy: {

              timestamp:
                "desc"

            }

          });

        // =========================
        // FORMAT
        // =========================

        const final =
          alarms.map(
            (item) => {

              let severity =
                "info";

              if (
                item.channelFault
              ) {

                severity =
                  "critical";

              }
              else if (
                item.fault
              ) {

                severity =
                  "high";

              }
              else if (
                item.alarm
              ) {

                severity =
                  "medium";

              }

              return {

                id:
                  item.id,

                timestamp:
                  item.timestamp,

                severity,

                site:
                  item.device.site
                    .name,

                siteCode:
                  item.device.site
                    .code,

                device:
                  item.device.name,

                deviceCode:
                  item.device.code,

                tag:
                  item.tag.tag,

                label:
                  item.tag.label,

                value:
                  item.value,

                valueString:
                  item.valueString,

                raw:
                  item.raw,

                unit:
                  item.tag.unit,

                alarm:
                  item.alarm,

                fault:
                  item.fault,

                channelFault:
                  item.channelFault,

                lowAlarm:
                  item.lowAlarmActive,

                highAlarm:
                  item.highAlarmActive,

                lowFault:
                  item.lowFaultActive,

                highFault:
                  item.highFaultActive

              };

            }
          );

        // =========================
        // SUMMARY
        // =========================

        const critical =
          final.filter(

            (x) =>
              x.severity ===
              "critical"

          ).length;

        const high =
          final.filter(

            (x) =>
              x.severity ===
              "high"

          ).length;

        const medium =
          final.filter(

            (x) =>
              x.severity ===
              "medium"

          ).length;

        // =========================
        // RESPONSE
        // =========================

        return {

          summary: {

            total:
              final.length,

            critical,

            high,

            medium

          },

          alarms:
            final

        };

      } catch (err) {

        console.log(err);

        return reply
          .code(500)
          .send({

            error:
              "alarm api failed"

          });

      }

    }
  );

}