const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const model = 'gemini-2.5-pro';
const api = 'generateContent';
const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:${api}?key=${apiKey}`;

async function main(userInput) {
  const payload = {
    contents: [
      {
        role: 'user',
        parts: [{ text: userInput }], 
      },
    ],
    generationConfig: {
      thinkingConfig: {
        thinkingBudget: -1,
      },
    },
    tools: [{ googleSearch: {} }],
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const jsonData = await response.json();

    if (jsonData.candidates && jsonData.candidates.length > 0) {
      return jsonData.candidates[0].content.parts[0].text;
    } else {
      return "No response from Gemini.";
    }

  } catch (error) {
    console.error('Error:', error);
    return "Error contacting Gemini API.";
  }
}

export default main;

