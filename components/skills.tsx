// "use client";

// import { motion } from "framer-motion";
// import { useInView } from "framer-motion";
// import { useRef } from "react";

// const skillCategories = [
//   {
//     title: "Languages",
//     skills: ["JavaScript", "Python (basic)", "C++", "C"],
//     color: "from-blue-500 to-cyan-500",
//   },
//   {
//     title: "Frontend",
//     skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
//     color: "from-purple-500 to-pink-500",
//   },
//   {
//     title: "Backend",
//     skills: ["Node.js", "Express.js", "MongoDB", "MySQL (basic)", "REST APIs"],
//     color: "from-green-500 to-emerald-500",
//   },
//   {
//     title: "Tools & Others",
//     skills: ["Git", "GitHub", "Redux", "JWT Auth", "Postman", "ClickUp"],
//     color: "from-orange-500 to-red-500",
//   },
// ];

// export default function Skills() {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-100px" });

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20, scale: 0.9 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: {
//         duration: 0.5,
//       },
//     },
//   };

//   return (
//     <section
//       id="skills"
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
//             Technical <span className="gradient-text">Skills</span>
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
//         </motion.div>

//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate={isInView ? "visible" : "hidden"}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
//         >
//           {skillCategories.map((category, index) => (
//             <motion.div
//               key={category.title}
//               variants={itemVariants}
//               className="glass rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all"
//             >
//               <h3 className="text-xl font-bold mb-4 gradient-text">
//                 {category.title}
//               </h3>
//               <div className="space-y-3">
//                 {category.skills.map((skill, idx) => (
//                   <motion.div
//                     key={skill}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={isInView ? { opacity: 1, x: 0 } : {}}
//                     transition={{ delay: idx * 0.1 }}
//                     className={`px-4 py-2 rounded-lg bg-gradient-to-r ${category.color} text-white text-sm font-semibold text-center shadow-lg cursor-default relative overflow-hidden group`}
//                     whileHover={{ scale: 1.08, y: -3, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     <span className="relative z-10">{skill}</span>
//                     <motion.div
//                       className="absolute inset-0 bg-white/20"
//                       initial={{ x: "-100%" }}
//                       whileHover={{ x: "100%" }}
//                       transition={{ duration: 0.5 }}
//                     />
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Frontend",
    subtitle: "UI, UX & client-side logic",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "HTML/CSS"],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Backend",
    subtitle: "APIs, databases & auth",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Bcrypt.js", "Multer"],
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Database",
    subtitle: "Data storage & modeling",
    skills: ["MongoDB", "MySQL", "Database Design", "Mongoose"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Tools & Others",
    subtitle: "Development & collaboration",
    skills: ["Git & GitHub", "Postman", "ClickUp", "AI Tools (Cursor, ChatGPT)"],
    color: "from-orange-500 to-red-500",
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[linear-gradient(to_right,#ffffff0A_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0A_1px,transparent_1px)]
bg-[size:30px_30px] bg-dark-900
"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 id="skills-heading" className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 text-lg">
            Technologies and tools I use to design, build, and scale modern web applications.
          </p>
          <div className="mt-6 w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
        </motion.header>

        {/* Skills Grid (2 per row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, i) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 md:p-7 border border-white/10 hover:border-white/20 transition-all relative overflow-hidden"
            >
              {/* Glow background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-[0.07] blur-2xl`}
              />

              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-1">
                  <span className="gradient-text">{category.title}</span>
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">{category.subtitle}</p>

                <ul className="space-y-3">
                  {category.skills.map((skill, idx) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.2 + idx * 0.06 }}
                      whileHover={{ scale: 1.06 }}
                      className={`relative overflow-hidden px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r ${category.color} shadow-md cursor-default`}
                    >
                      <span className="relative z-10">{skill}</span>

                      {/* Shine animation */}
                      <span className="absolute inset-0 bg-white/20 -translate-x-full hover:translate-x-full transition-transform duration-700" />
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
