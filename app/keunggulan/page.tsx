"use client";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function KeunggulanPage() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring" as const, stiffness: 100 }
        }
    };

    const features = [
        {
            title: "Model Hybrid",
            desc: "Menggabungkan EfficientNet untuk detail lokal dan Vision Transformer untuk konteks global daun.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
            ),
            color: "bg-blue-100 text-blue-600",
            border: "border-blue-50"
        },
        {
            title: "Akurasi Terverifikasi",
            desc: "Mencapai tingkat presisi hingga 98.2% pada dataset pengujian eksternal lapangan.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: "bg-green-100 text-green-600",
            border: "border-green-50"
        },
        {
            title: "Klasifikasi Multi-class",
            desc: "Mampu mendeteksi ELS, LLS, Karat Daun, hingga defisiensi nutrisi secara akurat.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
            ),
            color: "bg-orange-100 text-orange-600",
            border: "border-orange-50"
        },
        {
            title: "Visualisasi Perhatian",
            desc: "Sistem memberikan highlight pada area daun yang menjadi indikator kuat penyakit.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
            ),
            color: "bg-teal-100 text-teal-600",
            border: "border-teal-50"
        },
        {
            title: "Integritas Data",
            desc: "Privasi data foto lahan Anda terjamin dengan sistem enkripsi saat pengiriman ke server.",
            icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
            ),
            color: "bg-pink-100 text-pink-600",
            border: "border-pink-50"
        }
    ];

    return (
        <main className="min-h-screen bg-white font-sans text-slate-800">
            <Navbar />

            {/* Header Section */}
            <section className="pt-40 pb-20 px-4 bg-gradient-to-b from-green-50/50 to-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-green-100/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 z-0"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-black uppercase tracking-widest mb-6">
                            Kenapa PeanutLeaf AI?
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-[1.1]">
                            Teknologi Pertanian <br />
                            <span className="text-green-600">Terdepan & Terpercaya</span>
                        </h1>
                        <p className="text-lg text-slate-500 font-medium leading-relaxed">
                            Kami menggabungkan riset mendalam di bidang fitopatologi dengan paradigma terbaru dalam computer vision untuk memberikan solusi yang tepat bagi tantangan petani modern.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            className={`bg-white p-10 rounded-[2.5rem] border ${f.border} shadow-sm hover:shadow-2xl hover:shadow-green-900/5 transition-all duration-500 group relative`}
                        >
                            <div className={`w-16 h-16 ${f.color} rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                                {f.icon}
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{f.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed text-sm">
                                {f.desc}
                            </p>

                            {/* Decorative element */}
                            <div className="absolute bottom-10 right-10 opacity-0 group-hover:opacity-10 transition-opacity">
                                <img src="/ai-leaf-icon.png" alt="" className="w-12 h-12 grayscale" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Comparison or Quote Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-32 p-12 md:p-20 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden"
                >
                    <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-black mb-6 leading-tight">Misi Kami: Kedaulatan Pangan Melalui AI</h2>
                            <p className="text-slate-400 font-medium leading-relaxed mb-10">
                                "Dengan deteksi dini, kita dapat mengurangi penggunaan pestisida hingga 60% dan menyelamatkan potensi hasil panen yang hilang akibat penyakit daun yang terlambat teridentifikasi."
                            </p>
                            <div className="flex gap-4">
                                <Link href="/coba-sekarang" className="px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-black rounded-2xl transition-all shadow-xl shadow-green-500/20">
                                    Coba Sekarang
                                </Link>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                                <div className="flex justify-between items-center mb-6 pb-6 border-b border-white/10">
                                    <span className="font-bold text-slate-400 uppercase tracking-widest text-xs">Dataset Size</span>
                                    <span className="font-mono text-2xl font-bold">12.4K+</span>
                                </div>
                                <div className="flex justify-between items-center mb-6 pb-6 border-b border-white/10">
                                    <span className="font-bold text-slate-400 uppercase tracking-widest text-xs">Processing Time</span>
                                    <span className="font-mono text-2xl font-bold">~0.8s</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-slate-400 uppercase tracking-widest text-xs">F1-Score</span>
                                    <span className="font-mono text-2xl font-bold text-green-400">0.975</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Background pattern */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
                    </div>
                </motion.div>
            </section>

            <Footer />
        </main>
    );
}
