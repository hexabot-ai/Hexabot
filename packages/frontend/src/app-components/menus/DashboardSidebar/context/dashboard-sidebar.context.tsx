/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import * as React from "react";

import { type DashboardSidebarProviderProps } from "../types/sidebar.types";

export const DashboardSidebarContext =
  React.createContext<DashboardSidebarProviderProps | null>(null);
