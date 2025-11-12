import { create } from "zustand";
import { persist } from "zustand/middleware";

type FiltersState = {
  filters: {
    esgGoal: string;
    sdgGoal: string;
    industrie: string;
    project: string;
    partner: string;
  };
  setFilter: (field: keyof FiltersState["filters"], value: string) => void;
  resetFilters: () => void;
};

export const useFiltersStore = create<FiltersState>()(
  persist(
    (set) => ({
      filters: {
        esgGoal: "all",
        sdgGoal: "all",
        industrie: "all",
        project: "all",
        partner: "all",
      },
      setFilter: (field, value) =>
        set((state) => ({
          filters: { ...state.filters, [field]: value },
        })),
      resetFilters: () =>
        set({
          filters: {
            esgGoal: "all",
            sdgGoal: "all",
            industrie: "all",
            project: "all",
            partner: "all",
          },
        }),
    }),
    { name: "filter-storage" }
  )
);
