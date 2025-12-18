"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {

  return (
    <main className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden min-h-[90vh] flex items-center">
        {/* Decorator */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-green-50/50 to-transparent pointer-events-none z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Hero Text */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-green-100 text-green-700 text-xs font-black uppercase tracking-widest mb-6">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  Era Baru Pertanian
                </span>
              </motion.div>

              <motion.h1
                className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.05] mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Deteksi Penyakit <br />
                <span className="text-green-600">Daun Kacang Tanah</span>
              </motion.h1>

              <motion.p
                className="text-xl text-slate-500 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Gunakan Artificial Intelligence untuk mendeteksi penyakit daun kacang tanah secara instan demi ketahanan pangan nasional.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Link
                  href="/coba-sekarang"
                  className="group px-10 py-5 bg-green-600 hover:bg-green-700 text-white font-black rounded-[2rem] shadow-2xl shadow-green-600/30 transition-all transform hover:-translate-y-1 block text-center"
                >
                  Scanner Sekarang
                </Link>
                <Link
                  href="/keunggulan"
                  className="px-10 py-5 bg-white border-2 border-slate-100 hover:border-green-200 hover:bg-green-50/30 text-slate-700 font-black rounded-[2rem] transition-all text-center block"
                >
                  Pelajari Lebih Lanjut
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-12 flex items-center justify-center lg:justify-start gap-8 grayscale opacity-50"
              >
                <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Didukung Oleh:</p>
                <div className="flex gap-6 font-black text-slate-600 tracking-tighter italic">
                  <span>HybridEfficientNet</span>
                  <span>VisionTransformer</span>
                </div>
              </motion.div>
            </div>

            {/* Hero Image / Card Preview */}
            <motion.div
              className="relative order-1 lg:order-2"
              initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Background blobs */}
              <div className="absolute -top-10 -right-10 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-[80px] opacity-30"></div>

              <div className="relative bg-white rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] p-5 border border-slate-50 transform hover:scale-[1.02] transition-transform duration-700 max-w-sm mx-auto">
                <div className="rounded-[2.5rem] bg-[#f8fafc] aspect-square flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute top-6 right-6 bg-white/95 backdrop-blur px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 z-20 border border-slate-100/50">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                    <span className="text-xs font-black text-slate-800 tracking-wider uppercase">Healthy Leaf</span>
                  </div>

                  {/* Area Gambar Daun */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative z-0 w-full h-full transition-transform duration-700"
                  >
                    <img
                      src="/daun-kacang-new.jpg"
                      alt="Sampel Daun Kacang Tanah"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Analysis HUD Overlay Mockup */}
                  <div className="absolute inset-x-6 bottom-6 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl z-20 flex items-center justify-between px-4">
                    <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "98%" }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="h-full bg-green-400"
                      />
                    </div>
                    <span className="text-[10px] font-black text-white ml-3">98.2%</span>
                  </div>
                </div>

                <div className="mt-8 px-4 mb-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-black text-slate-900 text-xl tracking-tight">Analisis Visual</h3>
                    <p className="text-slate-500 text-sm mt-1 font-medium italic">Presisi & Diagnosa Cepat</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-green-600 flex items-center justify-center text-white shadow-lg shadow-green-600/30">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}