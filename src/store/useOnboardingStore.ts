import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useAuthStore } from "./useAuthStore";
import type { User } from "../types/user";

type OnboardingState = {
  currentStep: number;
  isConfirmStep: boolean;
  isFinished: boolean;
  formData: any;
  nextStep: () => void;
  prevStep: () => void;
  goToConfirmStep: () => void;
  finish: (data: any) => void;
  submitToDb: () => Promise<void>;
  reset: () => void;
  updateUser: (updateData: User) => Promise<void>;
  deleteUser: () => Promise<void>;
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      currentStep: 0,
      isConfirmStep: false,
      isFinished: false,
      formData: null,
      nextStep: () => set((s) => ({ currentStep: s.currentStep + 1 })),
      prevStep: () =>
        set((s) => ({ currentStep: Math.max(0, s.currentStep - 1) })),
      goToConfirmStep: () => set({ isConfirmStep: true }),
      finish: (data) =>
        set({
          isFinished: true,
          formData: data,
        }),
      submitToDb: async () => {
        const { formData } = get();

        const newUser = {
          id: `user-${crypto.randomUUID()}`,
          ...formData,
          savedProjects: [],
          savedCompanies: [],
          password: formData.password || "pass123",
        };

        try {
          const res = await fetch("http://localhost:5000/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newUser),
          });

          if (!res.ok) throw new Error("Fail");

          const savedUser = await res.json();

          useAuthStore.getState().login(savedUser);
        } catch (err) {
          console.error("Registration error:", err);
        }
      },

      reset: () =>
        set({
          currentStep: 0,
          isConfirmStep: false,
          isFinished: false,
          formData: null,
        }),

      updateUser: async (updatedData: User) => {
        const { user } = useAuthStore.getState();
        if (!user) return;

        try {
          const res = await fetch(`http://localhost:5000/users/${user.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedData),
          });
          if (!res.ok) throw new Error("Update failed!");
          const updatedUser = await res.json();

          useAuthStore.getState().login(updatedUser);
        } catch (err) {
          console.error("Error update!");
        }
      },

      deleteUser: async () => {
        const { user, logout } = useAuthStore.getState();
        if (!user) return;

        try {
          const res = await fetch(`http://localhost:5000/users/${user.id}`, {
            method: "DELETE",
          });
          if (!res.ok) throw Error("Delete user failed");
          logout();
        } catch (error) {
          console.error("Error deleting user!");
        }
      },
    }),

    { name: "onboarding-storage" }
  )
);
