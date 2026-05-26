import { prisma }
from "../../db/prisma.js";

export async function
updateDeviceRuntime(
  deviceId: string,
  gbl: any
) {

  await prisma.deviceRuntime.upsert({

    where: {
      deviceId
    },

    update: {

      state:
        Number(gbl.state || 0),

      ffString:
        gbl.ffString || "",

      timAct:
        Number(gbl.TimAct || 0),

      notArmed:
        gbl.NotArmed === "1",

      ttr:
        Number(gbl.ttr || 0),

      tf:
        Number(gbl.tf || 0),

      hours:
        Number(gbl.hours || 0),

      minutes:
        Number(gbl.minutes || 0),

      isFaulted:
        gbl.isFaulted === "true",

      speedTarget:
        Number(gbl.speedTarget || 0),

      sb:
        gbl.sb === "true",

      configTerminals:
        Number(
          gbl.configTerminals || 0
        ),

      clientDHCPAddr:
        gbl.ClientDHCPAddr || ""

    },

    create: {

      deviceId,

      state:
        Number(gbl.state || 0),

      ffString:
        gbl.ffString || "",

      timAct:
        Number(gbl.TimAct || 0),

      notArmed:
        gbl.NotArmed === "1",

      ttr:
        Number(gbl.ttr || 0),

      tf:
        Number(gbl.tf || 0),

      hours:
        Number(gbl.hours || 0),

      minutes:
        Number(gbl.minutes || 0),

      isFaulted:
        gbl.isFaulted === "true",

      speedTarget:
        Number(gbl.speedTarget || 0),

      sb:
        gbl.sb === "true",

      configTerminals:
        Number(
          gbl.configTerminals || 0
        ),

      clientDHCPAddr:
        gbl.ClientDHCPAddr || ""

    }

  });

}