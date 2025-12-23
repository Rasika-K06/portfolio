import React from 'react';
import { Save, Play, Database, Settings, Cpu } from 'lucide-react';

const AutoMLStudio = () => (
    <div className="flex flex-col h-full bg-gray-100">
        <div className="h-8 bg-gray-200 border-b border-gray-400 flex items-center px-2 gap-2 text-sm">
            <Save size={16} className="text-gray-600" />
            <div className="h-4 w-px bg-gray-400" />
            <Play size={16} className="text-green-600" />
            <span className="ml-auto text-xs text-gray-500">Stack: Pandas, TypeScript, Redis, Optuna, LightGBM</span>
        </div>
        <div className="flex-1 p-4 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] flex flex-col md:flex-row items-center justify-center relative overflow-auto">
            {/* Visual Nodes Flow */}
            <div className="flex flex-col md:flex-row items-center">
                <div className="w-32 bg-white border border-black shadow-md p-2 text-xs text-center rounded z-10">
                    <Database className="mx-auto mb-1 text-blue-600" size={20}/>
                    Fraud_Data_v2
                </div>
                
                {/* Connector */}
                <div className="w-0.5 h-8 md:w-12 md:h-0.5 bg-black"></div>
                
                <div className="w-32 bg-white border border-black shadow-md p-2 text-xs text-center rounded z-10">
                    <Settings className="mx-auto mb-1 text-orange-600" size={20}/>
                    Feature Eng.
                </div>
                
                {/* Connector */}
                <div className="w-0.5 h-8 md:w-12 md:h-0.5 bg-black"></div>
                
                <div className="w-32 bg-white border border-black shadow-md p-2 text-xs text-center rounded z-10">
                    <Cpu className="mx-auto mb-1 text-purple-600" size={20}/>
                    XGBoost Model
                </div>
            </div>
            
            <div className="absolute bottom-4 right-4 bg-yellow-100 border border-yellow-400 p-2 text-xs">
                AUC: 0.94 <br/> Latency: 24ms
            </div>
            <div className="absolute bottom-4 left-4 w-40 h-24 bg-white border border-black p-1 hidden md:block">
                <div className="w-full h-full bg-gray-100 flex items-end justify-between px-2 pb-2">
                    <div className="w-2 bg-blue-500 h-[40%]"></div>
                    <div className="w-2 bg-blue-500 h-[60%]"></div>
                    <div className="w-2 bg-blue-500 h-[80%]"></div>
                    <div className="w-2 bg-green-500 h-[95%]"></div>
                </div>
            </div>
        </div>
    </div>
)

export default AutoMLStudio;
