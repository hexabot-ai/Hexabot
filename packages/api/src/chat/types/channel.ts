/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { z } from 'zod';

import { ChannelName } from '@/channel/types';

// @todo : rename
export type SubscriberChannelData<C extends ChannelName = 'unknown'> =
  C extends 'unknown'
    ? { name: ChannelName }
    : {
        name: C;
      } & {
        data?: {
          // Channel's specific attributes
          [P in keyof SubscriberChannelDict[C]]: SubscriberChannelDict[C][P];
        };
      };

export const channelDataSchema = z.looseObject({
  name: z.string().min(1) as z.ZodType<ChannelName>,
});

export type Channel = z.infer<typeof channelDataSchema>;
