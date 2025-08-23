// Direct API call using fetch (no axios required)

const API_KEY = "YOUR_OPENROUTER_API_KEY"; // ⚠️ Don't expose in production

export async function askChatbot(question) {
  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini", // you can change model
          messages: [
            { role: "system", content: "You are a helpful assistant." },
            { role: "user", content: question },
          ],
        }),
      }
    );

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (err) {
    console.error(err);
    throw new Error("Failed to fetch AI response");
  }
}
