/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { InputAdornment } from "@mui/material";
import { type LucideIcon } from "lucide-react";

import { theme } from "@/layout/theme";

export const Adornment = ({
  Icon,
  color = theme.palette.text.secondary,
}: {
  Icon: LucideIcon;
  color?: string;
}) => {
  return (
    <InputAdornment position="start" disablePointerEvents>
      <Icon color={color} size="1.1em" />
    </InputAdornment>
  );
};
