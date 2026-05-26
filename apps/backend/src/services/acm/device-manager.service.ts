import { prisma }
from "../../db/prisma.js";

import {
  startWebSocketCollector
} from "./websocket.service.js";


import {
  startEventCollector
} from "./event.service.js";


export async function
startAllDevices() {

  const devices =
    await prisma.device.findMany();

  for (const device of devices) {

    startWebSocketCollector(
      device
    );


startEventCollector(
  device
);


  }

}