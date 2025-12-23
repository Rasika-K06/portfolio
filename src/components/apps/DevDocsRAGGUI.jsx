import React, { useState } from 'react';
import { Search, Database, Cpu, FileText, Play, ExternalLink, Github, Zap } from 'lucide-react';

const DevDocsRAGGUI = () => {
    const [query, setQuery] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [response, setResponse] = useState("");
    const [sources, setSources] = useState([]);

    const demoSearch = () => {
        if (!query.trim()) return;
        setIsSearching(true);
        setResponse("");
        setSources([]);

        // Simulate streaming response
        const demoResponse = "Based on the documentation, FastAPI provides automatic OpenAPI schema generation. It uses Python type hints to validate request data and generate documentation. The framework supports async/await for high-performance endpoints.";
        const demoSources = [
            { title: "FastAPI - Getting Started", score: 0.92 },
            { title: "Async Endpoints Guide", score: 0.87 },
            { title: "Type Hints in Python", score: 0.81 }
        ];

        let i = 0;
        const interval = setInterval(() => {
            if (i < demoResponse.length) {
                setResponse(prev => prev + demoResponse[i]);
                i++;
            } else {
                clearInterval(interval);
                setIsSearching(false);
                setSources(demoSources);
            }
        }, 20);
    };

    return (
        <div className="flex flex-col h-full bg-gradient-to-br from-gray-900 to-gray-800 text-white font-sans text-sm overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 border-b-2 border-black p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Database size={20} />
                    <span className="font-bold text-lg font-['VT323'] tracking-wider">DevDocs RAG System</span>
                </div>
                <a href="https://github.com/Rasika-K06/devdocs-rag" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded hover:bg-white/30 transition-all">
                    <Github size={14} /> View Source
                </a>
            </div>

            <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto">
                {/* Project Description */}
                <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                    <p className="text-gray-300 text-xs leading-relaxed">
                        A low-latency <span className="text-purple-300 font-bold">Retrieval-Augmented Generation (RAG)</span> system
                        for searching and querying developer documentation using hybrid retrieval and streaming LLM responses.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {[
                        { icon: <Search size={14} />, label: "Hybrid Search", desc: "FAISS + BM25" },
                        { icon: <Cpu size={14} />, label: "384-dim Embeddings", desc: "MiniLM-L6-v2" },
                        { icon: <Zap size={14} />, label: "Streaming API", desc: "Real-time tokens" },
                        { icon: <FileText size={14} />, label: "Multi-Format", desc: "MD + PDF" },
                        { icon: <Database size={14} />, label: "26+ Tests", desc: "Full coverage" },
                        { icon: <ExternalLink size={14} />, label: "FastAPI", desc: "Async backend" }
                    ].map((f, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 rounded p-2 text-xs">
                            <div className="flex items-center gap-1 text-purple-300 font-bold mb-1">{f.icon} {f.label}</div>
                            <div className="text-gray-400">{f.desc}</div>
                        </div>
                    ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                    {["Python", "FAISS", "SentenceTransformers", "FastAPI", "Ollama", "BM25"].map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-gradient-to-r from-purple-500/30 to-indigo-500/30 border border-purple-400/30 rounded-full text-xs font-mono">
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Interactive Demo */}
                <div className="bg-black/50 rounded-lg border border-white/20 p-3">
                    <div className="text-xs text-gray-400 mb-2 font-bold">🔍 TRY IT: Search Demo</div>
                    <div className="flex gap-2 mb-3">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && demoSearch()}
                            placeholder="Ask about technical docs..."
                            className="flex-1 bg-gray-800 border border-gray-600 rounded px-3 py-2 text-xs focus:outline-none focus:border-purple-500"
                        />
                        <button
                            onClick={demoSearch}
                            disabled={isSearching}
                            className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded font-bold text-xs flex items-center gap-1 disabled:opacity-50 transition-all"
                        >
                            <Play size={12} /> Search
                        </button>
                    </div>

                    {/* Response Area */}
                    {(response || isSearching) && (
                        <div className="bg-gray-900 rounded p-3 text-xs font-mono">
                            <div className="text-green-400 mb-2">{">"} Response:</div>
                            <div className="text-gray-300 leading-relaxed">
                                {response}
                                {isSearching && <span className="animate-pulse">▌</span>}
                            </div>

                            {sources.length > 0 && (
                                <div className="mt-3 pt-3 border-t border-gray-700">
                                    <div className="text-yellow-400 mb-2">📚 Sources:</div>
                                    {sources.map((s, i) => (
                                        <div key={i} className="flex justify-between text-gray-400 py-1">
                                            <span>{s.title}</span>
                                            <span className="text-purple-400">{(s.score * 100).toFixed(0)}%</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Architecture */}
                <div className="bg-white/5 rounded-lg border border-white/10 p-3">
                    <div className="text-xs font-bold text-purple-300 mb-2">⚙️ How It Works</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-400">
                        <div>
                            <span className="text-white font-bold">Indexing:</span> Load docs → Chunk by headers → Generate embeddings → Store in FAISS
                        </div>
                        <div>
                            <span className="text-white font-bold">Query:</span> Hybrid retrieval → Score fusion (α=0.6) → LLM context → Stream response
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DevDocsRAGGUI;
