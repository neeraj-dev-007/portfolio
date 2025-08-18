import aboutImage from "../assets/NeerajAbout.jpg";
import { ABOUT_TEXT } from "../constants/content";
import { motion } from "framer-motion";

const About = () => {
    const stats = [
        { number: "3+", label: "Years Experience" },
        { number: "15+", label: "Technologies" },
        { number: "5+", label: "Major Projects" },
        { number: "3", label: "Companies" },
    ];

    return (
        <section className="py-20 lg:py-32">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 lg:mb-20"
                >
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 inline-block">
                        <div className="flex items-center mb-4">
                            <div className="w-8 h-px bg-gradient-to-r from-emerald-400 to-cyan-400 mr-4"></div>
                            <span className="text-sm tracking-wider text-emerald-300 uppercase font-medium">About</span>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-light text-white">
                            Building digital experiences
                        </h2>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-5"
                    >
                        <div className="relative group">
                            {/* Glass frame */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/5 to-transparent rounded-3xl backdrop-blur-sm border border-white/20 group-hover:border-emerald-400/30 transition-all duration-500"></div>
                            <img
                                className="w-full rounded-3xl shadow-2xl shadow-emerald-500/10 group-hover:shadow-emerald-500/20 blur-sm group-hover:blur-none transition-all duration-700"
                                src={aboutImage}
                                alt="About Neeraj Sangwan"
                            />
                            {/* Floating elements */}
                            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-emerald-400/30 to-cyan-400/30 rounded-full blur-xl group-hover:scale-110 transition-transform duration-500"></div>
                        </div>
                    </motion.div>

                    {/* Content */}
                    <div className="lg:col-span-7 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
                        >
                            <p className="text-lg leading-relaxed text-white/80 font-light">
                                {ABOUT_TEXT}
                            </p>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
                        >
                            {stats.map((stat, index) => (
                                <div key={index} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 hover:border-emerald-400/30 transition-all duration-300 group">
                                    <div className="text-2xl lg:text-3xl font-light text-emerald-300 mb-1 group-hover:text-emerald-200 transition-colors duration-300">
                                        {stat.number}
                                    </div>
                                    <div className="text-sm text-white/60 tracking-wider font-light">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* Key Skills */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
                        >
                            <h3 className="text-lg text-emerald-200 mb-6 font-light flex items-center">
                                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></div>
                                Core Expertise
                            </h3>
                            <div className="space-y-4">
                                {[
                                    "Full-Stack Development",
                                    "Microservices Architecture",
                                    "API Design & Development",
                                    "Database Management",
                                    "DevOps & CI/CD"
                                ].map((skill, index) => (
                                    <div key={index} className="flex items-center space-x-4 group">
                                        <div className="w-1.5 h-1.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                                        <span className="text-white/70 font-light group-hover:text-white/90 transition-colors duration-300">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;