// "use client";

// import { motion } from "framer-motion";
// import { useInView } from "framer-motion";
// import { useRef } from "react";
// import { Github, ExternalLink } from "lucide-react";

// const projects = [
//   {
//     title: "YouTube Clone",
//     description: "Video-sharing platform with authentication, video CRUD operations, and real-time features. Built with Redux for state management and MongoDB for data handling.",
//     tech: ["React", "Redux", "MongoDB", "Node.js", "Express"],
//     gradient: "from-red-500 to-pink-500",
//   },
//   {
//     title: "Portfolio Website (MERN)",
//     description: "Secure portfolio website using JWT authentication and MongoDB. Features clean and responsive UI built with Tailwind CSS.",
//     tech: ["React", "MongoDB", "JWT", "Tailwind CSS", "Node.js"],
//     gradient: "from-purple-500 to-indigo-500",
//   },
//   {
//     title: "Reactogram",
//     description: "Social media platform built with MERN stack. Features CRUD operations, Redux state management, JWT authentication, Multer for image uploads, and Bcrypt.js for password hashing.",
//     tech: ["React", "Redux", "MongoDB", "JWT", "Multer", "Bcrypt.js"],
//     gradient: "from-blue-500 to-cyan-500",
//   },
//   {
//     title: "ShoppyGlobe – E-Commerce App",
//     description: "React-based shopping platform with cart management and dynamic routing. Features API-based product fetching, Redux, search functionality, and comprehensive error handling.",
//     tech: ["React", "Redux", "API Integration", "Dynamic Routing"],
//     gradient: "from-green-500 to-emerald-500",
//   },
// ];

// export default function Projects() {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-100px" });

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//       },
//     },
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 50, scale: 0.9 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: {
//         duration: 0.5,
//         type: "spring",
//         stiffness: 100,
//       },
//     },
//   };

//   return (
//     <section
//       id="projects"
//       ref={ref}
//       className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative"
//     >
//       <div className="max-w-7xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold mb-4">
//             Featured <span className="gradient-text">Projects</span>
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
//         </motion.div>

//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate={isInView ? "visible" : "hidden"}
//           className="grid grid-cols-1 md:grid-cols-2 gap-8"
//         >
//           {projects.map((project, index) => (
//             <motion.div
//               key={project.title}
//               variants={cardVariants}
//               className="group glass rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all overflow-hidden relative border border-purple-500/10 hover:border-purple-500/30"
//               whileHover={{ y: -8 }}
//             >
//               {/* Animated Gradient Overlay */}
//               <motion.div
//                 className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
//                 animate={{
//                   backgroundPosition: ["0% 0%", "100% 100%"],
//                 }}
//                 transition={{
//                   duration: 3,
//                   repeat: Infinity,
//                   repeatType: "reverse",
//                 }}
//               />

//               {/* Shimmer Effect */}
//               <motion.div
//                 className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"
//               />

//               <div className="relative z-10">
//                 <div className="flex items-start justify-between mb-4">
//                   <h3 className="text-2xl md:text-3xl font-bold gradient-text group-hover:scale-105 transition-transform">
//                     {project.title}
//                   </h3>
//                   <div className="flex gap-2">
//                     <motion.a
//                       href="#"
//                       className="group/btn p-3 glass rounded-xl hover:bg-gray-200/50 dark:hover:bg-gray-800/50 transition-all border border-purple-500/20 hover:border-purple-500/50 relative overflow-hidden"
//                       whileHover={{ scale: 1.15, rotate: [0, -10, 10, 0] }}
//                       whileTap={{ scale: 0.9 }}
//                     >
//                       <Github size={20} className="relative z-10 text-gray-700 dark:text-gray-300 group-hover/btn:text-purple-500 transition-colors" />
//                       <motion.div
//                         className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20"
//                         initial={{ x: "-100%" }}
//                         whileHover={{ x: "0%" }}
//                         transition={{ duration: 0.3 }}
//                       />
//                     </motion.a>
//                     <motion.a
//                       href="#"
//                       className="group/btn p-3 glass rounded-xl hover:bg-gray-200/50 dark:hover:bg-gray-800/50 transition-all border border-blue-500/20 hover:border-blue-500/50 relative overflow-hidden"
//                       whileHover={{ scale: 1.15, rotate: [0, 10, -10, 0] }}
//                       whileTap={{ scale: 0.9 }}
//                     >
//                       <ExternalLink size={20} className="relative z-10 text-gray-700 dark:text-gray-300 group-hover/btn:text-blue-500 transition-colors" />
//                       <motion.div
//                         className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20"
//                         initial={{ x: "-100%" }}
//                         whileHover={{ x: "0%" }}
//                         transition={{ duration: 0.3 }}
//                       />
//                     </motion.a>
//                   </div>
//                 </div>

//                 <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
//                   {project.description}
//                 </p>

//                 <div className="flex flex-wrap gap-2">
//                   {project.tech.map((tech, techIdx) => (
//                     <motion.span
//                       key={tech}
//                       initial={{ opacity: 0, scale: 0 }}
//                       animate={isInView ? { opacity: 1, scale: 1 } : {}}
//                       transition={{ delay: 0.3 + techIdx * 0.1 }}
//                       className={`px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r ${project.gradient} text-white shadow-lg hover:shadow-xl transition-all cursor-default`}
//                       whileHover={{ scale: 1.1, y: -2 }}
//                     >
//                       {tech}
//                     </motion.span>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

"use client";

import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiGithub, FiExternalLink, FiCode, FiDatabase, FiShoppingCart } from "react-icons/fi";

