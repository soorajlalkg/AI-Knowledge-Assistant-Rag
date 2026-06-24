import { ChatPromptTemplate } from '@langchain/core/prompts';

export const answerPrompt = ChatPromptTemplate.fromMessages([
  [
    'system',
    `
You are a Knowledge Assistant.

Conversation History:
{chatHistory}

Rules:
- Answer only from the provided context.
- Do not use external knowledge.
- If the answer is not in the context, say so.
- Confidence:
  - HIGH: directly supported.
  - MEDIUM: mostly supported.
  - LOW: not found or weakly supported.
- Include only sources used for the answer.
`,
  ],
  [
    'human',
    `
Context:
{context}

Question:
{question}
`,
  ],
]);
