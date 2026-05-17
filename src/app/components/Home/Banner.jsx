"use client"
import { useState } from "react";
import LearnMoreModal from "./LearnMoreModal";

const Banner = () => {
    const [isOpen, setIsOpen] = useState(false)
    const handleOpen = () => {
        setIsOpen(true)
    }
    const handleClose = () => {
        console.log('closeeeee')
        setIsOpen(false)
    }
    return (
        <section className="relative bg-slate-950 overflow-hidden">

            {/* Background Blur Effects */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>

            <div className="relative max-w-7xl mx-auto px-8 py-28 text-center">

                {/* Badge */}
                <span className="inline-block px-4 py-2 text-sm font-medium bg-slate-800 text-cyan-400 rounded-full border border-slate-700 mb-6">
                    Now Streaming Worldwide
                </span>

                {/* Heading */}
                <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                    Unlimited Movies, Shows
                    & <br />
                    <span className="text-cyan-400">Premium Entertainment </span>
                </h1>

                {/* Description */}
                <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-400 leading-relaxed">
                    Watch blockbuster movies, trending series, and exclusive originals in stunning quality - all in one place.
                </p>

                {/* Buttons */}
                <div className="mt-10 flex justify-center gap-4">
                    <button className="px-8 py-3 bg-cyan-500 text-white rounded-xl font-medium hover:bg-cyan-600 transition-all duration-300 shadow-lg cursor-pointer">
                        Start Watching
                    </button>

                    <button className="px-8 py-3 border border-slate-700 text-slate-300 rounded-xl font-medium hover:bg-slate-800 transition-all duration-300 cursor-pointer" onClick={handleOpen}>
                        Learn More
                    </button>
                </div>

            </div>
            <LearnMoreModal isOpen={isOpen} handleClose={handleClose} />
        </section>
    );
};

export default Banner;