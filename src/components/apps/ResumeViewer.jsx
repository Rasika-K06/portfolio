import React from 'react';
import { Download, Phone, Mail, Linkedin, Github } from 'lucide-react';

const ResumeViewer = () => (
    <div className="flex flex-col h-full bg-white font-serif overflow-y-auto relative">
        <div className="p-4 md:p-8 pb-20">
            {/* Header */}
            <div className="text-center border-b-2 border-black pb-4 mb-6">
                <h1 className="text-3xl font-bold tracking-wide">RASIKA KHARCHE</h1>
                <div className="flex flex-wrap justify-center gap-3 mt-3 text-xs text-gray-700">
                    <span className="flex items-center gap-1"><Phone size={12} /> +91 8010122927</span>
                    <span className="flex items-center gap-1"><Mail size={12} /> rasika.kharche6@gmail.com</span>
                    <span className="flex items-center gap-1"><Linkedin size={12} /> linkedin.com/in/rasikakharche</span>
                    <span className="flex items-center gap-1"><Github size={12} /> Rasika-K06</span>
                </div>
            </div>

            <div className="space-y-5 text-sm max-w-4xl mx-auto">
                {/* SUMMARY */}
                <section>
                    <h2 className="font-bold text-lg border-b-2 border-gray-800 mb-2 pb-1">SUMMARY</h2>
                    <p className="leading-relaxed text-gray-800">
                        I enjoy working close to data - building pipelines that take messy, unstructured inputs and turn them into reliable, usable systems. Most of my work revolves around Python-based ingestion, ETL workflows, and scalable data processing, with a strong interest in infrastructure intelligence and real-world data platforms.
                    </p>
                </section>

                {/* EDUCATION */}
                <section>
                    <h2 className="font-bold text-lg border-b-2 border-gray-800 mb-2 pb-1">EDUCATION</h2>
                    <div className="flex flex-wrap justify-between items-center">
                        <span className="font-bold">B.Tech – CSE (IoT) | G.H. Raisoni College of Engineering</span>
                        <span className="text-gray-600">CGPA: 8.81 | Expected Jul 2026</span>
                    </div>
                </section>

                {/* SKILLS */}
                <section>
                    <h2 className="font-bold text-lg border-b-2 border-gray-800 mb-2 pb-1">SKILLS</h2>
                    <div className="space-y-2 text-xs">
                        <div>
                            <span className="font-bold">Programming & Data:</span> Python, SQL, Data Structures & Algorithms, OOP
                        </div>
                        <div>
                            <span className="font-bold">Data Engineering:</span> Data Ingestion, ETL Pipelines, Data Cleaning, Normalization & Validation, Unstructured to Structured Processing, Feature Engineering, Async & Batch Processing
                        </div>
                        <div>
                            <span className="font-bold">Libraries & Frameworks:</span> Pandas, NumPy, Scikit-learn, FAISS, spaCy, XGBoost, LightGBM, SHAP
                        </div>
                        <div>
                            <span className="font-bold">APIs, DevOps & Cloud:</span> FastAPI (REST), Docker, Docker Compose, Celery, Redis, Git, GitHub Actions, Linux, Postman, cURL, AWS (S3, Lambda, SageMaker), Edge-to-Cloud Pipelines
                        </div>
                    </div>
                </section>

                {/* PROJECTS */}
                <section>
                    <h2 className="font-bold text-lg border-b-2 border-gray-800 mb-2 pb-1">PROJECTS</h2>

                    {/* SETU */}
                    <div className="mb-4">
                        <div className="flex flex-wrap justify-between items-start mb-1">
                            <p className="font-bold">SETU - Structural Edge TGN Unit</p>
                            <p className="text-xs text-gray-600">Jul 2025 – Oct 2025</p>
                        </div>
                        <p className="text-xs text-gray-600 italic mb-1">Real-time edge-to-cloud data pipeline for infrastructure monitoring.</p>
                        <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed">
                            <li>Designed a real-time edge-to-cloud data pipeline for infrastructure monitoring with on-device data preprocessing and feature extraction to reduce latency and bandwidth usage.</li>
                            <li>Built long-term data modeling and anomaly detection pipelines using Temporal Graph Networks, with cloud-based workflows for training and evaluation.</li>
                        </ul>
                        <p className="text-xs text-gray-500 mt-1 italic">Python, Machine Learning, Edge AI, AWS, IoT, Temporal Graph Networks</p>
                    </div>

                    {/* Fraud AutoML Platform */}
                    <div className="mb-4">
                        <div className="flex flex-wrap justify-between items-start mb-1">
                            <p className="font-bold">Fraud AutoML Platform</p>
                            <p className="text-xs text-gray-600">Mar 2025 – Apr 2025</p>
                        </div>
                        <p className="text-xs text-gray-600 italic mb-1">Automated and scalable data-to-model pipelines for tabular datasets.</p>
                        <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed">
                            <li>Designed automated data ingestion, preprocessing, training, and evaluation pipelines for tabular datasets with asynchronous execution using task queues.</li>
                            <li>Containerized pipelines to ensure reproducibility, scalable processing, and consistent deployment.</li>
                        </ul>
                        <p className="text-xs text-gray-500 mt-1 italic">Python, Pandas, Scikit-learn, LightGBM, Docker, Celery, Redis</p>
                    </div>

                    {/* Greenwashing Detector */}
                    <div className="mb-4">
                        <div className="flex flex-wrap justify-between items-start mb-1">
                            <p className="font-bold">Greenwashing Detector</p>
                            <p className="text-xs text-gray-600">Dec 2024 – Feb 2025</p>
                        </div>
                        <p className="text-xs text-gray-600 italic mb-1">Data preprocessing and feature engineering pipeline for corporate documents.</p>
                        <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed">
                            <li>Built a data preprocessing and feature engineering pipeline for financial and sustainability reports, including text extraction, cleaning, tokenization, and structured feature generation.</li>
                            <li>Ensured data consistency, quality validation, and interpretability for downstream analytics.</li>
                        </ul>
                        <p className="text-xs text-gray-500 mt-1 italic">Python, Pandas, NLP, spaCy, XGBoost, SHAP</p>
                    </div>

                    {/* DevDocs RAG */}
                    <div className="mb-4">
                        <div className="flex flex-wrap justify-between items-start mb-1">
                            <p className="font-bold">DevDocs RAG</p>
                            <p className="text-xs text-gray-600">Jun 2024 – Jul 2024</p>
                        </div>
                        <p className="text-xs text-gray-600 italic mb-1">End-to-end data ingestion and retrieval pipeline for unstructured documents.</p>
                        <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed">
                            <li>Designed an end-to-end data ingestion and preprocessing pipeline for large technical document collections, including parsing, chunking, metadata enrichment, and normalization.</li>
                            <li>Built hybrid retrieval pipelines using vector similarity search (FAISS) and keyword-based indexing, and exposed processed data via FastAPI-based REST APIs.</li>
                        </ul>
                        <p className="text-xs text-gray-500 mt-1 italic">Python, Pandas, FAISS, FastAPI, Hugging Face, NLP</p>
                    </div>
                </section>

                {/* PUBLICATIONS & CERTIFICATIONS */}
                <section>
                    <h2 className="font-bold text-lg border-b-2 border-gray-800 mb-2 pb-1">PUBLICATIONS & CERTIFICATIONS</h2>

                    <div className="mb-3">
                        <p className="font-bold text-sm">R for Time Series Data Analysis: A Systematic Review</p>
                        <p className="text-xs text-gray-600 mb-1">Authored a peer-reviewed IEEE paper on systematic data analysis methodologies</p>
                        <p className="text-xs text-gray-500 italic">
                            Kharche, R., Dakhore, A., Jain, A., Kalbande, K., Bodhe, K., & Yerunkar, P. (2025). R for Time Series Data Analysis: A Systematic Review. 2025 International Conference on Knowledge Engineering and Communication Systems (ICKECS), IEEE. (DOI: 10.1109/ICKECS65700.2025.11035717.)
                        </p>
                    </div>

                    <div>
                        <p className="font-bold text-sm">Data Science Professional</p>
                        <p className="text-xs text-gray-600">Oracle Cloud Infrastructure 2025 Certified Data Science Professional</p>
                    </div>
                </section>
            </div>
        </div>

        <button className="sticky bottom-4 right-4 ml-auto mr-4 bg-blue-600 text-white px-4 py-2 rounded shadow-lg hover:bg-blue-700 flex items-center gap-2 font-sans text-xs transition-colors">
            <Download size={14} /> Export PDF
        </button>
    </div>
)

export default ResumeViewer;
