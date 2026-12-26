import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api } from "../services/api";
export const useAuthStore = create(
  presist(
    (set, get) => ({
      user: null,
      loading: false,

      register: async ({ name, email, password, role = "user" }) => {
        const users = await api.users();
        if (
          users.some((user) => user.email.toLowerCase() === email.toLowerCase())
        ) {
          throw new Error("An account with this email already exisits!");
        }

        const user = await api.addUser({
          name,
          email,
          password,
          role,
        });

        set({ user });
        return user;
      },

      login: async ({ email, password, role }) => {
        const users = await api.users();
        const user = users.find(
          (u) =>
            u.email.toLowerCase() === email.toLowerCase() &&
            u.password === password &&
            u.role === role,
        );

        if (!user) {
          throw new Error("Invalid email,password or account type");
        }
        set({ user });
        return user;
      },

      logout: () => {
        set({ user: null });
      },

      updateProfile: async (data) => {
        const user = get().user;
        if (!user) return null;
        if (data.email) {
          const users = await api.users();
          const duplicate = users.some(
            (u) =>
              u.id !== user.id &&
              u.email.toLowerCase() === data.email.trim().toLowerCase(),
          );
          if (duplicate) {
            throw new Error("An account with this email already exists!");
          }
        }

        const updated = await api.updateProfile(user.id, data);
        set({ user: { ...user, ...updated } });
        return updated;
      },
    }),
    { name: "shopify-auth" },
  ),
);
