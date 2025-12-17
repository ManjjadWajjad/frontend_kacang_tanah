"use client";

import { useState } from "react";
import UploadArea from "../components/UploadArea";
import PredictionResult from "../components/PredictionResult";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = async (file: File) => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to process image");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Peanut Leaf Health AI
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Upload a photo of a peanut leaf to instantly analyze its health condition using our hybrid EfficientNet-Vision Transformer model.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 p-8 md:p-12 transition-all hover:shadow-2xl">
          <UploadArea onImageSelected={handleImageSelected} isLoading={isLoading} />

          {isLoading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-slate-200 border-t-green-500"></div>
              <p className="mt-2 text-slate-500 font-medium">Analyzing leaf features...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg mt-6 text-center border border-red-100">
              {error}
            </div>
          )}

          <PredictionResult result={result} />
        </div>

        <footer className="mt-16 text-center text-slate-400 text-sm">
          <p>Demo Project • Next.js + FastAPI • 2024</p>
        </footer>
      </div>
    </main>
  );
}
