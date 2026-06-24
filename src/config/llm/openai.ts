import { ChatOpenAI } from '@langchain/openai';
import config from '../../config/config';
import { OPEN_AI_MODEL } from '../../constants/constants';

export const llm = new ChatOpenAI({
  model: OPEN_AI_MODEL,
  temperature: 0,
  apiKey: config.OPEN_AI_KEY,
});
