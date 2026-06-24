import { Schema, model } from 'mongoose';

const ChatSessionSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const ChatSessionModel = model('ChatSession', ChatSessionSchema);
