/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Stack, Typography } from "@mui/material";

import { useTranslate } from "@/hooks/useTranslate";

export const WorkflowVersionsHeader = () => {
  const { t } = useTranslate();

  return (
    <Stack px={2} pt={2} pb={1}>
      <Typography variant="subtitle2">
        {t("visual_editor.workflow_versions.title")}
      </Typography>
    </Stack>
  );
};
