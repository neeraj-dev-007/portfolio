import logo from "../assets/NeerajLogo.svg";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { motion } from "framer-motion";
import { useState } from "react";

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: "About", href: "#about" },
        { name: "Technologies", href: "#technologies" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" },
    ];

    const socialLinks = [
        {
            name: "LinkedIn",
            href: "https://www.linkedin.com/in/neeraj-sangwan-3712201aa/",
            icon: FaLinkedin,
            color: "text-blue-400 hover:text-blue-300"
        },
        {
            name: "GitHub",
            href: "https://github.com/neeraj-dev-007",
            icon: FaGithub,
            color: "text-gray-400 hover:text-gray-300"
        },
        {
            name: "Email",
            href: "mailto:neerajsngwn2017@gmail.com?Subject=Hi Neeraj!",
            icon: IoMdMail,
            color: "text-green-400 hover:text-green-300"
        }
    ];

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="sticky top-4 z-50 py-4"
        >
            <div className="max-w-6xl mx-auto">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 lg:px-8 py-4 shadow-lg shadow-black/10">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                            <a href="#" className="flex items-center space-x-3 group">
                                <div className="relative">
                                    {/* Glass frame for logo */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/5 to-transparent rounded-xl backdrop-blur-sm border border-white/20 group-hover:border-cyan-400/30 transition-all duration-500"></div>
                                    <img
                                        className="w-32 h-auto p-2 blur-sm group-hover:blur-none transition-all duration-500"
                                        src={logo}
                                        alt="Neeraj Sangwan Logo"
                                    />
                                    {/* Floating accent */}
                                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-pulse blur-sm group-hover:blur-none transition-all duration-300"></div>
                                </div>
                            </a>
                        </motion.div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-1">
                            {navItems.map((item, index) => (
                                <motion.a
                                    key={item.name}
                                    href={item.href}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="px-4 py-2 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 font-light relative group"
                                >
                                    {item.name}
                                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/10 to-cyan-400/0 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"></div>
                                </motion.a>
                            ))}
                        </div>

                        {/* Social Links & Mobile Menu Button */}
                        <div className="flex items-center space-x-4">
                            {/* Social Links - Desktop */}
                            <div className="hidden lg:flex items-center space-x-2">
                                {socialLinks.map((link, index) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                                        className="w-10 h-10 bg-white/10 hover:bg-white/20 border border-white/10 hover:border-white/20 rounded-xl flex items-center justify-center transition-all duration-300 group relative overflow-hidden"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        {/* Background gradient on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <link.icon className={`text-xl ${link.color} blur-sm group-hover:blur-none transition-all duration-300 group-hover:scale-110 relative z-10`} />
                                    </motion.a>
                                ))}
                            </div>

                            {/* Mobile Menu Button */}
                            <motion.button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="md:hidden w-10 h-10 bg-white/10 hover:bg-white/20 border border-white/10 hover:border-white/20 rounded-xl flex items-center justify-center text-white transition-all duration-300"
                                whileTap={{ scale: 0.95 }}
                            >
                                <div className="w-5 h-5 relative">
                                    <span className={`absolute w-full h-0.5 bg-white transform transition-all duration-300 blur-sm hover:blur-none ${isMenuOpen ? 'rotate-45 translate-y-0' : 'translate-y-1'}`}></span>
                                    <span className={`absolute w-full h-0.5 bg-white transform transition-all duration-300 blur-sm hover:blur-none ${isMenuOpen ? 'opacity-0' : 'translate-y-2'}`}></span>
                                    <span className={`absolute w-full h-0.5 bg-white transform transition-all duration-300 blur-sm hover:blur-none ${isMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-3'}`}></span>
                                </div>
                            </motion.button>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    <motion.div
                        initial={false}
                        animate={{ height: isMenuOpen ? "auto" : 0, opacity: isMenuOpen ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden overflow-hidden"
                    >
                        <div className="pt-4 mt-4 border-t border-white/10 space-y-2">
                            {navItems.map((item, index) => (
                                <motion.a
                                    key={item.name}
                                    href={item.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: isMenuOpen ? 1 : 0, x: isMenuOpen ? 0 : -20 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                    className="block px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 font-light"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </motion.a>
                            ))}

                            {/* Mobile Social Links */}
                            <div className="flex items-center justify-center space-x-4 pt-4">
                                {socialLinks.map((link, index) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: isMenuOpen ? 1 : 0, y: isMenuOpen ? 0 : 20 }}
                                        transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                                        className="w-12 h-12 bg-white/10 hover:bg-white/20 border border-white/10 hover:border-white/20 rounded-xl flex items-center justify-center transition-all duration-300 group"
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <link.icon className={`text-xl ${link.color} blur-sm group-hover:blur-none transition-all duration-300`} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.nav>
    );
};

export default NavBar;