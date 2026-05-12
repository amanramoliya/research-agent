import os

from openai import AsyncOpenAI

client = AsyncOpenAI(
    api_key=os.getenv("OPENROUTER_API_KEY"),
    base_url="https://openrouter.ai/api/v1",
)


async def generate_completion(prompt: str,
    max_tokens: int = 1200,):

    completion = await client.chat.completions.create(
        model="openai/gpt-4.1-mini",

        messages=[
            {
                "role": "system",
                "content": (
                    "You are a professional AI research assistant."
                ),
            },
            {
                "role": "user",
                "content": prompt,
            },
        ],

        temperature=0.3,

        # IMPORTANT FIX
        max_tokens=1200,
    )

    return completion.choices[0].message.content