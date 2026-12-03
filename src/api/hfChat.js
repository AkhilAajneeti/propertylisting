const chatbotApi = import.meta.env.VITE_CHATBOT_API;

if (!chatbotApi) {
  console.error("Chatbot API missing");
}

// Shown whenever we cannot get a real answer. The old copy was
// "AI unavailable", which told the visitor nothing and offered them
// nowhere to go, so a broken bot simply lost the enquiry.
const FALLBACK =
  "Sorry, our assistant is unavailable right now. " +
  "Please call us on +91 99995 70772 or use the WhatsApp button, " +
  "and our team will help you straight away.";

export const getGeminiReply = async (message) => {
  try {
    const response = await fetch(chatbotApi, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: message,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    // The endpoint answers 200 even when the upstream model call failed,
    // putting the reason in `error` instead of `choices`. Without this the
    // real cause never reached the console - the bot just said it was
    // unavailable. (That is how a retired model ID went unnoticed.)
    if (data?.error) {
      console.error(
        "Chatbot backend returned an error:",
        data.error.message || data.error,
      );
      return FALLBACK;
    }

    const reply = data?.choices?.[0]?.message?.content;

    if (!reply) {
      console.error("Chatbot: unexpected response shape", data);
      return FALLBACK;
    }

    return reply;
  } catch (error) {
    console.error("Chatbot error:", error);
    return FALLBACK;
  }
};
