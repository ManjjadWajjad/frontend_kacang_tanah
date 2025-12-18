"use client";
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import UploadArea from '@/components/UploadArea';
import PredictionResult from '@/components/PredictionResult';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnalysis } from '@/context/AnalysisContext';
import Link from 'next/link';

export default function CobaSekarangPage() {
    const { lastImage, lastResult, setAnalysis } = useAnalysis();
    const [result, setResult] = useState<{ class: string; confidence: number } | null>(lastResult);
    const [isLoading, setIsLoading] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());

    // Update clock every second
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const handleImageSelected = async (file: File) => {
        setIsLoading(true);
        // setResult(null);

        const formData = new FormData();
        formData.append('file', file);

        // Preview local
        const objectUrl = URL.createObjectURL(file);

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://dadangopeng-model-deteksikacangtanah.hf.space';
            const response = await fetch(`${apiUrl}/predict`, {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();
            if (data.class && data.confidence !== undefined) {
                const newResult = {
                    class: data.class,
                    confidence: data.confidence
                };
                setResult(newResult);
                setAnalysis(objectUrl, newResult);
            }
        } catch (error) {
            console.error("Fetch error:", error);
            alert("Gagal terhubung ke server AI. Pastikan model di Hugging Face sudah aktif.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 font-sans text-slate-800">
            <Navbar />

            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">

                {/* Title & Live Status Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl font-black text-slate-900 leading-tight">Scanner AI <span className="text-green-600">Real-time</span></h1>
                        <p className="text-slate-500 font-medium">Sistem Klasifikasi Kesehatan Daun Kacang Tanah</p>
                    </div>

                    <div className="flex items-center gap-4 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Status Server</span>
                            <span className="text-sm font-bold text-slate-700 font-mono">
                                {currentTime.toLocaleTimeString('id-ID')}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-5 gap-8">
                    {/* Upload Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-3 bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50"
                    >
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                                <span className="w-7 h-7 bg-green-100 text-green-600 rounded-lg flex items-center justify-center text-sm">1</span>
                                Unggah Foto Daun
                            </h2>
                            <span className="text-xs text-slate-400 font-medium italic">Format: JPG, PNG</span>
                        </div>

                        <UploadArea onImageSelected={handleImageSelected} isLoading={isLoading} initialPreview={lastImage} />

                        <AnimatePresence>
                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="mt-8 flex flex-col items-center justify-center p-8 bg-green-50/50 rounded-2xl border border-green-100 border-dashed"
                                >
                                    <div className="relative">
                                        <div className="w-16 h-16 border-4 border-slate-200 border-t-green-500 rounded-full animate-spin"></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                                <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-green-700 font-bold mt-6 tracking-wide animate-pulse">
                                        MENGANALISIS GEJALA...
                                    </p>
                                    <p className="text-xs text-green-600/70 mt-1 uppercase font-bold">Hybrid EfficientNet-ViT Inference</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Results Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2 flex flex-col gap-6"
                    >
                        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex-1">
                            <div className="mb-6">
                                <h2 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                                    <span className="w-7 h-7 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm">2</span>
                                    Hasil Diagnosa
                                </h2>
                            </div>

                            <AnimatePresence mode="wait">
                                {result ? (
                                    <motion.div
                                        key="result"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                    >
                                        <PredictionResult result={result} />

                                        <div className="mt-8 p-4 bg-amber-50 rounded-2xl border border-amber-100 flex flex-col gap-4">
                                            <p className="text-[13px] text-amber-700 leading-relaxed italic text-center">
                                                "Hasil di atas adalah ringkasan cepat. Untuk melihat analisis agronomi dan rekomendasi penanganan yang lebih mendalam, buka Dashboard."
                                            </p>
                                            <Link
                                                href={`/dashboard?class=${encodeURIComponent(result.class)}&conf=${result.confidence}`}
                                                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-center shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 active:scale-95"
                                            >
                                                Buka Detail Dashboard
                                            </Link>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="placeholder"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="h-[300px] flex flex-col items-center justify-center text-slate-300 border-2 border-dashed border-slate-100 rounded-2xl grayscale"
                                    >
                                        <img src="/ai-leaf-icon.png" alt="" className="w-16 h-16 opacity-10 mb-4" />
                                        <p className="font-bold text-sm uppercase tracking-widest opacity-50">Menunggu Input</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>

                <div className="mt-12 text-center">
                    <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-green-600 font-semibold transition-all group">
                        <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Kembali ke Beranda
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
