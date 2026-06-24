import { llm } from '../config/llm/openai';
import { AnswerSchema } from '../schemas/answerSchema';
import { answerPrompt } from '../prompts/answerPrompt';

const answerModel = llm.withStructuredOutput(AnswerSchema);

export const answerChain = answerPrompt.pipe(answerModel);
