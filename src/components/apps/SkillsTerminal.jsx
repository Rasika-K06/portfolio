import React, { useState, useRef } from 'react';

const SkillsTerminal = () => {
    const [history, setHistory] = useState([
        "Microsoft Windows 95 [Version 4.00.950]",
        "(C) Copyright 1985-1995 Microsoft Corp.",
        "",
        "C:\\Users\\Rasika> skills /show"
    ]);
    const [input, setInput] = useState("");
    const inputRef = useRef(null);

    const skills = [
        "DATA & AI ENGINEERING  : Python, Pandas, SQL, R, Data Warehousing, ETL, Data Cleansing",
        "MLOPS & SCALABILITY    : Docker, Celery, Redis, FastAPI, Microservices, AWS, Tenacity",
        "MACHINE LEARNING       : Scikit-learn, LightGBM, XGBoost, Optuna, spaCy, NumPy",
        "TOOLS & DEVOPS         : Git, GitHub Actions, Docker Compose, Postman, Linux, TypeScript"
    ];

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const cmd = input.trim().toLowerCase();
            let response = [];
            if (cmd === 'help') response = ["Available commands: show, clear, help"];
            else if (cmd === 'show' || cmd === 'skills /show') response = skills;
            else if (cmd === 'clear') { setHistory([]); setInput(""); return; }
            else if (cmd !== "") response = [`'${cmd}' is not recognized as an internal or external command.`];
            
            setHistory([...history, `C:\\Users\\Rasika> ${input}`, ...response, ""]);
            setInput("");
        }
    };

    return (
        <div className="bg-black text-green-500 font-mono text-xs p-2 h-full" onClick={() => inputRef.current?.focus()}>
            {history.map((line, i) => <div key={i}>{line}</div>)}
            <div className="flex">
                <span>C:\Users\Rasika&gt;</span>
                <input 
                    ref={inputRef}
                    type="text" 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    onKeyDown={handleCommand}
                    className="bg-transparent border-none outline-none text-green-500 ml-1 flex-1"
                    autoFocus
                />
            </div>
        </div>
    )
};

export default SkillsTerminal;
