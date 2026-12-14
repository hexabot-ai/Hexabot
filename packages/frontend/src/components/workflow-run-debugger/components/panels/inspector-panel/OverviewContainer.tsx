/*
 * Hexabot — MIT License
 * Copyright (c) 2026 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Box } from "@mui/material";
import type { ReactNode } from "react";

type OverviewContainerProps = {
  children: ReactNode;
};

export const OverviewContainer = ({ children }: OverviewContainerProps) => (
  <Box sx={{ p: 2 }}>{children}</Box>
);
