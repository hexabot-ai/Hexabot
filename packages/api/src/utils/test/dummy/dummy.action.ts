/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { z } from 'zod';

import { createAction } from '@/actions/create-action';
import { WorkflowRuntimeContext } from '@/workflow/contexts/workflow-runtime.context';

const InputSchema = z.object({
  message: z.string(),
});
type Input = z.infer<typeof InputSchema>;

const OutputSchema = z.object({
  echoed: z.string(),
});
type Output = z.infer<typeof OutputSchema>;

const ActionSettingsSchema = z.strictObject({
  prefix: z.string().prefault('Echo: '),
});
type ActionSettings = z.infer<typeof ActionSettingsSchema>;

export const DummyAction = createAction<
  Input,
  Output,
  WorkflowRuntimeContext,
  ActionSettings
>({
  name: 'dummy_action',
  description: 'Echoes the provided message',
  group: 'dummy',
  inputSchema: InputSchema,
  outputSchema: OutputSchema,
  settingsSchema: ActionSettingsSchema,
  async execute({ input, settings }) {
    const prefix = settings.prefix ?? '';

    return { echoed: `${prefix}${input.message}` };
  },
});
