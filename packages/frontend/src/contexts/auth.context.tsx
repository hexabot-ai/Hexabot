/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { UseMutationResult } from "@tanstack/react-query";
import { createContext, Dispatch, SetStateAction } from "react";

import { ILoginAttributes } from "@/types/auth/login.types";
import { User } from "@/types/user.types";

export interface AuthContextValue {
  user: User | undefined;
  isAuthenticated: boolean;
  refetchUser: () => Promise<User | undefined>;
  loginMutation: UseMutationResult<
    User,
    Error,
    [payload: ILoginAttributes],
    unknown
  >;
  logoutMutation: UseMutationResult<
    {
      status: "ok";
    },
    Error,
    [],
    unknown
  >;
  error: Error | null;
  setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
}

export const AuthContext = createContext<AuthContextValue>({
  user: undefined,
  isAuthenticated: false,
  refetchUser: async () => undefined,
  loginMutation: {} as UseMutationResult<
    User,
    Error,
    [payload: ILoginAttributes],
    unknown
  >,
  logoutMutation: {} as UseMutationResult<
    {
      status: "ok";
    },
    Error,
    [],
    unknown
  >,
  error: null,
  setIsAuthenticated: () => {},
});
