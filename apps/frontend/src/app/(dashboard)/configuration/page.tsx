"use client";

import {
  useState
} from "react";

import {
  SiteConfigCard
} from "@/components/configuration/SiteConfigCard";

import {
  DeviceConfigCard
} from "@/components/configuration/DeviceConfigCard";

import {
  BackupImportCard
} from "@/components/configuration/BackupImportCard";

const tabs = [

  "sites",

  "devices",

  "backup"

];

export default function
ConfigurationPage() {

  const [

    activeTab,

    setActiveTab

  ] = useState("sites");

  return (

    <div
      className="

      h-full
      overflow-auto

      bg-background

      p-6

      "
    >

      {/* HEADER */}

      <div
        className="mb-6"
      >

        <h1
          className="

          text-2xl
          font-bold

          text-foreground

          "
        >

          Configuration Center

        </h1>

      </div>

      {/* NAVIGATION */}

      <div
        className="

        mb-6
        flex
        gap-3

        "
      >

        {

          tabs.map((tab) => {

            const active =
              activeTab === tab;

            return (

              <button

                key={tab}

                onClick={() =>
                  setActiveTab(tab)
                }

                className={`

                rounded-lg
                border

                px-5 py-2

                text-sm
                font-medium
                uppercase

                transition-all

                ${

                  active

                    ?

                    `

                    border-primary-border
                    bg-primary
                    text-primary-fg

                    `

                    :

                    `

                    border-border
                    bg-card
                    text-muted

                    hover:text-foreground

                    `

                }

                `}

              >

                {tab}

              </button>

            );

          })

        }

      </div>

      {/* CONTENT */}

      {

        activeTab ===
        "sites"

        &&

        <SiteConfigCard />

      }

      {

        activeTab ===
        "devices"

        &&

        <DeviceConfigCard />

      }

      {

        activeTab ===
        "backup"

        &&

        <BackupImportCard />

      }

    </div>

  );

}