import { RiReactjsLine } from "react-icons/ri";
import { SiGo, SiMongodb, SiTypescript } from "react-icons/si";
import { FaNodeJs, FaJava } from "react-icons/fa";
import { GrMysql } from "react-icons/gr";
import { BiLogoSpringBoot } from "react-icons/bi";
import { motion } from "framer-motion";

const Technologies = () => {
  const technologies = [
    {
      icon: SiGo,
      name: "Go",
      category: "Backend",
      proficiency: "Advanced",
      color: "from-cyan-400 to-blue-500"
    },
    {
      icon: FaJava,
      name: "Java",
      category: "Backend",
      proficiency: "Expert",
      color: "from-orange-400 to-red-500"
    },
    {
      icon: SiTypescript,
      name: "TypeScript",
      category: "Frontend",
      proficiency: "Advanced",
      color: "from-blue-400 to-indigo-500"
    },
    {
      icon: RiReactjsLine,
      name: "React",
      category: "Frontend",
      proficiency: "Expert",
      color: "from-cyan-400 to-teal-500"
    },
    {
      icon: FaNodeJs,
      name: "Node.js",
      category: "Backend",
      proficiency: "Advanced",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: BiLogoSpringBoot,
      name: "Spring Boot",
      category: "Framework",
      proficiency: "Expert",
      color: "from-green-400 to-green-600"
    },
    {
      icon: GrMysql,
      name: "MySQL",
      category: "Database",
      proficiency: "Advanced",
      color: "from-orange-400 to-orange-600"
    },
    {
      icon: SiMongodb,
      name: "MongoDB",
      category: "Database",
      proficiency: "Advanced",
      color: "from-green-400 to-green-600"
    },
  ];

  const categories = [
    {
      name: "Frontend",
      description: "React, TypeScript, Modern UI",
      color: "from-cyan-400/20 to-blue-500/20",
      accent: "cyan-400"
    },
    {
      name: "Backend",
      description: "Java, Go, Node.js, APIs",
      color: "from-emerald-400/20 to-green-500/20",
      accent: "emerald-400"
    },
    {
      name: "Database",
      description: "SQL & NoSQL Solutions",
      color: "from-orange-400/20 to-red-500/20",
      accent: "orange-400"
    },
    {
      name: "Framework",
      description: "Spring Boot, Enterprise",
      color: "from-purple-400/20 to-pink-500/20",
      accent: "purple-400"
    },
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
              <div className="w-8 h-px bg-gradient-to-r from-purple-400 to-pink-400 mr-4"></div>
              <span className="text-sm tracking-wider text-purple-300 uppercase font-medium">Technologies</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-light text-white">
              Tools & Technologies
            </h2>
          </div>
        </motion.div>

        {/* Categories Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 p-6 rounded-2xl relative overflow-hidden">
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                <div className="relative">
                  <div className={`w-3 h-3 bg-${category.accent} rounded-full mb-4 shadow-lg shadow-${category.accent}/50`}></div>
                  <h3 className="text-lg font-light text-white mb-2 group-hover:text-white transition-colors duration-300">
                    {category.name}
                  </h3>
                  <p className="text-sm text-white/60 font-light group-hover:text-white/80 transition-colors duration-300">
                    {category.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Technologies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group"
            >
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 p-6 rounded-2xl text-center relative overflow-hidden">
                {/* Background gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>

                <div className="relative">
                  <tech.icon className="text-4xl text-white/60 group-hover:text-white group-hover:scale-110 transition-all duration-300 mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-white/80 mb-1 group-hover:text-white transition-colors duration-300">
                    {tech.name}
                  </h3>
                  <p className="text-xs text-white/50 group-hover:text-white/70 transition-colors duration-300">
                    {tech.proficiency}
                  </p>
                </div>

                {/* Subtle glow effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-10 blur-xl transition-all duration-500`}></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
              <div className="w-1 h-1 bg-pink-400 rounded-full mr-2"></div>
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
            </div>
            <p className="text-white/70 font-light text-lg">
              Experienced in building scalable applications using modern technologies.
              Focused on clean code, best practices, and continuous learning.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Technologies;