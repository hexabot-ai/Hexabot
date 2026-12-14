/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { useWorkflowNode } from "../../hooks/useWorkflowNode";
import { ENodeType } from "../../types/workflow-node.types";

export const GenericNodeDescription = <T extends ENodeType = ENodeType>() => {
  const { description } = useWorkflowNode<T>();

  return (
    <p className="workflow-node-description" title={description}>
      {description}
    </p>
  );
};
