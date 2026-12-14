/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const SocketReq = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const client = ctx.switchToWs().getClient<any>();

    return client.request; // Assuming `request` is attached to the client object
  },
);
