/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import type {
  Subscriber as SharedSubscriber,
  SubscriberStub as SharedSubscriberStub,
} from "@hexabot-ai/types";

export type SubscriberStub = SharedSubscriberStub & {
  fullName?: string;
};

export type Subscriber = SharedSubscriber & {
  fullName?: string;
};
