/**
 * 1. Load PDF
 * 2. Chunk the PDF
 * 3. Form a embeddings
 * 4. Store in vector DB
 */

import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters'
import { PineconeStore } from '@langchain/pinecone';
import { embedding, pineconeIndex, namespace } from './pinecone.js'

/* 1. Load PDF */
const loader = new PDFLoader('data/Santosh_Kirtane_Resume.pdf');
const docs = await loader.load();
console.log(docs);

/* 2. Chunk the PDF */
const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,
});
const chunks = await splitter.splitDocuments(docs);

/**
 * Jab hum template literal ${} ke andar object ya array of objects pass karte hain, JavaScript automatically     usse string mein convert karta hai. Isliye [object Object] output milta hai instead of actual object data.

    // ❌ Template literal converts objects into strings
    console.log(`Chunks: ${chunks}`);
    // Output: Chunks: [object Object],[object Object]

    // ✅ Direct console.log() preserves object structure
    console.log(chunks);

    // ✅ To print objects inside a template literal
    console.log(`Chunks: ${JSON.stringify(chunks, null, 2)}`);
    
    Remember:
    1. Template Literal ${} → Automatically converts objects into strings.
    2. Direct console.log() → Displays actual object/array structure.
    3. JSON.stringify() → Converts objects into readable JSON strings.
    4. .parse() → Arrays don't have a parse() method.

    ✅ Golden Rule: Jab bhi objects ya arrays inspect karne ho, prefer console.log(object) instead of console.log(\${object}`)`.
 */
// console.log(`Here are our chunks - ${JSON.stringify(chunks, null, 2)}`)
console.log("Created chunks are here - ", chunks);


/*
 * 3. Create the embeddings and store them.
 */

const embed = await PineconeStore.fromDocuments(chunks, embedding, {
    pineconeIndex,
    namespace
})

console.log(embed);
console.log("Data stored successfully in vector DB.")