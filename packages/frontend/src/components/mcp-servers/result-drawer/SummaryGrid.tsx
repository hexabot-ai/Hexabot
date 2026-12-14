/*
 * Hexabot — MIT License
 * Copyright (c) 2026 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Grid } from "@mui/material";
import type { ReactNode } from "react";

type SummaryGridProps = {
  children: ReactNode;
};

export const SummaryGrid = ({ children }: SummaryGridProps) => (
  <Grid container spacing={2}>
    {children}
  </Grid>
);
