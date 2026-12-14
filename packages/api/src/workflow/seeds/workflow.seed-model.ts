/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { WorkflowCreateDto } from '../dto/workflow.dto';
import { WorkflowType } from '../types';

export const workflowModels = (creatorId: string): WorkflowCreateDto[] => [
  {
    name: 'default',
    description: 'Built-in default workflow.',
    type: WorkflowType.conversational,
    schedule: null,
    createdBy: creatorId,
    builtin: true,
  },
];
