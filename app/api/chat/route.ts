import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME } from "@/lib/auth-cookie";
import { verifyJwtToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value;
    if (!token || !verifyJwtToken(token)) {
      return Response.json({ reply: "Unauthorized. Please login first." }, { status: 401 });
    }

    const { message } = await req.json();

    const openRouterKey = process.env.OPENROUTER_API_KEY;
    const openAIKey = process.env.OPENAI_API_KEY;

    if (!openRouterKey && !openAIKey) {
      return Response.json(
        {
          reply:
            "Missing API key. Set OPENROUTER_API_KEY or OPENAI_API_KEY in .env.local.",
        },
        { status: 500 }
      );
    }

    const isOpenRouter = Boolean(openRouterKey);
    const endpoint = isOpenRouter
      ? "https://openrouter.ai/api/v1/chat/completions"
      : "https://api.openai.com/v1/chat/completions";
    const model = isOpenRouter
      ? "mistralai/mistral-7b-instruct:free"
      : "gpt-4o-mini";
    const apiKey = openRouterKey ?? openAIKey ?? "";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: message },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok || !data?.choices?.[0]?.message?.content) {
      const errorCode = data?.error?.code;
      const errorMessage = data?.error?.message;

      if (errorCode === "insufficient_quota") {
        return Response.json(
          {
            reply:
              "API quota exceeded. Add billing/credits to your OpenAI account, or set OPENROUTER_API_KEY to use OpenRouter.",
          },
          { status: 402 }
        );
      }

      if (response.status === 401) {
        return Response.json(
          {
            reply:
              "Authentication failed. Check your API key in .env.local and restart the dev server.",
          },
          { status: 401 }
        );
      }

      return Response.json(
        {
          reply: `AI request failed (${response.status}). ${
            errorMessage ?? "Unknown upstream error."
          }`,
        },
        { status: response.status || 500 }
      );
    }

    return Response.json({
      reply: data.choices[0].message.content,
    });

  } catch (error) {
    console.error(error);

    return Response.json(
      { reply: "Server error occurred." },
      { status: 500 }
    );
  }
}
