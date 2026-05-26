import {
  DashboardGlobalResponse,
  Site,
  Device
} from "@/types/dashboard";

const API_URL =
  "http://localhost:4100";

// =====================================
// GLOBAL DASHBOARD
// =====================================

export async function
getGlobalDashboard():
Promise<DashboardGlobalResponse> {

  const res =
    await fetch(

      `${API_URL}/dashboard/global`,

      {
        cache: "no-store"
      }

    );

  if (!res.ok) {

    throw new Error(
      "dashboard fetch failed"
    );

  }

  return res.json();

}

// =====================================
// ALL SITES
// =====================================

export async function
getSites():
Promise<Site[]> {

  const res =
    await fetch(

      `${API_URL}/sites`,

      {
        cache: "no-store"
      }

    );

  if (!res.ok) {

    throw new Error(
      "sites fetch failed"
    );

  }

  return res.json();

}

// =====================================
// ALL DEVICES
// =====================================

export async function
getDevices():
Promise<Device[]> {

  const res =
    await fetch(

      `${API_URL}/devices`,

      {
        cache: "no-store"
      }

    );

  if (!res.ok) {

    throw new Error(
      "devices fetch failed"
    );

  }

  return res.json();

}