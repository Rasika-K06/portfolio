import React from 'react';

const CertificationsGUI = () => (
    <div className="flex items-center justify-center h-full bg-white p-4">
        <div className="border-4 border-double border-yellow-600 p-4 md:p-8 text-center bg-[#fff8e1] shadow-xl">
            <div className="text-4xl mb-4">📜</div>
            <h1 className="font-serif text-2xl font-bold text-gray-800 mb-2">CERTIFICATE OF ACHIEVEMENT</h1>
            <p className="text-sm text-gray-600">This certifies that</p>
            <h2 className="text-xl font-bold text-blue-900 my-2">Rasika Kharche</h2>
            <p className="text-sm text-gray-600">has successfully completed</p>
            <h3 className="text-lg font-bold mt-2">Oracle Cloud Infrastructure 2025</h3>
            <p className="font-bold">Certified Data Science Professional</p>
            <div className="mt-6 text-xs text-gray-500">Issued: 2025</div>
        </div>
    </div>
)

export default CertificationsGUI;
