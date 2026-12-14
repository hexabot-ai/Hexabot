/*
 * Hexabot — MIT License
 * Copyright (c) 2026 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { StdEventType } from '@hexabot-ai/types';

import { ChannelInboundEventContext } from '@/channel/lib/inbound-events';
import { ChannelName } from '@/channel/types';

import { Web } from '../../types';

import BaseWebInboundEvent from './base-web-inbound.event';

export class TypingNotificationInboundEvent<
  N extends ChannelName = ChannelName,
> extends BaseWebInboundEvent<N> {
  constructor(
    context: ChannelInboundEventContext<
      N,
      Web.StatusTypingEvent,
      SubscriberChannelDict[N]
    >,
  ) {
    super(context);
  }

  override getEventType(): StdEventType {
    return StdEventType.typing;
  }
}

export default TypingNotificationInboundEvent;
