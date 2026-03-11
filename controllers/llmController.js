const OpenAI = require("openai").default;



const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const summarizeText = async (req, res) => {
  try {

    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    if (text.length < 50) {
      return res.status(400).json({ error: "Text too short" });
    }

    if (text.length > 10000) {
      return res.status(413).json({ error: "Text too large" });
    }

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Summarize the following text in 3-6 bullet points."
        },
        {
          role: "user",
          content: text
        }
      ]
    });

    const summary = response.choices[0].message.content;

    res.json({
      summary,
      model: "gpt-4o-mini"
    });

  } catch (error) {

    console.error(error);

    res.status(502).json({
      error: "LLM service failed"
    });

  }
};

module.exports = { summarizeText };