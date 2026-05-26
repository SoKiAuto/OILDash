import { prisma }
from "../../db/prisma.js";

export async function
importMetadata(

  deviceId: string,

  backup: any

) {

  const tags: any[] = [];

  // =====================================
  // PARSE BACKUP TAGS
  // =====================================

  Object.keys(backup).forEach((key) => {

    // =====================================
    // ONLY REAL IO TAGS
    // =====================================

    if (
      !/^t\d+:/i.test(key)
    ) {
      return;
    }

    const channel =
      key.split(":")[1]
        ?.toLowerCase();

    if (!channel)
      return;

    // =====================================
    // DETECT TYPE
    // =====================================

    let type = "unknown";

    if (
      channel.startsWith("in")
    ) {
      type = "analog_input";
    }

    else if (
      channel.startsWith("do")
    ) {
      type = "digital_output";
    }

    else if (
      channel.startsWith("ao")
    ) {
      type = "analog_output";
    }

    else if (
      channel.startsWith("rpm")
    ) {
      type = "rpm";
    }

    else if (
      channel.startsWith("sp")
    ) {
      type = "setpoint";
    }

    else if (
      channel.startsWith("di")
    ) {
      type = "digital_input";
    }

    else {

      // IGNORE UNKNOWNS
      return;

    }

    const item =
      backup[key];

    tags.push({

      deviceId,

      tag:
        key,

      terminal:
        key.split(":")[0],

      channel,

      label:
        item.Label || key,

      unit:
        item.UnitsText || "",

      type,

      category:
        "process",

      sensor:
        item.Sensor || "",

      sensorType:
        item.SenTyp || "",

      channelType:
        item.ChTyp || "",

      rangeLow:
        Number(
          item.CalLoInt || 0
        ),

      rangeHigh:
        Number(
          item.CalHiInt || 0
        ),

      gaugeLow:
        Number(
          item.GaugeLoInt || 0
        ),

      gaugeHigh:
        Number(
          item.GaugeHiInt || 0
        ),

      lowAlarm:
        Number(
          item.LoAlmSpVal || 0
        ),

      highAlarm:
        Number(
          item.HiAlmSpVal || 0
        ),

      lowSafety:
        Number(
          item.LoSafSpVal || 0
        ),

      highSafety:
        Number(
          item.HiSafSpVal || 0
        ),

      lowLimit:
        item.LowLimit
          ? Number(item.LowLimit)
          : null,

      highLimit:
        item.HiLimit
          ? Number(item.HiLimit)
          : null,

      filter:
        Number(
          item.FiltC || 0
        ),

      decimals:
        Number(
          item.UDecPlace || 0
        )

    });

  });

  console.log("");

  console.log(
    "===================="
  );

  console.log(
    "TOTAL PROCESS TAGS:"
  );

  console.log(
    tags.length
  );

  console.log(
    "===================="
  );

  console.log("");

  // =====================================
  // UPSERT TAGS
  // =====================================

  for (const tag of tags) {

const existingTag =
  await prisma.tag.findFirst({

    where: {

      deviceId:
        tag.deviceId,

      tag:
        tag.tag

    }

  });

if (existingTag) {

  await prisma.tag.update({

    where: {

      id:
        existingTag.id

    },

    data: tag

  });

}

else {

  await prisma.tag.create({

    data: tag

  });

}

  }

  console.log("");

console.log(
  "METADATA IMPORT COMPLETE"
);

console.log("");

return {

  totalTags:
    tags.length

};

}
