const API_URL =
  "http://localhost:4100";

export interface DevicePayload {

  id: string;

  siteId: string;

  code: string;

  name: string;

  ipAddress?: string;

  protocol?: string;

}

export async function
createDevice(
  payload: DevicePayload
) {

  const res =
    await fetch(
      `${API_URL}/devices`,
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
      "Failed to create device"
    );

  }

  return res.json();

}

export async function
getDevices() {

  const res =
    await fetch(
      `${API_URL}/devices`,
      {
        cache: "no-store"
      }
    );

  return res.json();

}