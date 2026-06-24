import { OpenAIEmbeddings } from '@langchain/openai';
import { OPEN_AI_EMBEDDING_MODEL } from '../../constants/constants';

export const embeddings = new OpenAIEmbeddings({
  model: OPEN_AI_EMBEDDING_MODEL,
});
