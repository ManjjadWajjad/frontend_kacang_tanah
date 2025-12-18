export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-8 items-center text-center md:text-left mb-8">
                    <div>
                        <h3 className="text-white text-xl font-bold mb-2">PeanutLeaf AI</h3>
                        <p className="text-slate-500 max-w-sm">Membangun masa depan pertanian berkelanjutan dengan teknologi pintar deteksi dini penyakit tanaman.</p>
                    </div>
                    <div className="flex justify-center md:justify-end gap-6 text-sm">
                        <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                        <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
                    </div>
                </div>
                <div className="pt-8 border-t border-slate-800 text-center text-sm">
                    <p className="text-slate-500">Peanut Leaf AI Research &copy; {new Date().getFullYear()}. Made with &hearts; for Indonesian Farmers.</p>
                </div>
            </div>
        </footer>
    );
}
