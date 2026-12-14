/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { labelSchema, labelFullSchema } from '@hexabot-ai/types';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  RelationId,
} from 'typeorm';

import { AuditLabel } from '@/audit/decorators/audit-label.decorator';
import { BaseOrmEntity } from '@/database/entities/base.entity';
import { AsRelation } from '@/utils/decorators/relation-ref.decorator';

import { LabelDto } from '../dto/label.dto';

import { LabelGroupOrmEntity } from './label-group.entity';
import { SubscriberOrmEntity } from './subscriber.entity';

@Entity({ name: 'labels' })
@Index(['title'], { unique: true })
@Index(['name'], { unique: true })
export class LabelOrmEntity extends BaseOrmEntity<LabelDto> {
  plainCls = labelSchema;

  fullCls = labelFullSchema;

  @AuditLabel()
  @Column()
  title!: string;

  @Column()
  name!: string;

  @ManyToOne(() => LabelGroupOrmEntity, (group) => group.labels, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'group_id' })
  @AsRelation()
  group?: LabelGroupOrmEntity | null;

  @RelationId((label: LabelOrmEntity) => label.group)
  private readonly groupId?: string | null;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  @Column({ default: false })
  builtin!: boolean;

  @ManyToMany(() => SubscriberOrmEntity, (subscriber) => subscriber.labels)
  @AsRelation({ allowArray: true })
  users?: SubscriberOrmEntity[];
}
