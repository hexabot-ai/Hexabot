/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { ChannelName } from '@/channel/types';

declare global {
  interface SubscriberChannelDict
    extends Record<ChannelName | string, Record<string, any>> {}
}
