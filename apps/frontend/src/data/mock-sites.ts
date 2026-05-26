import {
  SiteNode
} from "@/types/navigation";

export const mockSites:
SiteNode[] = [

  {

    id: "1",

    name: "GGS-01",

    code: "SITE-01",

    devices: [

      {
        id: "1",
        name: "GL-01",
        code: "GL-01",
        online: true
      },

      {
        id: "2",
        name: "GL-02",
        code: "GL-02",
        online: true,
        alarm: true
      }

    ]

  },

  {

    id: "2",

    name: "CPP Platform",

    code: "SITE-02",

    devices: [

      {
        id: "3",
        name: "Compressor-A",
        code: "CMP-A",
        online: false
      }

    ]

  }

];