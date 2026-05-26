import { prisma }
from "../../db/prisma.js";

const GBL_TAGS = [

  "speedTarget",
  "ffString",
  "state",
  "TimAct",
  "NotArmed",
  "ttr",
  "tf",
  "hours",
  "minutes",
  "isFaulted",
  "sb",
  "configTerminals",
  "ClientDHCPAddr"

];

export async function syncGlobalTags(
  deviceId: string,
  gbl: any
) {

  if (!gbl) return;

  for (const key of GBL_TAGS) {

    const rawValue =
      gbl[key];

    if (
      rawValue === undefined
    ) continue;

    const tagName =
      `gbl:${key}`;

    // =========================
    // FIND / CREATE TAG
    // =========================

    let tag =
  await prisma.tag.findFirst({

    where: {

      deviceId,

      tag:
        tagName

    }

  });

    if (!tag) {

      tag =
        await prisma.tag.create({

          data: {

            deviceId,

            tag: tagName,

            terminal: "gbl",

            channel: key,

            label: key,

            type: "global",

            category: "runtime"

          }

        });

    }

    // =========================
    // TYPE DETECTION
    // =========================

    const numberValue =
      Number(rawValue);

    const isNumeric =
      !isNaN(numberValue);

    // =========================
    // UPSERT LIVE
    // =========================

    await prisma.liveValue.upsert({

      where: {

        tagId: tag.id

      },

      update: {

        deviceId,

        value:
          isNumeric
            ? numberValue
            : null,

        valueString:
          String(rawValue),

        timestamp:
          new Date()

      },

      create: {

        deviceId,

        tagId:
          tag.id,

        value:
          isNumeric
            ? numberValue
            : null,

        valueString:
          String(rawValue),

        timestamp:
          new Date()

      }

    });

  }

}