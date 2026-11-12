import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { SYSTEM_PROMPT } from './prompt';
import { getContact } from './tools/getContact';
import { getCrazy } from './tools/getCrazy';
import { getInternship } from './tools/getInternship';
import { getPresentation } from './tools/getPresentation';
import { getProjects } from './tools/getProjects';
import { getResume } from './tools/getResume';
import { getSkills } from './tools/getSkills';
import { getSports } from './tools/getSports';
import { getWeather } from './tools/getWeather';

export const maxDuration = 30;

// ---------------------------------------------------------------------------
// Model provider: OpenCode free-tier inference (OpenAI-compatible endpoint).
// Replaces the previous Mistral setup, whose API key had expired.
// ---------------------------------------------------------------------------
const OPENCODE_BASE_URL =
  process.env.OPENCODE_BASE_URL ?? 'https://opencode.ai/inference/openai/v1';
const OPENCODE_MODEL = process.env.OPENCODE_MODEL ?? 'mimo-v2.6-flash-free';
const OPENCODE_ORG_ID = process.env.OPENCODE_ORG_ID;

function createProvider() {
  const apiKey = process.env.OPENCODE_API_KEY;
  if (!apiKey) {
    throw new Error(
      'OPENCODE_API_KEY is not set. Add it to .env.local (and to your Vercel project environment variables).',
    );
  }
  if (!OPENCODE_ORG_ID) {
    throw new Error(
      'OPENCODE_ORG_ID is not set. Add it to .env.local (and to your Vercel project environment variables).',
    );
  }

  return createOpenAI({
    name: 'opencode',
    baseURL: OPENCODE_BASE_URL,
    apiKey,
    headers: { 'x-opencode-org-id': OPENCODE_ORG_ID },
    // Third-party endpoint, so don't send OpenAI-only fields.
    compatibility: 'compatible',
  });
}

// ❌ Pas besoin de l'export ici, Next.js n'aime pas ça
function errorHandler(error: unknown) {
  if (error == null) {
    return 'Unknown error';
  }
  if (typeof error === 'string') {
    return error;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return JSON.stringify(error);
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    console.log('[CHAT-API] Incoming messages:', messages);

    // Filter and validate messages to prevent role sequencing errors
    const filteredMessages = messages.filter((msg: any) => {
      // Keep user and assistant messages
      if (msg.role === 'user' || msg.role === 'assistant') {
        return true;
      }
      // Filter out tool messages that might cause sequencing issues
      if (msg.role === 'tool') {
        console.log('[CHAT-API] Filtering out tool message to prevent sequencing error');
        return false;
      }
      return true;
    });

    // Add system prompt at the beginning
    filteredMessages.unshift(SYSTEM_PROMPT);

    const tools = {
      getProjects,
      getPresentation,
      getResume,
      getContact,
      getSkills,
      getSports,
      getCrazy,
      getInternship,
      getWeather,
    };

    const result = streamText({
      model: createProvider().chat(OPENCODE_MODEL),
      messages: filteredMessages,
      toolCallStreaming: true,
      tools,
      maxSteps: 2,
    });

    return result.toDataStreamResponse({
      getErrorMessage: errorHandler,
    });
  } catch (err) {
    console.error('Global error:', err);
    const errorMessage = errorHandler(err);
    return new Response(errorMessage, { status: 500 });
  }
}
