/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Inject, OnModuleInit } from '@nestjs/common';

import { LoggerService } from '@/logger/logger.service';

export abstract class Extension implements OnModuleInit {
  @Inject(LoggerService)
  protected readonly logger: LoggerService;

  constructor(public readonly name: string) {}

  getName() {
    return this.name;
  }

  async onModuleInit() {}
}
