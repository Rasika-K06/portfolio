import React, { useState, useEffect } from 'react';

const LogAnalyzerGUI = () => {
    const [logs, setLogs] = useState([]);
    
    useEffect(() => {
        const interval = setInterval(() => {
            const types = ["INFO", "INFO", "WARN", "INFO", "ERROR"];
            const msgs = [
                "Connection established 192.168.1.1",
                "Data packet received size=4096",
                "Latency spike detected 150ms",
                "User authentication successful",
                "ANOMALY DETECTED: Invalid payload structure"
            ];
            const type = types[Math.floor(Math.random() * types.length)];
            const msg = msgs[Math.floor(Math.random() * msgs.length)];
            const newLog = { time: new Date().toLocaleTimeString(), type, msg };
            
            setLogs(prev => [newLog, ...prev].slice(0, 15));
        }, 800);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col h-full bg-black font-mono text-xs p-2">
            <div className="text-green-500 mb-2 border-b border-green-900 pb-1">
                AI LOG ANOMALY DETECTOR v1.0 [LIVE STREAM]
                <br/>Stack: Python, Pandas, REST API, JSONL, Claude API
            </div>
            <div className="flex-1 overflow-hidden relative">
                {logs.map((log, i) => (
                    <div key={i} className={`mb-1 ${log.type === "ERROR" ? "text-red-500 font-bold bg-red-900/30" : log.type === "WARN" ? "text-yellow-500" : "text-green-400"}`}>
                        [{log.time}] [{log.type}] {log.msg}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default LogAnalyzerGUI;
