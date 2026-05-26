import "dotenv/config";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

  await prisma.site.createMany({

    data: [

      {
        code: "JOYPORE",
        name: "Joypore OCS",

        description:
          "Joypore Oil Collection Station",

        latitude: 27.267028,
        longitude: 95.369389,

        region: "Upper Assam",
        state: "Assam",

        healthScore: 98
      },

      {
        code: "HAPJAN",
        name: "Hapjan OCS",

        description:
          "Hapjan Oil Collection Station",

        latitude: 27.460472,
        longitude: 95.474556,

        region: "Upper Assam",
        state: "Assam",

        healthScore: 96
      },

      {
        code: "MAKUM",
        name: "Makum OCS",

        description:
          "Makum Oil Collection Station",

        latitude: 27.470712,
        longitude: 95.425192,

        region: "Upper Assam",
        state: "Assam",

        healthScore: 92
      },

      {
        code: "HAVEDA",
        name: "Haveda OCS",

        description:
          "Haveda Oil Collection Station",

        latitude: 27.460586,
        longitude: 95.417578,

        region: "Upper Assam",
        state: "Assam",

        healthScore: 95
      }

    ],

    skipDuplicates: true

  });

  console.log(
    "Sites seeded successfully"
  );
}

main()
  .catch(console.error)
  .finally(async () => {

    await prisma.$disconnect();

  });