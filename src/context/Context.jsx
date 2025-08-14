import { createContext, useState } from "react";
import main from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
    const [input, setInput] = useState("");
    const [recentPrompt, setrecentPrompt] = useState("");
    const [prevPrompt, setprevPrompt] = useState([]);
    const [showResult, setshowResult] = useState(false);
    const [loading, setloading] = useState(false);
    const [resultData, setresultData] = useState("");
    const [displayedResult, setDisplayedResult] = useState(""); // for typing effect


    const typeWriter = (text, speed = 30) => {
        setDisplayedResult(""); 
        let index = 0;
        const interval = setInterval(() => {
            setDisplayedResult(prev => prev + text[index]);
            index++;
            if (index >= text.length) clearInterval(interval);
        }, speed);
    };

    const onSent = async () => {
        if (!input.trim()) return; 

        try {
            setloading(true);
            setrecentPrompt(input);
            setprevPrompt(prev => [...prev, input]);

            const result = await main(input);
            console.log("Gemini response:", result); 
            
            setshowResult(true);
            
            typeWriter(result);
            setresultData(result);

        } catch (err) {
            console.error("Error in onSent:", err);
        } finally {
            setloading(false);
            setInput(""); 
        }
    };

    const contextValue = {
        prevPrompt,
        onSent,
        setrecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
        displayedResult,

        
    };

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    );
};

export default ContextProvider;
