import React from 'react';
import { Award } from 'lucide-react';

const AchievementsGUI = () => (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-yellow-100 to-yellow-50 p-4 text-center">
        <Award size={64} className="text-yellow-600 mb-4 drop-shadow-md" />
        <h1 className="text-2xl font-bold text-gray-800">3rd Prize Winner</h1>
        <h2 className="text-xl text-yellow-800 font-bold mt-1">Hackotsav 2025</h2>
        <div className="w-16 h-1 bg-yellow-600 my-4"></div>
        <p className="text-sm text-gray-700 max-w-sm">
            Architected a self-learning AI assistant that delivers context-aware code fixes and root-cause explanations (RCA).
        </p>
    </div>
)

export default AchievementsGUI;
