import { create } from "zustand";

interface DashboardStore {

  selectedSiteId: string | null;

  setSelectedSite: (
    id: string | null
  ) => void;

}

export const useDashboardStore =
  create<DashboardStore>((set) => ({

    selectedSiteId: null,

    setSelectedSite: (id) =>

      set({

        selectedSiteId: id

      }),

  }));