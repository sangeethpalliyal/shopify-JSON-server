import { create } from "zustand";

export const useFilterStore = create((set, get) => ({
  search: "",
  category: "All",
  sort: "default",
  minPrice: "",
  maxPrice: "",

  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  setSort: (sort) => set({ sort }),
  setMinPrice: (minPrice) => set({ minPrice }),
  setMaxPrice: (maxPrice) => set({ maxPrice }),

  reset: () => {
    set({
      search: "",
      category: "All",
      sort: "default",
      minPrice: "",
      maxPrice: "",
    });
  },
}));
