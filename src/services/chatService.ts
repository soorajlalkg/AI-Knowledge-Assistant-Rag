import { QdrantVectorStore } from '@langchain/qdrant';
import { answerChain } from '../chains/answerChain';
import config from '../config/config';
import { embeddings } from '../config/llm/embeddings';
import { qdrant } from '../config/qdrant/qdrant';
import { ChatSessionModel } from '../models/chatSessionModel';
import { ChatMessageModel } from '../models/chatMessageModel';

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

  static async newSession() {
    const session = await ChatSessionModel.create({
      title: 'New Chat',
    });

    return session;
  }

  static async askQuestion(question: string, sessionId: string) {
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

    const messages = await ChatMessageModel.find({
      sessionId,
    })
      .sort({ createdAt: 1 })
      .limit(10);
    const chatHistory = messages.map((msg) => `${msg.role}: ${msg.content}`).join('\n');

    await ChatMessageModel.create({
      sessionId,
      role: 'user',
      content: question,
    });

    // LangChain LCEL approach
    const response = await answerChain.invoke({
      context,
      question,
      chatHistory,
    });

    await ChatMessageModel.create({
      sessionId,
      role: 'assistant',
      content: response.answer,
    });

    return response;
  }

  static async getSessions() {
    return ChatSessionModel.find().sort({
      createdAt: 1,
    });
  }

  static async getMessages(sessionId: string) {
    return ChatMessageModel.find({
      sessionId,
    }).sort({
      createdAt: 1,
    });
  }
}
