"use client"

const LearnMoreModal = ({isOpen, handleClose }) => {
    if (!isOpen) return null
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">

            <div className="bg-slate-950 border border-slate-800 text-white w-[92%] max-w-2xl rounded-2xl p-6 shadow-2xl relative animate-fadeIn">

                {/* Close button */}
                <button
                    onClick={handleClose}
                    className="absolute top-3 right-3 text-slate-400 hover:text-white text-xl cursor-pointer"
                >
                    ✕
                </button>

                {/* Header */}
                <div className="mb-4">
                    <h2 className="text-2xl font-bold text-cyan-400">
                        About StreamFlix
                    </h2>
                    <p className="text-slate-400 text-sm mt-1">
                        Your modern entertainment experience
                    </p>
                </div>

                {/* Content */}
                <div className="space-y-4 text-slate-300 leading-relaxed">

                    <p>
                        🎬 <span className="text-white font-medium">StreamFlix</span> is a modern streaming platform
                        designed to bring movies and TV shows together in one seamless experience.
                    </p>

                    <p>
                        🚀 Built with a clean UI and fast navigation, it gives users an
                        Netflix-like browsing experience with smooth interactions.
                    </p>

                    <p>
                        📺 Explore trending movies, popular TV shows, and personalized recommendations
                        all in one place.
                    </p>

                    <div className="grid grid-cols-2 gap-3 mt-4">

                        <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                            <h4 className="text-white font-semibold">⚡ Fast UI</h4>
                            <p className="text-sm text-slate-400">Instant navigation & smooth routing</p>
                        </div>

                        <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                            <h4 className="text-white font-semibold">🎥 Movie Hub</h4>
                            <p className="text-sm text-slate-400">All your favorite content in one place</p>
                        </div>

                        <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                            <h4 className="text-white font-semibold">📱 Responsive</h4>
                            <p className="text-sm text-slate-400">Works perfectly on all devices</p>
                        </div>

                        <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                            <h4 className="text-white font-semibold">🧠 Smart UI</h4>
                            <p className="text-sm text-slate-400">Clean design focused on user experience</p>
                        </div>

                    </div>

                    <p className="text-cyan-400 font-medium mt-4">
                        Enjoy your streaming journey 🚀
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LearnMoreModal