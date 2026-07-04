import { createContext, useState } from "react";
import { generateContent } from "../config/GeminiChat";

const Context = createContext();

const ContextProvider = ({ children }) => {
  const [response, setResponse] = useState("");

  const onSent = async (prompt) => {
    const text = await generateContent(prompt);
    setResponse(text);
  };

  return (
    <Context.Provider value={{ onSent, response }}>
      {children}
    </Context.Provider>
  );
};

export { Context };
export default ContextProvider;
