/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable, Scope } from '@nestjs/common';

import { MessageInboundEvent } from '@/channel/lib/inbound-events';

import { WorkflowRuntimeContext } from './workflow-runtime.context';

@Injectable({ scope: Scope.TRANSIENT })
export class ConversationalWorkflowContext extends WorkflowRuntimeContext<MessageInboundEvent> {
  event: MessageInboundEvent;
}
