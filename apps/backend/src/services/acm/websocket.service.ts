import { prisma } from "../../db/prisma.js";

import { mergeDeep }
from "./merge.service.js";

import {
  buildLiveTag
} from "./live-parser.service.js";

import {
  updateDeviceRuntime
} from "./runtime.service.js";

import { createRequire }
from "module";

const require =
  createRequire(import.meta.url);

const io =
  require("socket.io-client");

const deviceStates:
Record<string, any> = {};

export async function
startWebSocketCollector(
  device: any
) {

  const url =
    `http://${device.ipAddress}`;

  console.log("");
  console.log("======================");
  console.log(
    "CONNECTING DEVICE:",
    device.code
  );
  console.log(url);
  console.log("======================");

  deviceStates[device.id] = {};

  const socket = io(url, {

    transports: [
      "websocket",
      "polling"
    ],

    reconnection: true,

    reconnectionAttempts: Infinity,

    reconnectionDelay: 5000,

    timeout: 10000,

    forceNew: true,

    upgrade: true,

    rememberUpgrade: false,

    path: "/socket.io",

    secure: false,

    rejectUnauthorized: false

  });

  socket.on(
    "connect",
    () => {


socket.on(
  "refresh",
  () => {

    console.log(
      "REFRESH EVENT:",
      device.code
    );

  }
);

socket.on(
  "message",
  () => {

    console.log(
      "MESSAGE EVENT:",
      device.code
    );

  }
);

socket.on(
  "data",
  () => {

    console.log(
      "DATA EVENT:",
      device.code
    );

  }
);

socket.on(
  "update",
  () => {

    console.log(
      "UPDATE EVENT:",
      device.code
    );

  }
);


socket.on(
  "connect_error",
  (err: any) => {

    console.log("");

    console.log(
      "SOCKET CONNECT ERROR:",
      device.code
    );

    console.log(
      err.message
    );

  }
);



socket.on(
  "disconnect",
  (reason: any) => {

    console.log("");

    console.log(
      "SOCKET DISCONNECTED:",
      device.code
    );

    console.log(reason);

  }
);

      console.log("");
      console.log(
        "CONNECTED:",
        device.code
      );

    }
  );




  socket.on(
    "refresh",
    async (data: any) => {

      try {

        const parsed =
          typeof data === "string"
            ? JSON.parse(data)
            : data;

        // =====================================
        // MERGE DELTA STATE
        // =====================================

        mergeDeep(
          deviceStates[device.id],
          parsed
        );

        const state =
          deviceStates[device.id];

        // =====================================
        // UPDATE RUNTIME
        // =====================================

        await updateDeviceRuntime(
          device.id,
          state.gbl || {}
        );

        // =====================================
        // LOAD TAGS
        // =====================================

        const tags =
          await prisma.tag.findMany({

            where: {
              deviceId:
                device.id
            }

          });

        for (const tag of tags) {

          // skip gbl tags
          if (
            tag.terminal === "gbl"
          ) {
            continue;
          }

          const terminal =
            state[tag.terminal];

          if (!terminal)
            continue;

          const live =
            terminal[tag.channel];

          if (!live)
            continue;

          const finalTag =
            buildLiveTag({

              metadata: tag,

              live

            });

          await prisma.liveValue.upsert({

            where: {
              tagId: tag.id
            },

            update: {

              deviceId:
                device.id,

              value:
                finalTag.value,

              raw:
                finalTag.raw,

              channelFault:
                finalTag.channelFault,

              alarmState:
                finalTag.alarmState,

              lowAlarmActive:
                finalTag.lowAlarmActive,

              highAlarmActive:
                finalTag.highAlarmActive,

              alarm:
                finalTag.alarm,

              faultState:
                finalTag.faultState,

              lowFaultActive:
                finalTag.lowFaultActive,

              highFaultActive:
                finalTag.highFaultActive,

              fault:
                finalTag.fault,

              hiAlarmEnabled:
                finalTag.hiAlarmEnabled,

              loAlarmEnabled:
                finalTag.loAlarmEnabled,

              timestamp:
                new Date()

            },

            create: {

              deviceId:
                device.id,

              tagId:
                tag.id,

              value:
                finalTag.value,

              raw:
                finalTag.raw,

              channelFault:
                finalTag.channelFault,

              alarmState:
                finalTag.alarmState,

              lowAlarmActive:
                finalTag.lowAlarmActive,

              highAlarmActive:
                finalTag.highAlarmActive,

              alarm:
                finalTag.alarm,

              faultState:
                finalTag.faultState,

              lowFaultActive:
                finalTag.lowFaultActive,

              highFaultActive:
                finalTag.highFaultActive,

              fault:
                finalTag.fault,

              hiAlarmEnabled:
                finalTag.hiAlarmEnabled,

              loAlarmEnabled:
                finalTag.loAlarmEnabled,

              timestamp:
                new Date()

            }

          });

        }

      } catch (err) {

        console.log("");
        console.log(
          "WS ERROR:",
          device.code
        );

        console.log(err);

      }

    }
  );

}