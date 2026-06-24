import type { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

export const validateChat = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const schema = Joi.object({
    question: Joi.string().required().messages({
      'string.empty': 'Question is required',
    }),
    sessionId: Joi.string().required().messages({
      'string.empty': 'Session id is required',
    }),
  }).options({ stripUnknown: true });

  const validatedBody = await schema.validateAsync(req.body, { abortEarly: false });

  req.body = validatedBody;

  return next();
};
