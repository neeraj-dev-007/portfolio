import { HERO_CONTENT } from "../constants/content";
import profilePic from "../assets/NeerajProfile.jpg";
import { motion } from "framer-motion";

const container = (delay) => ({
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: delay, ease: [0.21, 0.47, 0.32, 0.98] },
    },
});

const Hero = () => {
    return (
        <div className="relative py-16 lg:py-24 min-h-screen flex items-center">
            <div className="max-w-6xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Content */}
                    <div className="order-2 lg:order-1">
                        <motion.div
                            variants={container(0)}
                            initial="hidden"
                            animate="visible"
                            className="space-y-6"
                        >
                            {/* Glass card wrapper */}
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                                <div>
                                    <motion.h1
                                        className="text-4xl lg:text-5xl xl:text-6xl font-light tracking-tight text-white mb-3"
                                    >
                                        Neeraj Sangwan
                                    </motion.h1>
                                    <motion.div
                                        variants={container(0.2)}
                                        initial="hidden"
                                        animate="visible"
                                        className="flex items-center space-x-3"
                                    >
                                        <div className="w-12 h-px bg-gradient-to-r from-cyan-400 to-blue-500"></div>
                                        <span className="text-xl lg:text-2xl text-cyan-100 font-light">
                                            Software Engineer
                                        </span>
                                    </motion.div>
                                </div>

                                <motion.p
                                    variants={container(0.4)}
                                    initial="hidden"
                                    animate="visible"
                                    className="text-lg leading-relaxed text-white/80 font-light max-w-2xl mt-6"
                                >
                                    {HERO_CONTENT}
                                </motion.p>

                                <motion.div
                                    variants={container(0.6)}
                                    initial="hidden"
                                    animate="visible"
                                    className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-8"
                                >
                                    <a
                                        href="mailto:neerajsngwn2017@gmail.com"
                                        className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium rounded-2xl shadow-lg shadow-cyan-500/25 backdrop-blur-sm transition-all duration-300 group"
                                    >
                                        <span className="mr-2">Get in touch</span>
                                        <motion.span
                                            className="group-hover:translate-x-1 transition-transform duration-200"
                                        >
                                            →
                                        </motion.span>
                                    </a>
                                    <a
                                        href="/resume.pdf"
                                        className="inline-flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white hover:text-cyan-100 rounded-2xl transition-all duration-300"
                                    >
                                        View Resume
                                    </a>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Image */}
                    <div className="order-1 lg:order-2">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="relative"
                        >
                            <div className="relative overflow-hidden">
                                {/* Glass frame */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/5 to-transparent rounded-3xl backdrop-blur-sm border border-white/20"></div>
                                <img
                                    className="w-full max-w-md mx-auto rounded-3xl shadow-2xl shadow-cyan-500/10 hover:shadow-cyan-500/20 blur-sm hover:blur-none transition-all duration-700"
                                    src={profilePic}
                                    alt="Neeraj Sangwan"
                                />
                            </div>

                            {/* Floating accent elements */}
                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-full blur-xl"></div>
                            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-lg"></div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;