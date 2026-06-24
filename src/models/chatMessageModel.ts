import { Schema, model, Types } from 'mongoose';

const ChatMessageSchema = new Schema(
  {
    sessionId: {
      type: Types.ObjectId,
      ref: 'ChatSession',
      required: true,
    },

    role: {
      type: String,
      enum: ['user', 'assistant'],
      required: true,
    },

    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const ChatMessageModel = model('ChatMessage', ChatMessageSchema);
