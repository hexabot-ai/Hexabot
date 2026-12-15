/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { translationSchema, translationFullSchema } from '@hexabot-ai/types';
import { Column, Entity, Index } from 'typeorm';

import { AuditLabel } from '@/audit/decorators/audit-label.decorator';
import { JsonColumn } from '@/database/decorators/json-column.decorator';
import { BaseOrmEntity } from '@/database/entities/base.entity';

import { TranslationDto } from '../dto/translation.dto';

@Entity({ name: 'translations' })
export class TranslationOrmEntity extends BaseOrmEntity<TranslationDto> {
  plainCls = translationSchema;

  fullCls = translationFullSchema;

  @AuditLabel()
  @Column({ unique: true })
  @Index()
  str!: string;

  @JsonColumn()
  translations!: Record<string, string>;
}
