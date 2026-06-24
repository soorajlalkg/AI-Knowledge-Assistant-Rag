import { Request, Response } from 'express';
import { ChatService } from '../services/chatService';

export class ChatController {
  static async chat(req: Request, res: Response) {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        message: 'Question required',
      });
    }

    const data = await ChatService.askQuestion(question);

    return res.json(data);
  }
}
