-- CreateTable
CREATE TABLE "Site" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "address" TEXT,
    "region" TEXT,
    "state" TEXT,
    "country" TEXT DEFAULT 'India',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "healthScore" DOUBLE PRECISION DEFAULT 100,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Site_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Device" (
    "id" TEXT NOT NULL,
    "siteId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ipAddress" TEXT,
    "protocol" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Device_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tag" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "tag" TEXT NOT NULL,
    "terminal" TEXT NOT NULL,
    "channel" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "unit" TEXT,
    "type" TEXT,
    "category" TEXT,
    "sensor" TEXT,
    "sensorType" TEXT,
    "channelType" TEXT,
    "rangeLow" DOUBLE PRECISION,
    "rangeHigh" DOUBLE PRECISION,
    "gaugeLow" DOUBLE PRECISION,
    "gaugeHigh" DOUBLE PRECISION,
    "lowAlarm" DOUBLE PRECISION,
    "highAlarm" DOUBLE PRECISION,
    "lowSafety" DOUBLE PRECISION,
    "highSafety" DOUBLE PRECISION,
    "lowLimit" DOUBLE PRECISION,
    "highLimit" DOUBLE PRECISION,
    "filter" INTEGER,
    "decimals" INTEGER,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Tag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LiveValue" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "tagId" TEXT NOT NULL,
    "value" DOUBLE PRECISION,
    "valueString" TEXT,
    "raw" DOUBLE PRECISION,
    "channelFault" BOOLEAN NOT NULL DEFAULT false,
    "alarmState" INTEGER,
    "lowAlarmActive" BOOLEAN NOT NULL DEFAULT false,
    "highAlarmActive" BOOLEAN NOT NULL DEFAULT false,
    "alarm" BOOLEAN NOT NULL DEFAULT false,
    "faultState" INTEGER,
    "lowFaultActive" BOOLEAN NOT NULL DEFAULT false,
    "highFaultActive" BOOLEAN NOT NULL DEFAULT false,
    "fault" BOOLEAN NOT NULL DEFAULT false,
    "hiAlarmEnabled" BOOLEAN NOT NULL DEFAULT false,
    "loAlarmEnabled" BOOLEAN NOT NULL DEFAULT false,
    "timestamp" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LiveValue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Historian" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "tagId" TEXT NOT NULL,
    "value" DOUBLE PRECISION,
    "raw" DOUBLE PRECISION,
    "channelFault" BOOLEAN NOT NULL DEFAULT false,
    "alarm" BOOLEAN NOT NULL DEFAULT false,
    "fault" BOOLEAN NOT NULL DEFAULT false,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Historian_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DeviceRuntime" (
    "deviceId" TEXT NOT NULL,
    "state" INTEGER,
    "ffString" TEXT,
    "timAct" INTEGER,
    "notArmed" BOOLEAN,
    "ttr" INTEGER,
    "tf" INTEGER,
    "hours" DOUBLE PRECISION,
    "minutes" DOUBLE PRECISION,
    "isFaulted" BOOLEAN,
    "speedTarget" DOUBLE PRECISION,
    "sb" BOOLEAN,
    "configTerminals" INTEGER,
    "clientDHCPAddr" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DeviceRuntime_pkey" PRIMARY KEY ("deviceId")
);

-- CreateTable
CREATE TABLE "Event" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL,
    "type" TEXT NOT NULL,
    "severity" TEXT NOT NULL,
    "sourceTag" TEXT,
    "message" TEXT NOT NULL,
    "processValue" DOUBLE PRECISION,
    "setpoint" DOUBLE PRECISION,
    "raw" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BackupConfig" (
    "id" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "filename" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "version" TEXT,
    "rawData" JSONB,
    "metadata" JSONB,

    CONSTRAINT "BackupConfig_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Site_code_key" ON "Site"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Device_code_key" ON "Device"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Tag_deviceId_tag_key" ON "Tag"("deviceId", "tag");

-- CreateIndex
CREATE UNIQUE INDEX "LiveValue_tagId_key" ON "LiveValue"("tagId");

-- CreateIndex
CREATE INDEX "LiveValue_deviceId_idx" ON "LiveValue"("deviceId");

-- CreateIndex
CREATE INDEX "LiveValue_timestamp_idx" ON "LiveValue"("timestamp");

-- CreateIndex
CREATE INDEX "Historian_timestamp_idx" ON "Historian"("timestamp");

-- CreateIndex
CREATE INDEX "Event_timestamp_idx" ON "Event"("timestamp");

-- AddForeignKey
ALTER TABLE "Device" ADD CONSTRAINT "Device_siteId_fkey" FOREIGN KEY ("siteId") REFERENCES "Site"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Tag" ADD CONSTRAINT "Tag_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LiveValue" ADD CONSTRAINT "LiveValue_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LiveValue" ADD CONSTRAINT "LiveValue_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "Tag"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Historian" ADD CONSTRAINT "Historian_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Historian" ADD CONSTRAINT "Historian_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "Tag"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DeviceRuntime" ADD CONSTRAINT "DeviceRuntime_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BackupConfig" ADD CONSTRAINT "BackupConfig_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
