/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { useContext } from "react";

import { WorkflowContext } from "../contexts/workflow.context";
import { IWorkflowContext } from "../types/workflow.types";

export const useWorkflow = (): IWorkflowContext => {
  const context = useContext(WorkflowContext);

  if (!context) {
    throw new Error("useWorkflow must be used within an WorkflowContext");
  }

  return context;
};
