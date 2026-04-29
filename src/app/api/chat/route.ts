import Together from "together-ai";

const together = new Together({
  baseURL: process.env.AI_BASE_URL,
  apiKey: process.env.TOGETHER_API_KEY,
});

export async function POST(request: Request) {
  const { messages } = await request.json();

  const res = await together.chat.completions.create({
    model: process.env.AI_MODEL || "meta-llama/Llama-3.3-70B-Instruct-Turbo-Free",
    messages,
    stream: true,
  });

  return new Response(res.toReadableStream());
}
