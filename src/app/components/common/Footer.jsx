const Footer = () => {
    return (
        <footer className="bg-slate-950 border-t border-slate-800 mt-auto">
            <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row items-center justify-between">

                {/* Brand */}
                <div className="text-lg font-semibold text-white">
                    Stream<span className="text-cyan-400">Fixw</span>
                </div>

                {/* Links */}
                <div className="flex gap-6 text-sm text-slate-400 mt-4 md:mt-0">
                    <a href="#" className="hover:text-cyan-400 transition duration-300">
                        Privacy
                    </a>
                    <a href="#" className="hover:text-cyan-400 transition duration-300">
                        Terms
                    </a>
                    <a href="#" className="hover:text-cyan-400 transition duration-300">
                        Support
                    </a>
                    <a href="#" className="hover:text-cyan-400 transition duration-300">
                        Contact
                    </a>
                </div>

                {/* Copyright */}
                <div className="text-sm text-slate-500 mt-4 md:mt-0">
                    © 2026 StreamFlix. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;