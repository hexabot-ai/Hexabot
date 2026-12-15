/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { attachmentFullSchema, attachmentSchema } from '@hexabot-ai/types';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsIn,
  IsMimeType,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

import { ChannelName } from '@/channel/types';
import { IsUUIDv4 } from '@/utils/decorators/is-uuid.decorator';
import { TDto } from '@/utils/types/dto.types';

import {
  AttachmentAccess,
  AttachmentCreatedByRef,
  AttachmentResourceRef,
} from '../types';

export class AttachmentMetadataDto {
  /**
   * Attachment original file name
   */
  @ApiProperty({ description: 'Attachment original file name', type: String })
  @IsNotEmpty()
  @IsString()
  name: string;

  /**
   * Attachment size in bytes
   */
  @ApiProperty({ description: 'Attachment size in bytes', type: Number })
  @IsNotEmpty()
  @IsNumber()
  size: number;

  /**
   * Attachment MIME type
   */
  @ApiProperty({ description: 'Attachment MIME type', type: String })
  @IsNotEmpty()
  @IsString()
  @IsMimeType()
  type: string;

  /**
   * Attachment specia channel(s) metadata
   */
  @ApiPropertyOptional({ description: 'Attachment channel', type: Object })
  @IsNotEmpty()
  @IsObject()
  channel?: Partial<Record<ChannelName, any>>;

  /**
   * Attachment resource reference
   */
  @ApiProperty({
    description: 'Attachment Resource Ref',
    enum: Object.values(AttachmentResourceRef),
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(Object.values(AttachmentResourceRef))
  resourceRef: AttachmentResourceRef;

  /**
   * Attachment Owner Type
   */
  @ApiProperty({
    description: 'Attachment Owner Type',
    enum: Object.values(AttachmentCreatedByRef),
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(Object.values(AttachmentCreatedByRef))
  createdByRef: AttachmentCreatedByRef;

  /**
   * Attachment Access
   */
  @ApiProperty({
    description: 'Attachment Access',
    enum: Object.values(AttachmentAccess),
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(Object.values(AttachmentAccess))
  access: AttachmentAccess;

  /**
   * Attachment Owner : Subscriber or User ID
   */
  @ApiProperty({
    description: 'Attachment Owner : Subscriber / User ID',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  @IsUUIDv4({ message: 'CreatedBy must be a valid UUID' })
  createdBy: string;
}

export class AttachmentCreateDto extends AttachmentMetadataDto {
  /**
   * Attachment location (file would/should be stored under a unique name)
   */
  @ApiProperty({ description: 'Attachment location', type: String })
  @IsNotEmpty()
  @IsString()
  location: string;
}

export class AttachmentDownloadDto {
  /**
   * Attachment file name
   */
  @ApiPropertyOptional({
    description: 'Attachment download filename',
    type: String,
  })
  @Type(() => String)
  @MaxLength(255)
  @IsOptional()
  filename?: string;
}

export class AttachmentContextParamDto {
  @ApiProperty({
    description: 'Attachment Resource Reference',
    enum: Object.values(AttachmentResourceRef),
  })
  @IsString()
  @IsIn(Object.values(AttachmentResourceRef))
  @IsNotEmpty()
  resourceRef: AttachmentResourceRef;

  @ApiPropertyOptional({
    description: 'Attachment Access',
    enum: Object.values(AttachmentAccess),
  })
  @IsString()
  @IsIn(Object.values(AttachmentAccess))
  @IsOptional()
  access?: AttachmentAccess;
}

export type AttachmentDto = TDto<
  {
    plain: typeof attachmentSchema;
    full: typeof attachmentFullSchema;
  },
  {
    create: AttachmentCreateDto;
  }
>;
