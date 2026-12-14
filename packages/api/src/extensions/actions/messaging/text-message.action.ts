/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';
import { z } from 'zod';

import { ExecArgs } from '@/actions';
import { ActionService } from '@/actions/actions.service';
import { ConversationalWorkflowContext } from '@/workflow/contexts/conversational-workflow.context';

import {
  MessageAction,
  MessageActionSettings,
  messageActionOutputSchema,
  messageActionSettingsSchema,
} from './message-action.base';

const textMessageInputSchema = z.object({
  text: z.string().min(1).default('Hello World!').meta({
    title: 'Text',
    description: 'The text message to be sent.',
  }),
});

type TextMessageInput = z.infer<typeof textMessageInputSchema>;
type TextMessageSettings = MessageActionSettings;

const textMessageSettingsSchema = messageActionSettingsSchema;

@Injectable()
export class SendTextMessageAction extends MessageAction<
  TextMessageInput,
  TextMessageSettings
> {
  constructor(actionService: ActionService) {
    super(
      {
        name: 'send_text_message',
        description: 'Sends a text message to the subscriber.',
        inputSchema: textMessageInputSchema,
        outputSchema: messageActionOutputSchema,
        settingsSchema: textMessageSettingsSchema,
      },
      actionService,
    );
  }

  async execute({
    input,
    context,
    settings,
  }: ExecArgs<
    TextMessageInput,
    ConversationalWorkflowContext,
    TextMessageSettings
  >) {
    const prepared = await this.prepare(context);
    const envelope = prepared.envelopeFactory.buildTextEnvelope(input.text);

    return this.sendPreparedMessage(context, prepared, envelope, settings);
  }
}

export default SendTextMessageAction;
