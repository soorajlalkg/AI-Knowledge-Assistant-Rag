import dotenv from 'dotenv';

dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  OPEN_AI_KEY: string;
  QDRANT_URL: string;
  QDRANT_COLLECTION_NAME: string;
  MONGO_URI: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',

  OPEN_AI_KEY: process.env.OPENAI_API_KEY as string,
  QDRANT_URL: process.env.QDRANT_URL as string,
  QDRANT_COLLECTION_NAME: process.env.QDRANT_COLLECTION_NAME as string,

  MONGO_URI: process.env.MONGO_URI as string,
};

export default config;
