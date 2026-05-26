"use client";

import {

  MapContainer,
  TileLayer,
  Marker,
  Popup

} from "react-leaflet";

import {

  divIcon,
  LatLngExpression

} from "leaflet";

import {

  MapPin

} from "lucide-react";

import {

  renderToStaticMarkup

} from "react-dom/server";

import {

  useTheme

} from "next-themes";

import {

  Site

} from "@/types/site";

import {

  useDashboardStore

} from "@/store/dashboard.store";

interface Props {

  sites?: Site[];

}

export default function
GlobalSiteMap({

  sites = []

}: Props) {

  const {

    theme

  } = useTheme();

  const {

    selectedSiteId,
    setSelectedSite

  } = useDashboardStore();

  const mapCenter:
    LatLngExpression = [

      27.3,
      95.4

    ];

  return (

    <div
      className="

      relative

      h-full
      w-full

      overflow-hidden

      rounded-xl

      "
    >

      {/* HEADER */}

      <div
        className="

        absolute
        left-1/2
        top-4

        z-[1000]

        -translate-x-1/2

        rounded-2xl

        border
        border-border

        bg-background/80

        px-6
        py-3

        shadow-2xl
        backdrop-blur-xl

        "
      >

        <div
          className="

          text-center

          "
        >

          <h2
            className="

            text-lg
            font-black

            tracking-[0.3em]

            "
          >

            LIVE SITE MAP

          </h2>

        </div>

      </div>

      {/* MAP */}

      <MapContainer

        center={mapCenter}

        zoom={9}

        scrollWheelZoom={true}

        style={{

          height: "100%",
          width: "100%"

        }}

      >

        {/* TILE */}

        <TileLayer

          attribution='&copy; OpenStreetMap contributors'

          url={

            theme === "light"

              ? "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

              : "https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"

          }

        />

        {/* MARKERS */}

        {sites.map((site) => {

          if (

            site.latitude == null ||

            site.longitude == null

          ) {

            return null;

          }

          const selected =

            selectedSiteId ===
            site.id;

          const iconHtml =
            renderToStaticMarkup(

              <div
                className="

                relative

                flex
                flex-col
                items-center

                "
              >

                {/* GLOW */}

                <div
                  className={`

                  absolute

                  h-16
                  w-16

                  rounded-full

                  blur-xl

                  ${

                    selected

                      ? "bg-cyan-400/40"

                      : "bg-green-500/10"

                  }

                  `}
                />

                {/* PULSE */}

                <div
                  className={`

                  absolute

                  top-[5px]

                  h-8
                  w-8

                  animate-ping

                  rounded-full

                  ${

                    selected

                      ? "bg-cyan-400/50"

                      : "bg-green-500/30"

                  }

                  `}
                />

                {/* CORE */}

                <div
                  className={`

                  relative
                  z-10

                  flex
                  h-10
                  w-10

                  items-center
                  justify-center

                  rounded-full

                  border

                  ${

                    selected

                      ? `

                      border-cyan-300

                      bg-gradient-to-br
                      from-cyan-400
                      to-cyan-600

                      shadow-[0_0_30px_rgba(34,211,238,0.95)]

                      `

                      : `

                      border-white/10

                      bg-gradient-to-br
                      from-green-400
                      to-green-600

                      shadow-[0_0_25px_rgba(34,197,94,0.85)]

                      `

                  }

                  `}
                >

                  <MapPin
                    size={18}
                    color="white"
                  />

                </div>

                {/* LABEL */}

                <div
                  className={`

                  mt-2

                  rounded-lg

                  border

                  px-3
                  py-1

                  text-[10px]
                  font-bold

                  tracking-wider

                  shadow-xl
                  backdrop-blur-xl

                  ${

                    theme === "light"

                      ? `

                      border-black/10
                      bg-white/90
                      text-black

                      `

                      : `

                      border-white/10
                      bg-black/70
                      text-white

                      `

                  }

                  `}
                >

                  {site.code}

                </div>

              </div>

            );

          const customIcon =
            divIcon({

              html: iconHtml,

              className: "",

              iconSize: [40, 40],

              iconAnchor: [20, 40]

            });

          return (

            <Marker

              key={site.id}

              position={[

                site.latitude,
                site.longitude

              ]}

              icon={customIcon}

              eventHandlers={{

                click: () => {

                  setSelectedSite(

                    selected

                      ? null

                      : site.id

                  );

                }

              }}

            >

              <Popup>

                <div
                  className="

                  min-w-[240px]

                  "
                >

                  <div
                    className="

                    flex
                    items-center
                    justify-between

                    "
                  >

                    <div>

                      <div
                        className="

                        text-lg
                        font-black

                        tracking-wide

                        "
                      >

                        {site.name}

                      </div>

                      <div
                        className="

                        text-xs

                        text-muted-foreground

                        "
                      >

                        Industrial Monitoring Node

                      </div>

                    </div>

                    <div
                      className="

                      h-3
                      w-3

                      rounded-full

                      bg-green-500

                      shadow-[0_0_15px_rgba(34,197,94,0.9)]

                      "
                    />

                  </div>

                  <div
                    className="

                    mt-4

                    grid
                    grid-cols-2

                    gap-3

                    "
                  >

                    <div>

                      <div
                        className="

                        text-xs
                        text-muted-foreground

                        "
                      >

                        DEVICES

                      </div>

                      <div
                        className="

                        text-xl
                        font-bold

                        "
                      >

                        {site.totalDevices}

                      </div>

                    </div>

                    <div>

                      <div
                        className="

                        text-xs
                        text-muted-foreground

                        "
                      >

                        ONLINE

                      </div>

                      <div
                        className="

                        text-xl
                        font-bold
                        text-success

                        "
                      >

                        {site.onlineDevices ?? 0}

                      </div>

                    </div>

                    <div>

                      <div
                        className="

                        text-xs
                        text-muted-foreground

                        "
                      >

                        ALARMS

                      </div>

                      <div
                        className="

                        text-xl
                        font-bold
                        text-danger

                        "
                      >

                        {site.activeAlarms ?? 0}

                      </div>

                    </div>

                    <div>

                      <div
                        className="

                        text-xs
                        text-muted-foreground

                        "
                      >

                        FAULTS

                      </div>

                      <div
                        className="

                        text-xl
                        font-bold
                        text-warning

                        "
                      >

                        {site.activeChannelFaults ?? 0}

                      </div>

                    </div>

                  </div>

                </div>

              </Popup>

            </Marker>

          );

        })}

      </MapContainer>

    </div>

  );

}