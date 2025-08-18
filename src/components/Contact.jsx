import { CONTACT } from "../constants/content";
import { motion } from "framer-motion";

const Contact = () => {
    const contactMethods = [
        {
            label: "Phone",
            value: CONTACT.phoneNo,
            href: `tel:${CONTACT.phoneNo}`,
            icon: "📞",
            color: "from-green-400 to-emerald-500"
        },
        {
            label: "Email",
            value: CONTACT.email,
            href: `mailto:${CONTACT.email}?Subject=Hi Neeraj!`,
            icon: "📧",
            color: "from-blue-400 to-cyan-500"
        },
        {
            label: "LinkedIn",
            value: "/in/neeraj-sangwan",
            href: "https://www.linkedin.com/in/neeraj-sangwan-3712201aa/",
            icon: "💼",
            color: "from-blue-500 to-indigo-600"
        },
        {
            label: "GitHub",
            value: "/neeraj-dev-007",
            href: "https://github.com/neeraj-dev-007",
            icon: "🐙",
            color: "from-gray-400 to-gray-600"
        }
    ];

    return (
        <section className="py-20 lg:py-32">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 lg:mb-20 text-center"
                >
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 inline-block">
                        <div className="flex items-center justify-center mb-4">
                            <div className="w-8 h-px bg-gradient-to-r from-pink-400 to-rose-400 mr-4"></div>
                            <span className="text-sm tracking-wider text-pink-300 uppercase font-medium">Contact</span>
                            <div className="w-8 h-px bg-gradient-to-l from-pink-400 to-rose-400 ml-4"></div>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-light text-white mb-4">
                            Get in Touch
                        </h2>
                        <p className="text-white/70 font-light max-w-2xl">
                            Ready to collaborate on your next project or discuss opportunities
                        </p>
                    </div>
                </motion.div>

                {/* Contact Cards */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
                >
                    {contactMethods.map((method, index) => (
                        <motion.a
                            key={index}
                            href={method.href}
                            target={method.href.startsWith('http') ? "_blank" : "_self"}
                            rel={method.href.startsWith('http') ? "noopener noreferrer" : ""}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="group block"
                        >
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 p-8 rounded-3xl relative overflow-hidden h-full">
                                {/* Background gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                                <div className="relative text-center">
                                    <div className="text-4xl mb-4 blur-sm group-hover:blur-none transition-all duration-500">{method.icon}</div>
                                    <h3 className="text-lg font-medium text-white mb-2 group-hover:text-pink-100 transition-colors duration-300">
                                        {method.label}
                                    </h3>
                                    <p className="text-white/60 font-light text-sm group-hover:text-white/80 transition-colors duration-300 break-all">
                                        {method.value}
                                    </p>
                                </div>

                                {/* Floating accent */}
                                <div className={`absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br ${method.color} rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
                            </div>
                        </motion.a>
                    ))}
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-center"
                >
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 relative overflow-hidden">
                        {/* Decorative background elements */}
                        <div className="absolute top-8 right-8 w-20 h-20 bg-gradient-to-br from-pink-400/20 to-rose-400/20 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-8 left-8 w-16 h-16 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 rounded-full blur-3xl"></div>

                        <div className="relative">
                            <div className="flex items-center justify-center mb-6">
                                <div className="w-3 h-3 bg-pink-400 rounded-full mr-3 animate-pulse blur-sm hover:blur-none transition-all duration-300"></div>
                                <div className="w-2 h-2 bg-rose-400 rounded-full mr-3 animate-pulse blur-sm hover:blur-none transition-all duration-300" style={{ animationDelay: '0.5s' }}></div>
                                <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-pulse blur-sm hover:blur-none transition-all duration-300" style={{ animationDelay: '1s' }}></div>
                            </div>

                            <h3 className="text-2xl lg:text-3xl font-light text-white mb-4">
                                Ready to start something amazing?
                            </h3>
                            <p className="text-white/70 font-light mb-8 max-w-2xl mx-auto">
                                Whether you have a project in mind, want to collaborate, or just want to say hello,
                                I'd love to hear from you.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                                <a
                                    href={`mailto:${CONTACT.email}?Subject=Hi Neeraj!`}
                                    className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500 text-white font-medium rounded-2xl shadow-lg shadow-pink-500/25 backdrop-blur-sm transition-all duration-300 group"
                                >
                                    <span className="mr-2">Send Message</span>
                                    <motion.span
                                        className="group-hover:translate-x-1 transition-transform duration-200 blur-sm group-hover:blur-none"
                                    >
                                        ✉️
                                    </motion.span>
                                </a>
                                <a
                                    href={`tel:${CONTACT.phoneNo}`}
                                    className="inline-flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white hover:text-pink-100 rounded-2xl transition-all duration-300"
                                >
                                    Call Now
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mt-16 text-center"
                >
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 inline-block">
                        <p className="text-white/50 font-light text-sm">
                            © 2025 Neeraj Sangwan. Built with React & ❤️
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;