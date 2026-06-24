import { QdrantVectorStore } from '@langchain/qdrant';
import { answerChain } from '../chains/answerChain';
import config from '../config/config';
import { embeddings } from '../config/llm/embeddings';
import { llm } from '../config/llm/openai';
import { qdrant } from '../config/qdrant/qdrant';

export class ChatService {
  static async retrieveContext(question: string) {
    // const queryEmbedding = await embeddings.embedQuery(question);

    // const results = await qdrant.search(config.QDRANT_COLLECTION_NAME, {
    //   vector: queryEmbedding,
    //   limit: 1,
    // });

    // const context = results.map((item) => item.payload?.text).join('\n\n');

    // return context;

    // LangChain retriever
    const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
      client: qdrant,
      collectionName: config.QDRANT_COLLECTION_NAME,
    });

    const retriever = vectorStore.asRetriever(1);

    const docs = await retriever.invoke(question);

    const context = docs.map((doc) => doc.pageContent).join('\n\n');

    return context;
  }

  static async askQuestion(question: string) {
    const context = await this.retrieveContext(question);

    // Simple prompt
    // const prompt = `
    //   You are a knowledge assistant.

    //   Answer only from the provided context.

    //   Context:
    //   ${context}

    //   Question:
    //   ${question}

    //   If the answer is not found in the context, say:
    //   "Information not found."
    // `;

    // const response = await llm.invoke(prompt);

    // return {
    //   answer: response.content
    // };

    // todo: RAG without asking source

    // LangChain LCEL approach
    const response = await answerChain.invoke({
      context,
      question,
    });

    return response;
  }
}
