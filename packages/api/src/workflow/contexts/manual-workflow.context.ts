/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable, Scope } from '@nestjs/common';

import { ManualEventWrapper } from '../lib/trigger-event-wrapper';

import { WorkflowRuntimeContext } from './workflow-runtime.context';

@Injectable({ scope: Scope.TRANSIENT })
export class ManualWorkflowContext extends WorkflowRuntimeContext<ManualEventWrapper> {
  event: ManualEventWrapper;
}
