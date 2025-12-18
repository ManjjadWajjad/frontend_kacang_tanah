"use client";
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AnalysisState {
    class: string;
    confidence: number;
}

interface AnalysisContextType {
    lastImage: string | null;
    lastResult: AnalysisState | null;
    setAnalysis: (image: string | null, result: AnalysisState | null) => void;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(undefined);

export function AnalysisProvider({ children }: { children: ReactNode }) {
    const [lastImage, setLastImage] = useState<string | null>(null);
    const [lastResult, setLastResult] = useState<AnalysisState | null>(null);

    const setAnalysis = (image: string | null, result: AnalysisState | null) => {
        setLastImage(image);
        setLastResult(result);
    };

    return (
        <AnalysisContext.Provider value={{ lastImage, lastResult, setAnalysis }}>
            {children}
        </AnalysisContext.Provider>
    );
}

export function useAnalysis() {
    const context = useContext(AnalysisContext);
    if (context === undefined) {
        throw new Error('useAnalysis must be used within an AnalysisProvider');
    }
    return context;
}
