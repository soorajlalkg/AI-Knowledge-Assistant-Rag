import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { CheerioWebBaseLoader } from '@langchain/community/document_loaders/web/cheerio';
import { PuppeteerWebBaseLoader } from '@langchain/community/document_loaders/web/puppeteer';
import { qdrant } from '../config/qdrant/qdrant';
import { embeddings } from '../config/llm/embeddings';
import config from '../config/config';

import fs from 'fs/promises';
import pdf from 'pdf-parse';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { UPLOAD_PATH } from '../constants/constants';

export class IngestService {
  static async processPdf(fileName: string) {
    const filePath = path.join(__dirname, `../${UPLOAD_PATH}/${fileName}`);

    const loader = new PDFLoader(filePath);
    const docs = await loader.load();

    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });

    const chunks = await splitter.splitDocuments(docs);

    const vectors = await embeddings.embedDocuments(chunks.map((chunk) => chunk.pageContent));

    const points = chunks.map((chunk, index) => ({
      id: crypto.randomUUID(),
      vector: vectors[index],
      payload: {
        sourceType: 'pdf',
        text: chunk.pageContent,
        source: fileName,
        page: chunk.metadata.page,
        chunkId: index,
      },
    }));

    await qdrant.upsert(config.QDRANT_COLLECTION_NAME, {
      wait: true,
      points,
    });

    return {
      totalChunks: chunks.length,
      source: fileName,
    };
  }

  static async processWithPdfParse(fileName: string) {
    const filePath = path.join(__dirname, `../${UPLOAD_PATH}/${fileName}`);

    const buffer = await fs.readFile(filePath);
    const data = await pdf(buffer);

    const text = data.text.trim();

    if (!text) {
      throw new Error('No text found in PDF');
    }

    const chunkSize = 1000;
    const overlap = 200;

    const chunks: string[] = [];

    for (let i = 0; i < text.length; i += chunkSize - overlap) {
      chunks.push(text.slice(i, i + chunkSize));
    }

    const vectors = await embeddings.embedDocuments(chunks);

    const points = chunks.map((chunk, index) => ({
      id: uuidv4(),
      vector: vectors[index],
      payload: {
        sourceType: 'pdf',
        text: chunk,
        chunkId: index,
        source: fileName,
      },
    }));

    await qdrant.upsert(config.QDRANT_COLLECTION_NAME, {
      wait: true,
      points,
    });

    return {
      chunks: chunks.length,
    };
  }

  static async ingestWebsite(url: string) {
    // const loader = new CheerioWebBaseLoader(url);
    const loader = new PuppeteerWebBaseLoader(url, {
      launchOptions: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      },
    });

    const docs = await loader.load();

    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });

    const chunks = await splitter.splitDocuments(docs);

    const vectors = await embeddings.embedDocuments(chunks.map((chunk) => chunk.pageContent));

    const points = chunks.map((chunk, index) => ({
      id: uuidv4(),
      vector: vectors[index],
      payload: {
        sourceType: 'website',
        source: url,
        title: chunk.metadata?.title ?? '',
        text: chunk.pageContent,
        chunkId: index,
      },
    }));

    await qdrant.upsert(config.QDRANT_COLLECTION_NAME, {
      wait: true,
      points,
    });

    return {
      totalChunks: chunks.length,
      source: url,
    };
  }
}
