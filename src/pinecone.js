import dotenv from 'dotenv';
dotenv.config();
import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeEmbeddings, PineconeStore } from '@langchain/pinecone'

export const embedding = new PineconeEmbeddings({
    model: "multilingual-e5-large"
})

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY
}); // reads PINECONE_API_KEY

// await pc.indexes.create({
//     name: process.env.PINECONE_INDEX,
//     schema: {
//         fields: {
//             chunk_text: { type: 'string', fullTextSearch: { language: 'en' }, embed: {} },
//         },
//     },
//     waitUntilReady: true,
//     suppressConflicts: true,
// });

// const index = pc.index({ name: process.env.PINECONE_INDEX, namespace: '__default__' });

export const pineconeIndex = pc.index(process.env.PINECONE_INDEX);
export const namespace = "santosh-resume";
export const getVectorStore = () => {
    return PineconeStore.fromExistingIndex(embedding, { pineconeIndex, namespace })
}