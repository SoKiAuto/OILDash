import { create }
from "zustand";

interface UIStore {

  sidebarExpanded:
    boolean;

  toggleSidebar:
    () => void;

}

export const useUIStore =
  create<UIStore>(

    (set) => ({

      sidebarExpanded:
        true,

      toggleSidebar:
        () =>

          set((state) => ({

            sidebarExpanded:
              !state.sidebarExpanded

          }))

    })

  );