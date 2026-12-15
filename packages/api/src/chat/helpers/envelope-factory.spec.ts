/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import {
  AttachmentPayload,
  Button,
  ButtonType,
  ContentElement,
  ContentOptions,
  ContentPagination,
  FileType,
  OutgoingMessageType,
  StdQuickReply,
} from '@hexabot-ai/types';

import { EnvelopeFactory } from './envelope-factory';

// Mock getRandomElement to produce a predictable result in tests.
jest.mock('@/utils/helpers/safeRandom', () => ({
  getRandomElement: (array) => (Array.isArray(array) ? array[0] : array),
}));

describe('EnvelopeFactory', () => {
  let factory: EnvelopeFactory;

  beforeEach(async () => {
    factory = new EnvelopeFactory();
  });

  describe('processText', () => {
    it('returns the provided text when a string is provided', () => {
      const input = 'Hello there';
      const result = factory.processText(input);
      expect(result).toBe('Hello there');
    });

    it('returns a consistent element when an array is provided', () => {
      const texts = ['First option', 'Second option'];
      const result = factory.processText(texts);
      expect(result).toBe('First option');
    });
  });

  describe('buildTextEnvelope', () => {
    it('should build a text envelope with processed text', () => {
      const input = 'Hello there';
      const envelope = factory.buildTextEnvelope(input);
      expect(envelope.type).toBe(OutgoingMessageType.text);
      expect(envelope.data.text).toBe('Hello there');
    });
  });

  describe('buildQuickRepliesEnvelope', () => {
    it('should build a quick replies envelope with processed text and quick replies', () => {
      const input = 'Choose an option';
      const quickReplies = [
        {
          title: 'Yes',
          payload: 'do_123',
        },
        {
          title: 'No',
          payload: 'dont_123',
        },
      ] as StdQuickReply[];
      const envelope = factory.buildQuickRepliesEnvelope(input, quickReplies);
      expect(envelope.type).toBe(OutgoingMessageType.quickReply);
      expect(envelope.data.text).toBe('Choose an option');
      expect(envelope.data.quickReplies).toHaveLength(2);
      expect(envelope.data.quickReplies[0].title).toBe('Yes');
      expect(envelope.data.quickReplies[0].payload).toBe('do_123');
      expect(envelope.data.quickReplies[1].title).toBe('No');
      expect(envelope.data.quickReplies[1].payload).toBe('dont_123');
    });
  });

  describe('buildButtonsEnvelope', () => {
    it('should build a buttons envelope with processed text and buttons', () => {
      const input = 'Press a button';
      const buttons: Button[] = [
        {
          type: ButtonType.postback,
          title: 'Click company',
          payload: 'btn_123',
        },
        {
          type: ButtonType.web_url,
          title: 'Visit company',
          url: 'https://example.com',
        },
      ];
      const envelope = factory.buildButtonsEnvelope(input, buttons);
      expect(envelope.type).toBe(OutgoingMessageType.buttons);
      expect(envelope.data.text).toBe('Press a button');
      expect(envelope.data.buttons).toHaveLength(2);
      // For a postback button, both title and payload are processed.
      expect(envelope.data.buttons[0].title).toBe('Click company');
      // @ts-expect-error part of the test
      expect(envelope.data.buttons[0].payload).toBe('btn_123');
      // For a non-postback button, only the title is processed.
      expect(envelope.data.buttons[1].title).toBe('Visit company');
      // @ts-expect-error part of the test
      expect(envelope.data.buttons[1].url).toBe('https://example.com');
    });
  });

  describe('buildAttachmentEnvelope', () => {
    it('should build an attachment envelope with the provided attachment and processed quick replies', () => {
      const attachment = {
        type: FileType.image,
        payload: {
          url: 'https://example.com/image.png',
        },
      } as AttachmentPayload;
      const quickReplies = [
        {
          title: 'Yes company',
          payload: 'do_123',
        },
      ] as StdQuickReply[];
      const envelope = factory.buildAttachmentEnvelope(
        attachment,
        quickReplies,
      );
      expect(envelope.type).toBe(OutgoingMessageType.attachment);
      expect(envelope.data.attachment).toEqual(attachment);
      expect(envelope.data.quickReplies).toHaveLength(1);
      expect(envelope.data.quickReplies?.[0].title).toBe('Yes company');
      expect(envelope.data.quickReplies?.[0].payload).toBe('do_123');
    });
  });

  describe('buildListEnvelope', () => {
    it('should build a list (or carousel) envelope with options, elements and pagination', () => {
      const elements = [
        { id: '1', title: 'Element 1' },
        { id: '2', title: 'Element 2' },
        { id: '3', title: 'Element 3' },
      ] as ContentElement[];
      // Test both carousel and list formats.
      [OutgoingMessageType.carousel, OutgoingMessageType.list].forEach(
        (format) => {
          const options = {
            buttons: [],
            display: format,
            limit: 3,
            fields: {
              title: 'title',
              subtitle: '',
              image_url: '',
            },
          } as unknown as ContentOptions;
          const pagination = {
            total: 3,
            skip: 0,
            limit: 3,
          } as ContentPagination;
          const envelope = factory.buildListEnvelope(
            format as OutgoingMessageType.carousel | OutgoingMessageType.list,
            options,
            elements,
            pagination,
          );
          expect(envelope.type).toBe(format);
          expect(envelope.data.options).toEqual(options);
          expect(envelope.data.elements).toEqual(elements);
          expect(envelope.data.pagination).toEqual(pagination);
        },
      );
    });
  });

  describe('buildSystemEnvelope', () => {
    it('should build a system envelope with outcome and data', () => {
      const outcome = 'success';
      const data = { key: 'value' };
      const envelope = factory.buildSystemEnvelope(outcome, data);
      expect(envelope.type).toBe(OutgoingMessageType.system);
      expect(envelope.data.outcome).toBe(outcome);
      expect(envelope.data.data).toEqual(data);
    });
  });
});
