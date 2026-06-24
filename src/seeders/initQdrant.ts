import config from '../config/config';
import { qdrant } from '../config/qdrant/qdrant';
import { QDRANT_VECTOR_SIZE } from '../constants/constants';

const VECTOR_SIZE = QDRANT_VECTOR_SIZE; // text-embedding-3-small

async function initializeQdrant() {
  const collections = await qdrant.getCollections();

  const collectionNames = collections.collections.map((c) => c.name);

  if (!collectionNames.includes(config.QDRANT_COLLECTION_NAME)) {
    await qdrant.createCollection(config.QDRANT_COLLECTION_NAME, {
      vectors: {
        size: VECTOR_SIZE,
        distance: 'Cosine',
      },
    });

    console.log(`Created ${config.QDRANT_COLLECTION_NAME} collection`);
  } else {
    console.log(`${config.QDRANT_COLLECTION_NAME} collection is already available`);
  }
}
initializeQdrant()
  .catch((e) => {
    console.log(e);
  })
  .finally(() => {
    console.log('Completed');
  });