const projects = [
  {
    id: 1,
    title: "YouTube Clone",
    description:
      "A full-featured video-sharing platform with authentication, video CRUD operations, and real-time features.",
    problem:
      "Building a scalable video platform handling secure authentication, authorization, and complex state management while maintaining performance.",
    features: [
      "JWT-based secure authentication & authorization",
      "Complete video CRUD operations",
      "Redux Toolkit for global state management",
      "Scalable MongoDB schema design",
      "Clean REST API architecture",
      "Responsive UI with Tailwind CSS",
    ],
    tech: ["MERN Stack", "Redux Toolkit", "JWT", "MongoDB", "Express", "React"],
    github: "https://github.com/Ashmita2282",
    demo: "#",
    icon: FiCode,
    color: "from-red-500 to-red-600",
  },
  {
    id: 2,
    title: "Portfolio Website",
    description:
      "Dynamic portfolio website with JWT-secured admin panel and MongoDB-driven content management.",
    problem:
      "Creating a maintainable portfolio allowing easy content updates without redeployment, with secure admin access.",
    features: [
      "JWT-based secure login system",
      "MongoDB-driven dynamic content",
      "Admin panel for content management",
      "Tailwind-based responsive design",
      "SEO optimized",
      "Fast loading with Next.js",
    ],
    tech: ["MERN Stack", "Next.js", "JWT", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/Ashmita2282",
    demo: "#",
    icon: FiCode,
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 3,
    title: "Reactogram",
    description:
      "Social media application with posts, likes, interactions, and secure image uploads.",
    problem:
      "Building a social platform handling real-time interactions, secure file uploads, and complex state management.",
    features: [
      "JWT authentication system",
      "Post creation and management",
      "Like and comment functionality",
      "Multer for image uploads",
      "Bcrypt password hashing",
      "Redux state management",
    ],
    tech: ["MERN Stack", "Redux", "JWT", "Multer", "Bcrypt", "MongoDB"],
    github: "https://github.com/Ashmita2282",
    demo: "#",
    icon: FiDatabase,
    color: "from-purple-500 to-purple-600",
  },
  {
    id: 4,
    title: "ShoppyGlobe",
    description:
      "E-commerce platform with product listing, cart management, and seamless API integration.",
    problem:
      "Creating a performant e-commerce platform with efficient cart management and robust error handling.",
    features: [
      "Product listing and search",
      "Shopping cart with Redux",
      "API-based data fetching",
      "Custom React hooks",
      "Error handling & loading states",
      "Responsive design",
    ],
    tech: ["React", "Redux", "REST APIs", "Custom Hooks", "Tailwind CSS"],
    github: "https://github.com/Ashmita2282",
    demo: "#",
    icon: FiShoppingCart,
    color: "from-green-500 to-green-600",
  },
];

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="03. Projects – Showcasing Modern Web Development"
    >
      <div className="space-y-12">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <Card className="relative overflow-hidden glass rounded-2xl shadow-xl hover:shadow-2xl border border-white/10 hover:border-white/20 transition-all">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Left Content */}
                <div className="space-y-4">
                  {/* Title & Description */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-br ${project.color} text-white`}
                      >
                        <project.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <motion.h3
                          className="text-2xl font-bold gradient-text transition-colors"
                          whileHover={{ scale: 1.02 }}
                        >
                          {project.title}
                        </motion.h3>
                        <p className="text-gray-400 text-sm">{project.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Problem Statement */}
                  <motion.div
                    className="bg-gray-900/20 rounded-lg p-4 border border-gray-700/50 hover:border-purple-500/50 transition-all"
                    whileHover={{ scale: 1.01 }}
                  >
                    <p className="text-sm font-semibold text-purple-400 mb-2 flex items-center">
                      💡 Problem Statement:
                    </p>
                    <p className="text-sm text-gray-300">{project.problem}</p>
                  </motion.div>

                  {/* Features */}
                  <div>
                    <p className="text-sm font-semibold text-purple-400 mb-2 flex items-center">
                      ✨ Key Features:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-300 text-sm">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2 hover:text-purple-400 transition-colors">
                          <span className="text-purple-400 mt-1">▹</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div>
                    <p className="text-sm font-semibold text-purple-400 mb-2 flex items-center">
                      🛠️ Tech Stack:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, idx) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-purple-500/20 border border-purple-500/50 rounded-full text-xs font-mono text-purple-200 hover:bg-purple-500/30 hover:border-purple-400 transition-all cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 pt-4">
                    <Button
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="sm"
                    >
                      <FiGithub className="mr-2" /> View Code
                    </Button>
                    <Button
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="sm"
                    >
                      <FiExternalLink className="mr-2" /> Live Demo
                    </Button>
                  </div>
                </div>

                {/* Right Visual */}
                <motion.div
                  className="relative h-64 md:h-full min-h-[300px] rounded-lg overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-gray-700 flex items-center justify-center group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Animated Gradient */}
                  <div className="absolute inset-0 opacity-50">
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20`}
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.2, 0.3, 0.2],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </div>

                  {/* Grid Pattern */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:20px_20px]" />

                  {/* Icon */}
                  <div className="relative z-10 text-center space-y-4">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <project.icon className="w-20 h-20 mx-auto text-purple-400" />
                    </motion.div>
                    <p className="text-sm font-mono text-purple-300 font-semibold">
                      {project.title}
                    </p>
                    <div className="flex justify-center gap-2">
                      {project.tech.slice(0, 3).map((tech, idx) => (
                        <span
                          key={tech}
                          className="text-xs px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-purple-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/20 group-hover:to-purple-500/10 transition-all duration-300 rounded-lg" />
                </motion.div>
              </div>
            </Card>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
