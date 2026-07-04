import { useState } from "react";
import { generateContent } from "../config/gemini";

function GeminiChat() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const handleGenerate = async () => {
    const text = await generateContent(prompt);
    setResponse(text);
  };

  return (
    <div>
      <h2>Gemini API with React + Vite</h2>
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your prompt here"
      />
      <button onClick={handleGenerate}>Generate</button>
      <div>
        <h3>Response:</h3>
        <p>{response}</p>
      </div>
    </div>
  );
}

export default GeminiChat;
