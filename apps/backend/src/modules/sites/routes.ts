import {
  FastifyInstance
} from "fastify";

import {
  prisma
} from "../../db/prisma.js";

export async function siteRoutes(
  app: FastifyInstance
) {

  // =====================================
  // GET ALL SITES
  // =====================================

  app.get(
    "/sites",
    async () => {

      const sites =
        await prisma.site.findMany({

          include: {

            devices: {

              select: {
                id: true
              }

            }

          },

          orderBy: {
            name: "asc"
          }

        });

      return sites.map((site) => ({

        ...site,

        totalDevices:
          site.devices.length

      }));

    }
  );

  // =====================================
  // GET SINGLE SITE
  // =====================================

  app.get(
    "/sites/:id",
    async (request, reply) => {

      const { id } =
        request.params as any;

      const site =
        await prisma.site.findUnique({

          where: {
            id
          },

          include: {

            devices: true

          }

        });

      if (!site) {

        return reply.code(404).send({

          error:
            "Site not found"

        });

      }

      return site;

    }
  );

  // =====================================
  // CREATE SITE
  // =====================================

  app.post(
    "/sites",
    async (request) => {

      const body =
        request.body as any;

      const site =
        await prisma.site.create({

          data: {

            id:
              body.id,

            name:
              body.name,

            code:
              body.code,

            description:
              body.description,

            latitude:
              body.latitude,

            longitude:
              body.longitude,

            address:
              body.address,

            region:
              body.region,

            state:
              body.state,

            country:
              body.country ||

              "India",

            healthScore:
              body.healthScore ||

              100

          }

        });

      return site;

    }
  );

  // =====================================
  // UPDATE SITE
  // =====================================

  app.put(
    "/sites/:id",
    async (request, reply) => {

      const { id } =
        request.params as any;

      const body =
        request.body as any;

      try {

        const site =
          await prisma.site.update({

            where: {
              id
            },

            data: {

              name:
                body.name,

              code:
                body.code,

              description:
                body.description,

              latitude:
                body.latitude,

              longitude:
                body.longitude,

              address:
                body.address,

              region:
                body.region,

              state:
                body.state,

              country:
                body.country,

              healthScore:
                body.healthScore,

              isActive:
                body.isActive

            }

          });

        return site;

      }

      catch {

        return reply.code(404).send({

          error:
            "Site not found"

        });

      }

    }
  );

  // =====================================
  // DELETE SITE
  // =====================================

  app.delete(
    "/sites/:id",
    async (request, reply) => {

      const { id } =
        request.params as any;

      try {

        await prisma.site.delete({

          where: {
            id
          }

        });

        return {

          success: true

        };

      }

      catch {

        return reply.code(404).send({

          error:
            "Site not found"

        });

      }

    }
  );

}