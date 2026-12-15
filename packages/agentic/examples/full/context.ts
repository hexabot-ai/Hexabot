/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import {
  BaseWorkflowContext,
  WorkflowEventEmitter,
  type WorkflowEventEmitterLike,
} from '../../src';

export type ExampleContextState = {
  user_id: string;
  account_tier: string;
  locale: string;
  timezone: string;
  channel: string;
  thread_id: string;
  full_transcript: string;
  last_summary: string;
  support_playbook: string;
  product_brief: string;
};

export class ExampleContext extends BaseWorkflowContext<ExampleContextState> {
  public eventEmitter: WorkflowEventEmitterLike<WorkflowEventEmitter>;

  constructor(
    state: ExampleContextState,
    eventEmitter: WorkflowEventEmitterLike<WorkflowEventEmitter> = new WorkflowEventEmitter(),
  ) {
    super(state);
    this.eventEmitter = eventEmitter;
  }

  log(message: string, payload?: unknown): void {
    const suffix = payload === undefined ? '' : ` ${JSON.stringify(payload)}`;
    console.log(`[workflow] ${message}${suffix}`);
  }
}
