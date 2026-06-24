import { Request, Response } from 'express';
import { ChatService } from '../services/chatService';
import { failedResponse, goodResponse } from '../utils/response';

export class ChatController {
  static newSession = async (req: Request, res: Response): Promise<void> => {
    const data = await ChatService.newSession();
    res.json(goodResponse({ data }, 'New session created successfully'));
  };

  static chat = async (req: Request, res: Response): Promise<void> => {
    const { question, sessionId } = req.body;
    const data = await ChatService.askQuestion(question, sessionId);
    res.json(goodResponse({ data }, 'Answer fetched successfully'));
  };

  static getSessions = async (req: Request, res: Response): Promise<void> => {
    const data = await ChatService.getSessions();
    res.json(goodResponse({ data }, 'Get sessions successfully'));
  };

  static getMessages = async (req: Request, res: Response): Promise<void> => {
    const { sessionId } = req.params;
    const data = await ChatService.getMessages(sessionId as string);
    res.json(goodResponse({ data }, 'Get messages successfully'));
  };
}
