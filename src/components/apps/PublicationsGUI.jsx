import React from 'react';
import { Download } from 'lucide-react';

const PublicationsGUI = () => (
    <div className="flex flex-col h-full bg-gray-50 p-4">
        <div className="border border-gray-300 bg-white p-4 md:p-6 shadow-sm flex-1 overflow-y-auto">
            <h1 className="text-lg font-bold font-serif mb-2">R for Time Series Data Analysis: A Systematic Review</h1>
            <div className="text-xs text-gray-600 mb-4 italic">
                Published in 2025 International Conference on Knowledge Engineering and Communication Systems (ICKECS), IEEE.
                <br/>DOI: 10.1109/ICKECS65700.2025.11035717
            </div>
            <div className="bg-gray-100 p-4 border-l-4 border-blue-800 mb-4">
                <h3 className="font-bold text-sm mb-1">ABSTRACT</h3>
                <p className="text-xs leading-relaxed text-justify">
                    This paper presents a systematic review of methodologies for time series data analysis using the R programming language. It evaluates various statistical and machine learning approaches...
                </p>
            </div>
            <button className="text-blue-600 hover:underline text-xs flex items-center gap-1">
                <Download size={12} /> Download Full Paper (PDF)
            </button>
        </div>
    </div>
)

export default PublicationsGUI;
