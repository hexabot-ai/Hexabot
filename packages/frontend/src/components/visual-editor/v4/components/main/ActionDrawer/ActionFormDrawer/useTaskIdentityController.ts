/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import type { WorkflowDefinition } from "@hexabot-ai/agentic";
import { useCallback, useEffect, useMemo, useState } from "react";

import { useTranslate } from "@/hooks/useTranslate";

import {
  isDefinitionNameAvailable,
  normalizeDefinitionName,
} from "../../../../utils/definition-name.utils";

type UseTaskIdentityControllerParams = {
  open: boolean;
  actionName?: string;
  taskName?: string;
  taskDescription?: string;
  definitions?: WorkflowDefinition["defs"];
};

export const useTaskIdentityController = ({
  open,
  actionName,
  taskName,
  taskDescription,
  definitions,
}: UseTaskIdentityControllerParams) => {
  const { t } = useTranslate();
  const [taskNameValue, setTaskNameValue] = useState("");
  const [taskDescriptionValue, setTaskDescriptionValue] = useState("");
  const normalizedTaskName = useMemo(
    () => normalizeDefinitionName(taskNameValue),
    [taskNameValue],
  );
  const taskNameValidationError = useMemo(() => {
    if (!taskName) {
      return null;
    }

    if (!taskNameValue.trim()) {
      return t("visual_editor.actions_drawer.form.step_id.errors.required");
    }

    if (!normalizedTaskName) {
      return t("visual_editor.actions_drawer.form.step_id.errors.snake_case");
    }

    if (!isDefinitionNameAvailable(normalizedTaskName, definitions, taskName)) {
      return t("visual_editor.actions_drawer.form.step_id.errors.unique");
    }

    return null;
  }, [definitions, normalizedTaskName, taskName, taskNameValue, t]);

  useEffect(() => {
    if (!open) {
      return;
    }

    setTaskNameValue(taskName ?? "");
    setTaskDescriptionValue(taskDescription ?? "");
  }, [open, actionName, taskName, taskDescription]);

  const handleTaskNameCommit = useCallback((nextTaskName: string) => {
    const nextNormalizedTaskName = normalizeDefinitionName(nextTaskName);

    setTaskNameValue(nextNormalizedTaskName || "");
  }, []);
  const handleTaskNameCancel = useCallback(() => {
    setTaskNameValue(taskName ?? "");
  }, [taskName]);
  const handleDescriptionCommit = useCallback((nextDescription: string) => {
    setTaskDescriptionValue(nextDescription);
  }, []);
  const handleDescriptionCancel = useCallback(() => {
    setTaskDescriptionValue(taskDescription ?? "");
  }, [taskDescription]);

  return {
    taskNameValue,
    taskDescriptionValue,
    normalizedTaskName,
    taskNameValidationError,
    handleTaskNameCommit,
    handleTaskNameCancel,
    handleDescriptionCommit,
    handleDescriptionCancel,
  };
};
