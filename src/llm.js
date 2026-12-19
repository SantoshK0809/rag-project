import dotenv from 'dotenv';
dotenv.config();
import { ChatGroq } from "@langchain/groq";

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    apiKey: process.env.GROQ_API_KEY
});

const handleLlmResponse = async (prompt) => {
    const aiResponse = await llm.invoke(prompt);
    return aiResponse;
}

export default handleLlmResponse;