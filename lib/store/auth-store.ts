"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/lib/configs/storage-keys";
import { usersDb } from "@/lib/services/db";
import { genId } from "@/lib/utils";
import type { Role, User } from "@/lib/types";

const STAFF_ROLES: Role[] = ["vendeur", "gerant", "caissier", "admin"];

function setAuthCookie(role: Role | null) {
  if (typeof document === "undefined") return;
  if (!role) {
    document.cookie = "cid_role=; path=/; max-age=0";
    return;
  }
  document.cookie = `cid_role=${role}; path=/; max-age=${60 * 60 * 24 * 7}`;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (identifier: string, _password: string) => { ok: boolean; message?: string; user?: User };
  register: (data: { prenom: string; nom: string; email: string; telephone: string }) => User;
  logout: () => void;
  isStaff: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (identifier, _password) => {
        void _password;
        const found = usersDb
          .getAll()
          .find((u) => u.email.toLowerCase() === identifier.trim().toLowerCase() || u.telephone === identifier.trim());
        if (!found) {
          return { ok: false, message: "Aucun compte ne correspond à cet identifiant." };
        }
        if (found.statut === "suspendu") {
          return { ok: false, message: "Ce compte a été suspendu. Contactez le support." };
        }
        set({ user: found, isAuthenticated: true });
        setAuthCookie(found.role);
        return { ok: true, user: found };
      },
      register: (data) => {
        const newUser: User = {
          id: genId("user"),
          prenom: data.prenom,
          nom: data.nom,
          email: data.email,
          telephone: data.telephone,
          role: "client",
          statut: "actif",
          avatarSeed: data.prenom.toLowerCase(),
          dateInscription: new Date().toISOString().slice(0, 10),
        };
        usersDb.upsert(newUser);
        set({ user: newUser, isAuthenticated: true });
        setAuthCookie("client");
        return newUser;
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
        setAuthCookie(null);
      },
      isStaff: () => {
        const role = get().user?.role;
        return !!role && STAFF_ROLES.includes(role);
      },
    }),
    { name: STORAGE_KEYS.auth },
  ),
);
