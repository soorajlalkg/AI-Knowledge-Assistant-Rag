import { QdrantClient } from '@qdrant/js-client-rest';
import config from '../config';

export const qdrant = new QdrantClient({
  url: config.QDRANT_URL,
});
