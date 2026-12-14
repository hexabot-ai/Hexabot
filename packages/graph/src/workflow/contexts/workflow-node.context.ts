/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { createContext } from "react";

import type { IWorkflowNodeContext } from "../types/workflow-node.types";

export const WorkflowNodeContext = createContext<IWorkflowNodeContext | null>(
  null,
);
