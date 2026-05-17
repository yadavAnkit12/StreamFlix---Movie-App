const ContactUs = () => {
    return (
        <section className="bg-slate-950 py-24 px-8">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                {/* Left Side */}
                <div>
                    <span className="text-cyan-400 font-medium">
                        Get In Touch
                    </span>

                    <h2 className="text-5xl font-bold text-white mt-4 leading-tight">
                        Let’s Talk About <br />
                        Your Streaming Experience
                    </h2>

                    <p className="text-slate-400 mt-6 text-lg leading-relaxed">
                        Have questions, suggestions, or need support?
                        Our team is here to help you enjoy uninterrupted entertainment.
                    </p>

                    <div className="mt-10 space-y-4 text-slate-300">
                        <p>📧 support@streamflix.com</p>
                        <p>📞 +91 XXX-XXXXXXX</p>
                        <p>📍 Noida, India</p>
                    </div>
                </div>

                {/* Right Side Form */}
                <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">
                    <h3 className="text-2xl font-semibold text-white mb-6">
                        Send a Message
                    </h3>

                    <form className="space-y-5">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full bg-slate-800 text-white px-5 py-3 rounded-xl outline-none border border-slate-700 focus:border-cyan-500"
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full bg-slate-800 text-white px-5 py-3 rounded-xl outline-none border border-slate-700 focus:border-cyan-500"
                        />

                        <textarea
                            rows="5"
                            placeholder="Your Message"
                            className="w-full bg-slate-800 text-white px-5 py-3 rounded-xl outline-none border border-slate-700 focus:border-cyan-500"
                        ></textarea>

                        <button className="w-full bg-cyan-500 text-white py-3 rounded-xl hover:bg-cyan-600 transition">
                            Send Message
                        </button>
                    </form>
                </div>

            </div>
        </section>
    );
};

export default ContactUs;