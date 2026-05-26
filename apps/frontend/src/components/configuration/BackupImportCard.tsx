"use client";

import {
  useEffect,
  useMemo,
  useState
} from "react";

import { toast }
from "sonner";

import {
  getSites
} from "@/services/api/sites.api";

import {
  getDevices
} from "@/services/api/devices.api";

import {
  uploadBackup
} from "@/services/api/import.api";

interface Site {

  id: string;

  code: string;

  name: string;

}

interface Device {

  id: string;

  code: string;

  name: string;

  siteId: string;

}

export function
BackupImportCard() {

  const [

    loading,

    setLoading

  ] = useState(false);

  const [

    sites,

    setSites

  ] = useState<Site[]>([]);

  const [

    devices,

    setDevices

  ] = useState<Device[]>([]);

  const [

    siteId,

    setSiteId

  ] = useState("");

  const [

    deviceId,

    setDeviceId

  ] = useState("");

  const [

    file,

    setFile

  ] = useState<File | null>(
    null
  );

  // =========================
  // LOAD
  // =========================

  useEffect(() => {

    async function load() {

      try {

        const [

          sitesData,

          devicesData

        ] = await Promise.all([

          getSites(),

          getDevices()

        ]);

        setSites(sitesData);

        setDevices(devicesData);

      }

      catch {

        toast.error(
          "Failed to load data"
        );

      }

    }

    load();

  }, []);

  // =========================
  // FILTER DEVICES
  // =========================

  const filteredDevices =
    useMemo(() => {

      return devices.filter(

        (device) =>

          device.siteId ===
          siteId

      );

    }, [

      devices,
      siteId

    ]);

  // =========================
  // IMPORT
  // =========================

  async function
  handleImport() {

    if (!deviceId) {

      toast.error(
        "Select device"
      );

      return;

    }

    if (!file) {

      toast.error(
        "Select backup file"
      );

      return;

    }

    try {

      setLoading(true);

     const result =
  await uploadBackup({

    deviceId,
    file

  });

     toast.success(

  `Imported ${result.totalTags} process tags into ${result.device}`

);

      setDeviceId("");

      setFile(null);

    }

    catch {

      toast.error(
        "Backup import failed"
      );

    }

    finally {

      setLoading(false);

    }

  }

  return (

    <div
      className="

      rounded-xl
      border border-border
      bg-card
      shadow-md

      "
    >

      {/* HEADER */}

      <div
        className="

        border-b border-border
        px-5 py-4

        "
      >

        <h2
          className="

          text-sm
          font-semibold
          tracking-wide

          text-foreground

          "
        >

          BACKUP IMPORT ENGINE

        </h2>

        <p
          className="

          mt-1
          text-xs
          text-muted

          "
        >

          Import ACM/RTU backup
          configuration & auto-create tags

        </p>

      </div>

      {/* BODY */}

      <div
        className="

        grid
        gap-4
        p-5

        "
      >

        {/* SITE */}

        <div>

          <label
            className="

            mb-2 block

            text-xs
            font-medium
            uppercase
            tracking-wide

            text-muted

            "
          >

            Select Site

          </label>

          <select

            value={siteId}

            onChange={(e) => {

              setSiteId(
                e.target.value
              );

              setDeviceId("");

            }}

            className="

            h-11
            w-full

            rounded-lg

            border border-border

            bg-surface-1

            px-3

            text-sm
            text-foreground

            "

          >

            <option value="">

              Select Site

            </option>

            {

              sites.map((site) => (

                <option
                  key={site.id}
                  value={site.id}
                >

                  {site.code}
                  {" - "}
                  {site.name}

                </option>

              ))

            }

          </select>

        </div>

        {/* DEVICE */}

        <div>

          <label
            className="

            mb-2 block

            text-xs
            font-medium
            uppercase
            tracking-wide

            text-muted

            "
          >

            Select Device

          </label>

          <select

            value={deviceId}

            onChange={(e) =>
              setDeviceId(
                e.target.value
              )
            }

            className="

            h-11
            w-full

            rounded-lg

            border border-border

            bg-surface-1

            px-3

            text-sm
            text-foreground

            "

          >

            <option value="">

              Select Device

            </option>

            {

              filteredDevices.map(

                (device) => (

                  <option
                    key={device.id}
                    value={device.id}
                  >

                    {device.code}
                    {" - "}
                    {device.name}

                  </option>

                )

              )

            }

          </select>

        </div>

        {/* FILE */}

        <div>

          <label
            className="

            mb-2 block

            text-xs
            font-medium
            uppercase
            tracking-wide

            text-muted

            "
          >

            Backup File

          </label>

          <input

            type="file"

            accept=".json"

            onChange={(e) => {

              const selected =
                e.target.files?.[0];

              if (selected) {

                setFile(selected);

              }

            }}

            className="

            block
            w-full

            rounded-lg

            border border-border

            bg-surface-1

            px-3 py-2

            text-sm
            text-foreground

            "

          />

        </div>

      </div>

      {/* FOOTER */}

      <div
        className="

        flex
        justify-end

        border-t border-border

        px-5 py-4

        "
      >

        <button

          onClick={
            handleImport
          }

          disabled={loading}

          className="

          rounded-lg

          border border-primary-border

          bg-primary

          px-5 py-2

          text-sm
          font-medium

          text-primary-fg

          transition-all

          hover:bg-primary-hover

          disabled:opacity-50

          "

        >

          {

            loading
              ? "Importing..."
              : "Import Backup"

          }

        </button>

      </div>

    </div>

  );

}