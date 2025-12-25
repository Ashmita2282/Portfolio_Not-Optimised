import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const roles = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "Next.js Enthusiast",
  "TypeScript Developer",
];

const TypingEffect = ({ inView = true }: { inView?: boolean }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    if (charIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + currentRole[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 80);
      return () => clearTimeout(timeout);
    } else {
      const pause = setTimeout(() => {
        setDisplayedText("");
        setCharIndex(0);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 1500);
      return () => clearTimeout(pause);
    }
  }, [charIndex, roleIndex]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ delay: 0.5 }}
      className="h-16 md:h-20 flex items-center justify-center lg:justify-start mt-6"
    >
      <div className="relative">
        <h2 className="text-2xl md:text-4xl font-mono text-cyan-300 bg-[#0f1419]/80 px-6 py-3 rounded-lg border border-cyan-500/30 backdrop-blur-sm">
          <span className="text-green-400">$</span>{" "}
          <span className="text-cyan-300">
            {displayedText || "npm start"}
          </span>
          <motion.span
            className="inline-block ml-1 text-green-400"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            ▊
          </motion.span>
        </h2>
        <div className="absolute inset-0 bg-cyan-500/5 rounded-lg blur-xl -z-10" />
      </div>
    </motion.div>
  );
};
export default TypingEffect;

// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";

// const roles = [
//   "Full Stack Developer",
//   "MERN Stack Specialist",
//   "Next.js Enthusiast",
//   "TypeScript Developer",
// ];

// const TypingEffect = ({ inView = true }: { inView?: boolean }) => {
//   const [displayedText, setDisplayedText] = useState("");
//   const [roleIndex, setRoleIndex] = useState(0);
//   const [charIndex, setCharIndex] = useState(0);

//   useEffect(() => {
//     const currentRole = roles[roleIndex];

//     if (charIndex < currentRole.length) {
//       const timeout = setTimeout(() => {
//         setDisplayedText((prev) => prev + currentRole[charIndex]);
//         setCharIndex((prev) => prev + 1);
//       }, 80);
//       return () => clearTimeout(timeout);
//     } else {
//       const pause = setTimeout(() => {
//         setDisplayedText("");
//         setCharIndex(0);
//         setRoleIndex((prev) => (prev + 1) % roles.length);
//       }, 1500);
//       return () => clearTimeout(pause);
//     }
//   }, [charIndex, roleIndex]);

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={inView ? { opacity: 1 } : {}}
//       transition={{ delay: 0.5 }}
//       className="h-16 md:h-20 flex items-center justify-center lg:justify-start mt-6"
//     >
//       <div className="relative">
//         <h2
//           className="
//             text-2xl md:text-4xl font-mono
//             text-purple-300
//             bg-white/10 dark:bg-black/20
//             px-6 py-3 rounded-lg
//             border border-purple-500/30
//             backdrop-blur-md
//             shadow-lg
//           "
//         >
//           <span className="text-purple-400">$</span>{" "}
//           <span className="text-blue-300">
//             {displayedText || "npm start"}
//           </span>

//           {/* Cursor */}
//           <motion.span
//             className="inline-block ml-1 text-purple-400"
//             animate={{ opacity: [1, 0] }}
//             transition={{ duration: 0.8, repeat: Infinity }}
//           >
//             ▊
//           </motion.span>
//         </h2>

//         {/* Soft glow */}
//         <div className="absolute inset-0 bg-purple-500/10 rounded-lg blur-xl -z-10" />
//       </div>
//     </motion.div>
//   );
// };

// export default TypingEffect;
