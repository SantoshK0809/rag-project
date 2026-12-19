import handleLlmResponse from "./llm.js";
import { getVectorStore } from "./pinecone.js";

// let question = "What does santosh do?"
let question = "Does santosh has any kind of experinece with next.js?"
// let question = "What is navi mumbai located?"

let vectorStore = await getVectorStore();
const result = await vectorStore.similaritySearch(question, 3);
const context = result.map((docs) => docs.pageContent).join("\n");

const prompt = `Answer the questions only if the answer belongs to the context. Otherwise simply say - "I don't have any kind of idea, what are you asking about"
context : ${context}
question : ${question}
`

const response = await handleLlmResponse(prompt);
console.log(response.content)