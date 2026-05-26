import Fastify from "fastify";

import cors from "@fastify/cors";

import multipart
from "@fastify/multipart";

import {
  siteRoutes
} from "./modules/sites/routes.js";

import {
  deviceRoutes
} from "./modules/devices/routes.js";

import {
  tagRoutes
} from "./modules/tags/routes.js";

import {
  importerRoutes
} from "./modules/importer/routes.js";

import {
  startAllDevices
} from "./services/acm/device-manager.service.js";

import {
  eventRoutes
} from "./modules/events/routes.js";

import {
  liveRoutes
} from "./modules/live/routes.js";

import {
  siteSummaryRoutes
} from "./modules/site-summary/routes.js";

import {
  dashboardRoutes
} from "./modules/dashboard/routes.js";


import {
  alarmRoutes
} from "./modules/alarms/routes.js";



const app = Fastify({
  logger: true
});

// =====================================
// CORS
// =====================================

await app.register(cors, {
  origin: true
});

// =====================================
// HEALTH
// =====================================

app.get("/", async () => {

  return {

    status: "ok",

    service:
      "Industrial Backend",

    time:
      new Date().toISOString()

  };

});

// =====================================
// ROUTES
// =====================================

await app.register(siteRoutes);

await app.register(deviceRoutes);

await app.register(tagRoutes);

await app.register(multipart);

await app.register(importerRoutes);

await app.register(
  eventRoutes
);

await app.register(
  liveRoutes
);

await app.register(
  siteSummaryRoutes
);

await app.register(
  dashboardRoutes
);


await app.register(
  alarmRoutes
);



// =====================================
// START SERVER
// =====================================

const start = async () => {

  try {

    await app.listen({

      port: 4100,

      host: "0.0.0.0"

    });

    console.log("");

    console.log(
      "================================="
    );

    console.log(
      " INDUSTRIAL BACKEND RUNNING "
    );

    console.log(
      "================================="
    );

    console.log("");

    console.log(
      "http://localhost:4100"
    );

    console.log("");

    // =====================================
    // START DEVICE ENGINES
    // =====================================

    await startAllDevices();

  }

  catch (err) {

    app.log.error(err);

    process.exit(1);

  }

};

start();