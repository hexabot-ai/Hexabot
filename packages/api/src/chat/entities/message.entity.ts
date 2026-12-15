/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import {
  messageSchema,
  messageFullSchema,
  StdIncomingMessage,
  StdOutgoingMessage,
} from '@hexabot-ai/types';
import {
  Check,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  RelationId,
} from 'typeorm';

import { JsonColumn } from '@/database/decorators/json-column.decorator';
import { BaseOrmEntity } from '@/database/entities/base.entity';
import { UserOrmEntity } from '@/user/entities/user.entity';
import { AsRelation } from '@/utils/decorators/relation-ref.decorator';

import { MessageDto } from '../dto/message.dto';

import { SubscriberOrmEntity } from './subscriber.entity';
import { ThreadOrmEntity } from './thread.entity';

@Check(
  'CHK_MESSAGES_SENDER_OR_RECIPIENT',
  '"sender_id" IS NOT NULL OR "recipient_id" IS NOT NULL',
)
@Entity({ name: 'messages' })
export class MessageOrmEntity extends BaseOrmEntity<MessageDto> {
  plainCls = messageSchema;

  fullCls = messageFullSchema;

  @Column({ type: 'varchar', length: 255, nullable: true })
  mid?: string | null;

  @ManyToOne(() => SubscriberOrmEntity, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'sender_id' })
  @AsRelation()
  sender?: SubscriberOrmEntity | null;

  @RelationId((message: MessageOrmEntity) => message.sender)
  private readonly senderId?: string | null;

  @ManyToOne(() => SubscriberOrmEntity, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'recipient_id' })
  @AsRelation()
  recipient?: SubscriberOrmEntity | null;

  @RelationId((message: MessageOrmEntity) => message.recipient)
  private readonly recipientId?: string | null;

  @ManyToOne(() => UserOrmEntity, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'sent_by_id' })
  @AsRelation()
  sentBy?: UserOrmEntity | null;

  @RelationId((message: MessageOrmEntity) => message.sentBy)
  private readonly sentById?: string | null;

  @ManyToOne(() => ThreadOrmEntity, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'thread_id' })
  @AsRelation()
  thread!: ThreadOrmEntity;

  @RelationId((message: MessageOrmEntity) => message.thread)
  private readonly threadId!: string;

  @JsonColumn()
  message!: StdOutgoingMessage | StdIncomingMessage;

  @Column({ default: false })
  read!: boolean;

  @Column({ default: false })
  delivery!: boolean;

  @Column({ default: false })
  handover!: boolean;
}
