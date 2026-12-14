/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Global, Module } from '@nestjs/common';

import { UserModule } from '@/user/user.module';

import { SocketEventDispatcherService } from './services/socket-event-dispatcher.service';
import { WEBSOCKET_GATEWAY } from './tokens';
import { WebsocketGateway } from './websocket.gateway';

@Global()
@Module({
  imports: [UserModule],
  providers: [
    WebsocketGateway,
    { provide: WEBSOCKET_GATEWAY, useExisting: WebsocketGateway },
    SocketEventDispatcherService,
  ],
  exports: [WebsocketGateway, WEBSOCKET_GATEWAY],
})
export class WebsocketModule {}
