
import { GoogleGenerativeAI } from "@google/generative-ai";
import { AQROSNG_SYSTEM_PROMPT } from "@/lib/prompts";
import { NextResponse } from "next/server";

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AIzaSyDYJqU_3K399uYr4f6RNbdqgcG7UeFvEEc");

export async function POST(req: Request) {
    try {
        const { messages, context = [] } = await req.json();

        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                { error: "Gemini API Key is missing. Please add it to .env.local" },
                { status: 500 }
            );
        }

        const currentMessage = messages[messages.length - 1];
        const history = messages.slice(0, -1);

        // 1. Format History
        // Python: history_str = "\n".join([f"{msg['role']}: {msg['content']}" for msg in history])
        const historyStr = history
            .map((msg: any) => `${msg.role}: ${msg.content}`)
            .join("\n");

        // 2. Format Context (Placeholder logic as we don't have RAG yet, but structure supports it)
        // Python: context_str = ...
        const contextStr = context
            .map((doc: any) => `Mənbə: ${doc.metadata?.source || 'N/A'}\nMəzmun: ${doc.page_content || JSON.stringify(doc)}`)
            .join("\n\n---\n\n");

        // 3. Construct Final Prompt
        const finalPrompt = `
    ${AQROSNG_SYSTEM_PROMPT}

    ==================================================
    **Söhbət Tarixçəsi:**
    ${historyStr}

    **Cari Kontekst (Axtarış və Hava Məlumatları):**
    ${contextStr || "Məlumat yoxdur"}
    ==================================================

    **İstifadəçinin Cari Sualı:**
    ${currentMessage.content}

    **Sənin Yekun Cavabın:**
    `;

        // 4. Call Gemini (using gemini-1.5-pro-latest for free tier)
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // We send it as a single prompt because we formatted history into it manually
        const result = await model.generateContentStream(finalPrompt);

        // Create a readable stream from the response
        const stream = new ReadableStream({
            async start(controller) {
                for await (const chunk of result.stream) {
                    const chunkText = chunk.text();
                    if (chunkText) {
                        controller.enqueue(new TextEncoder().encode(chunkText));
                    }
                }
                controller.close();
            },
        });

        return new NextResponse(stream);

    } catch (error: any) {
        console.error("Chat API Error:", error);
        return NextResponse.json(
            { error: error.message || "Failed to generate response" },
            { status: 500 }
        );
    }
}
