/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Box, IconButton, Tooltip } from "@mui/material";
import { Plus, Search, Upload } from "lucide-react";

import { YamlToggleButton } from "./YamlToggleButton";

type FlowsDrawerCollapsedActionsProps = {
  searchLabel: string;
  importWorkflowLabel: string;
  importWorkflowDisabled?: boolean;
  newWorkflowLabel: string;
  yamlLabel: string;
  onOpen: () => void;
  onImport: () => void;
  onNew?: () => void;
  onToggleYaml: () => void;
  isYamlOpen: boolean;
  yamlIssueCount?: number;
};

export const FlowsDrawerCollapsedActions = ({
  searchLabel,
  importWorkflowLabel,
  importWorkflowDisabled = false,
  newWorkflowLabel,
  yamlLabel,
  onOpen,
  onImport,
  onNew,
  onToggleYaml,
  isYamlOpen,
  yamlIssueCount = 0,
}: FlowsDrawerCollapsedActionsProps) => (
  <Box
    display="flex"
    flexDirection="column"
    alignItems="center"
    gap={1}
    px={1}
    pb={1}
  >
    <Tooltip title={searchLabel}>
      <IconButton size="small" onClick={onOpen}>
        <Search size={16} />
      </IconButton>
    </Tooltip>
    <YamlToggleButton
      label={yamlLabel}
      onToggle={onToggleYaml}
      isOpen={isYamlOpen}
      issueCount={yamlIssueCount}
    />
    <Tooltip title={importWorkflowLabel}>
      <span>
        <IconButton
          size="small"
          onClick={onImport}
          disabled={importWorkflowDisabled}
        >
          <Upload size={16} />
        </IconButton>
      </span>
    </Tooltip>
    {onNew ? (
      <Tooltip title={newWorkflowLabel}>
        <span>
          <IconButton size="small" onClick={onNew} disabled={!onNew}>
            <Plus size={16} />
          </IconButton>
        </span>
      </Tooltip>
    ) : null}
  </Box>
);
