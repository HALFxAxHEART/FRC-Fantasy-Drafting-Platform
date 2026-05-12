import { create } from "zustand";

type UiState = {
  activePanel: string | null;
  isCommandOpen: boolean;
  setActivePanel: (panel: string | null) => void;
  setCommandOpen: (open: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  activePanel: null,
  isCommandOpen: false,
  setActivePanel: (activePanel) => set({ activePanel }),
  setCommandOpen: (isCommandOpen) => set({ isCommandOpen }),
}));
