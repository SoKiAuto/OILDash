"use client";

import {
  useState
} from "react";

import {
  createSite
} from "@/services/api/sites.api";
import { toast } from "sonner";


export function SiteConfigCard() {

  const [
    loading,
    setLoading
  ] = useState(false);

  const [
    form,
    setForm
  ] = useState({

    code: "",

    name: "",

    description: "",

    latitude: "",

    longitude: "",

    region: "",

    state: "Assam",

    country: "India",

    healthScore: "100"

  });

  async function handleSubmit() {

    try {

      setLoading(true);

      await createSite({

        code:
          form.code,

        name:
          form.name,

        description:
          form.description,

        latitude:
          Number(form.latitude),

        longitude:
          Number(form.longitude),

        region:
          form.region,

        state:
          form.state,

        country:
          form.country,

        healthScore:
          Number(form.healthScore)

      });

      toast.success(
  "Site created successfully"
);

    }

    catch {

     toast.error(
  "Failed to create site"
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

          SITE CONFIGURATION

        </h2>

        <p
          className="

          mt-1
          text-xs
          text-muted

          "
        >

          Register industrial site
          with geo-location data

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

        <Input
          label="Site Code"
          value={form.code}
          onChange={(v) =>
            updateField(
              "code",
              v
            )
          }
        />

        <Input
          label="Site Name"
          value={form.name}
          onChange={(v) =>
            updateField(
              "name",
              v
            )
          }
        />

        <Input
          label="Latitude"
          value={form.latitude}
          onChange={(v) =>
            updateField(
              "latitude",
              v
            )
          }
        />

        <Input
          label="Longitude"
          value={form.longitude}
          onChange={(v) =>
            updateField(
              "longitude",
              v
            )
          }
        />

        <Input
          label="Region"
          value={form.region}
          onChange={(v) =>
            updateField(
              "region",
              v
            )
          }
        />

        <Input
          label="State"
          value={form.state}
          onChange={(v) =>
            updateField(
              "state",
              v
            )
          }
        />

        <div
          className="col-span-2"
        >

          <Input
            label="Description"
            value={form.description}
            onChange={(v) =>
              updateField(
                "description",
                v
              )
            }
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
              : "Create Site"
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