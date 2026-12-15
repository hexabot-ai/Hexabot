/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { labelGroupSchema, labelGroupFullSchema } from '@hexabot-ai/types';
import { Column, Entity, Index, OneToMany } from 'typeorm';

import { AuditLabel } from '@/audit/decorators/audit-label.decorator';
import { BaseOrmEntity } from '@/database/entities/base.entity';

import { LabelGroupDto } from '../dto/label-group.dto';

import { LabelOrmEntity } from './label.entity';

@Entity({ name: 'label_groups' })
@Index(['name'], { unique: true })
export class LabelGroupOrmEntity extends BaseOrmEntity<LabelGroupDto> {
  plainCls = labelGroupSchema;

  fullCls = labelGroupFullSchema;

  @AuditLabel()
  @Column()
  name!: string;

  @OneToMany(() => LabelOrmEntity, (label) => label.group)
  labels?: LabelOrmEntity[];
}
