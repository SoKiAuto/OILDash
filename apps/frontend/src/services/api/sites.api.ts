const API_URL =
  "http://localhost:4100";

export interface SitePayload {

  id?: string;

  code: string;

  name: string;

  description?: string;

  latitude?: number;

  longitude?: number;

  address?: string;

  region?: string;

  state?: string;

  country?: string;

  healthScore?: number;

}

export async function getSites() {

  const res =
    await fetch(
      `${API_URL}/sites`,
      {
        cache: "no-store"
      }
    );

  if (!res.ok) {

    throw new Error(
      "Failed to fetch sites"
    );

  }

  return res.json();

}

export async function createSite(
  payload: SitePayload
) {

  const res =
    await fetch(
      `${API_URL}/sites`,
      {

        method: "POST",

        headers: {

          "Content-Type":
            "application/json"

        },

        body:
          JSON.stringify(payload)

      }
    );

  if (!res.ok) {

    throw new Error(
      "Failed to create site"
    );

  }

  return res.json();

}