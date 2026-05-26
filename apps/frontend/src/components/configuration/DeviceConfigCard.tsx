"use client";

import {
  useEffect,
  useState
} from "react";

import { toast }
from "sonner";

import {
  createDevice
} from "@/services/api/devices.api";

import {
  getSites
} from "@/services/api/sites.api";

interface Site {

  id: string;

  code: string;

  name: string;

}

export function
DeviceConfigCard() {

  const [

    loading,

    setLoading

  ] = useState(false);

  const [

    sites,

    setSites

  ] = useState<Site[]>([]);

  const [

    form,

    setForm

  ] = useState({

    id: "",

    siteId: "",

    code: "",

    name: "",

    ipAddress: "",

    protocol: "websocket"

  });

  // =====================================
  // LOAD SITES
  // =====================================

  useEffect(() => {

    async function load() {

      try {

        const data =
          await getSites();

        setSites(data);

      }

      catch {

        toast.error(
          "Failed to load sites"
        );

      }

    }

    load();

  }, []);

  // =====================================
  // CREATE DEVICE
  // =====================================

  async function
  handleSubmit() {

    try {

      setLoading(true);

      await createDevice({

        id:
          form.id,

        siteId:
          form.siteId,

        code:
          form.code,

        name:
          form.name,

        ipAddress:
          form.ipAddress,

        protocol:
          form.protocol

      });

      toast.success(
        "Device created successfully"
      );

      setForm({

        id: "",

        siteId: "",

        code: "",

        name: "",

        ipAddress: "",

        protocol: "websocket"

      });

    }

    catch {

      toast.error(
        "Failed to create device"
      );

    }

    finally {

      setLoading(false);

    }

  }

  function updateField(
    key: string,
    value: string
  ) {

    setForm((prev) => ({

      ...prev,

      [key]: value

    }));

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

          DEVICE CONFIGURATION

        </h2>

        <p
          className="

          mt-1
          text-xs
          text-muted

          "
        >

          Register industrial
          controllers & RTUs

        </p>

      </div>

      {/* BODY */}

      <div
        className="

        grid
        grid-cols-2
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

            value={form.siteId}

            onChange={(e) =>
              updateField(
                "siteId",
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

        {/* DEVICE ID */}

        <Input
          label="Device ID"
          value={form.id}
          onChange={(v) =>
            updateField(
              "id",
              v
            )
          }
        />

        {/* CODE */}

        <Input
          label="Device Code"
          value={form.code}
          onChange={(v) =>
            updateField(
              "code",
              v
            )
          }
        />

        {/* NAME */}

        <Input
          label="Device Name"
          value={form.name}
          onChange={(v) =>
            updateField(
              "name",
              v
            )
          }
        />

        {/* IP */}

        <Input
          label="IP Address"
          value={form.ipAddress}
          onChange={(v) =>
            updateField(
              "ipAddress",
              v
            )
          }
        />

        {/* PROTOCOL */}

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

            Protocol

          </label>

          <select

            value={form.protocol}

            onChange={(e) =>
              updateField(
                "protocol",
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

            <option value="websocket">

              WebSocket

            </option>

            <option value="mqtt">

              MQTT

            </option>

            <option value="modbus">

              Modbus

            </option>

          </select>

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
            handleSubmit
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
              ? "Saving..."
              : "Create Device"

          }

        </button>

      </div>

    </div>

  );

}

/* ===================================== */

interface InputProps {

  label: string;

  value: string;

  onChange:
    (value: string) => void;

}

function Input({

  label,
  value,
  onChange

}: InputProps) {

  return (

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

        {label}

      </label>

      <input

        value={value}

        onChange={(e) =>
          onChange(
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

        outline-none

        transition-all

        focus:border-primary

        "

      />

    </div>

  );

}