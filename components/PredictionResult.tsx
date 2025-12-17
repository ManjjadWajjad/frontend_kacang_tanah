interface PredictionResultProps {
    result: {
        class: string;
        confidence: number;
    } | null;
}

export default function PredictionResult({ result }: PredictionResultProps) {
    if (!result) return null;

    // Formatting confidence
    const percentage = (result.confidence * 100).toFixed(1);

    return (
        <div className="w-full max-w-xl mx-auto mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-6 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-2 h-full bg-green-500"></div>

                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Analysis Result</h3>

                <div className="flex justify-between items-end mb-4">
                    <div>
                        <p className="text-3xl font-extrabold text-slate-800">
                            {result.class}
                        </p>
                    </div>
                    <div className="text-right">
                        <span className="text-3xl font-bold text-green-600">{percentage}%</span>
                        <span className="text-slate-400 text-sm ml-1">Confidence</span>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-100 rounded-full h-2.5 mb-2">
                    <div
                        className="bg-green-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${percentage}%` }}
                    ></div>
                </div>

                <div className="mt-4 flex gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        AI Analysis
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                        Peanut Leaf
                    </span>
                </div>
            </div>
        </div>
    );
}
