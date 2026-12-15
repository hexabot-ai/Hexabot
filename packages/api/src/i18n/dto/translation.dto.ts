/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { translationFullSchema, translationSchema } from '@hexabot-ai/types';
import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsObject, IsString } from 'class-validator';

import { TDto } from '@/utils/types/dto.types';

export class TranslationCreateDto {
  @ApiProperty({ description: 'Translation str', type: String })
  @IsNotEmpty()
  @IsString()
  str: string;

  @ApiProperty({ description: 'Translations', type: Object })
  @IsNotEmpty()
  @IsObject()
  translations: Record<string, string>;
}

export class TranslationUpdateDto extends PartialType(TranslationCreateDto) {}

export type TranslationDto = TDto<
  {
    plain: typeof translationSchema;
    full: typeof translationFullSchema;
  },
  {
    create: TranslationCreateDto;
    update: TranslationUpdateDto;
  }
>;
