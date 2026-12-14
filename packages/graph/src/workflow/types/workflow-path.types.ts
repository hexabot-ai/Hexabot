/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import type { FlowStepPath, StepType } from "@hexabot-ai/agentic";

export type { FlowStepPath };

export type EdgeInsertType =
  | StepType.Conditional
  | StepType.Loop
  | StepType.Parallel
  | "step";

export type OnOpenInsertMenu = (
  anchorEl: HTMLElement,
  path: FlowStepPath,
) => void;

export type EdgeInsertData = {
  insertPath?: FlowStepPath;
  onOpenInsertMenu?: OnOpenInsertMenu;
};
