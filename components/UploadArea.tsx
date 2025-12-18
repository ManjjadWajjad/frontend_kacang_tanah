"use client";
import { useState, useCallback, useRef } from 'react';

interface UploadAreaProps {
    onImageSelected: (file: File) => void;
    isLoading: boolean;
    initialPreview?: string | null;
}

export default function UploadArea({ onImageSelected, isLoading, initialPreview }: UploadAreaProps) {
    const [dragActive, setDragActive] = useState(false);
    const [preview, setPreview] = useState<string | null>(initialPreview || null);
    const inputRef = useRef<HTMLInputElement>(null); // Tambahkan Ref

    const handleFile = (file: File) => {
        if (!file) return;

        // Bersihkan URL preview lama jika ada untuk hemat memori
        if (preview) URL.revokeObjectURL(preview);

        const objectUrl = URL.createObjectURL(file);
        setPreview(objectUrl);
        onImageSelected(file);

        // Reset value input agar bisa upload file yang sama lagi jika perlu
        if (inputRef.current) inputRef.current.value = "";
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    }, [preview]);

    // ... (fungsi handleDrag tetap sama)
    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
        else setDragActive(false);
    };

    return (
        <div className="w-full max-w-xl mx-auto mb-8">
            <div
                className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl transition-all duration-300 cursor-pointer
                ${dragActive ? "border-green-500 bg-green-50" : "border-slate-300 bg-white hover:bg-slate-50"}
                ${isLoading ? "opacity-50 pointer-events-none" : ""}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    ref={inputRef}
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={handleChange}
                    accept="image/*"
                />

                {preview ? (
                    <div className="relative w-full h-full p-2">
                        <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-lg" />
                        <div
                            className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity rounded-lg z-20"
                            onClick={() => inputRef.current?.click()}
                        >
                            <p className="text-white font-medium">Klik untuk Ganti Gambar</p>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center px-4">
                        <svg className="w-12 h-12 mb-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        <p className="text-sm text-slate-500">Klik atau Taruh Gambar di Sini</p>
                    </div>
                )}
            </div>
        </div>
    );
}