interface PredictionResultProps {
    result: { class: string; confidence: number } | null;
}

export default function PredictionResult({ result }: PredictionResultProps) {
    if (!result) return null;

    const conf = result.confidence || 0;
    const percentage = (conf * 100).toFixed(1);

    return (
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-2 bg-green-500"></div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Hasil Analisis</h4>

            <div className="flex justify-between items-end mb-4">
                <span className="text-3xl font-black text-slate-800">{result.class}</span>
                <div className="text-right">
                    <span className="text-3xl font-bold text-green-600">{percentage}%</span>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Confidence</p>
                </div>
            </div>

            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div
                    className="bg-green-500 h-full transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
}