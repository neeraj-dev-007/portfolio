import { EXPERIENCES } from "../constants/content";
import { motion } from "framer-motion";

const Experience = () => {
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
                            <div className="w-8 h-px bg-gradient-to-r from-indigo-400 to-purple-400 mr-4"></div>
                            <span className="text-sm tracking-wider text-indigo-300 uppercase font-medium">Experience</span>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-light text-white">
                            Professional Journey
                        </h2>
                    </div>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-400/50 via-purple-400/50 to-pink-400/50 hidden lg:block rounded-full"></div>

                    <div className="space-y-12 lg:space-y-16">
                        {EXPERIENCES.map((experience, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="relative"
                            >
                                {/* Timeline dot */}
                                <div className="absolute left-6 top-8 w-5 h-5 bg-gradient-to-r from-indigo-400 to-purple-400 border-4 border-white/20 rounded-full shadow-lg shadow-indigo-400/30 hidden lg:block z-10"></div>

                                <div className="lg:ml-20">
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                                        {/* Date */}
                                        <div className="lg:col-span-3">
                                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 inline-block">
                                                <div className="text-sm text-indigo-300 font-medium tracking-wider">
                                                    {experience.year}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="lg:col-span-9">
                                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 p-8 rounded-3xl group relative overflow-hidden">
                                                {/* Subtle gradient overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/5 via-purple-400/5 to-pink-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                                <div className="relative">
                                                    <div className="mb-6">
                                                        <h3 className="text-xl lg:text-2xl font-light text-white mb-2 group-hover:text-indigo-100 transition-colors duration-300">
                                                            {experience.role}
                                                        </h3>
                                                        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 space-y-2 sm:space-y-0">
                                                            <span className="text-white/80 font-light group-hover:text-white transition-colors duration-300">
                                                                {experience.company}
                                                            </span>
                                                            <div className="hidden sm:block w-1 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"></div>
                                                            <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors duration-300">
                                                                {experience.year.split(' - ')[0]}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <p className="text-white/70 leading-relaxed mb-6 font-light group-hover:text-white/90 transition-colors duration-300">
                                                        {experience.description}
                                                    </p>

                                                    {/* Technologies */}
                                                    <div>
                                                        <div className="flex items-center mb-4">
                                                            <div className="w-2 h-2 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mr-3"></div>
                                                            <h4 className="text-sm text-indigo-200 font-medium tracking-wider uppercase">
                                                                Technologies
                                                            </h4>
                                                        </div>
                                                        <div className="flex flex-wrap gap-2">
                                                            {experience.technologies.map((tech, techIndex) => (
                                                                <span
                                                                    key={techIndex}
                                                                    className="px-4 py-2 text-sm bg-white/5 backdrop-blur-sm border border-white/10 text-white/80 rounded-xl font-light hover:bg-white/10 hover:border-indigo-400/30 hover:text-white transition-all duration-300"
                                                                >
                                                                    {tech}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-16 lg:mt-20 text-center"
                >
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 max-w-3xl mx-auto relative overflow-hidden">
                        {/* Decorative elements */}
                        <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-xl"></div>
                        <div className="absolute bottom-4 left-4 w-8 h-8 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-lg"></div>

                        <div className="relative">
                            <div className="flex items-center justify-center mb-4">
                                <div className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></div>
                                <div className="w-1 h-1 bg-purple-400 rounded-full mr-2"></div>
                                <div className="w-1.5 h-1.5 bg-pink-400 rounded-full"></div>
                            </div>
                            <p className="text-white/70 font-light text-lg">
                                Three years of hands-on experience building scalable applications,
                                from full-stack development to enterprise-level solutions.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;