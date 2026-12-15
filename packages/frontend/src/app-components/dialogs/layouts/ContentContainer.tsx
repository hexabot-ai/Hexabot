/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import Grid, { type GridProps } from "@mui/material/Grid";
import { FC } from "react";

export type ContentContainerProps = GridProps & {
  children: React.ReactNode;
};
export const ContentContainer: FC<ContentContainerProps> = ({
  children,
  ...rest
}) => (
  <Grid container gap={2} direction="column" {...rest}>
    {children}
  </Grid>
);
