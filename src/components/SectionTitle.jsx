import { motion } from "framer-motion";

const SectionTitle = ({ title, subtitle, light = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <span className="text-cyan-400 font-medium text-sm uppercase tracking-widest">
        {subtitle}
      </span>
      <h2 className={`text-4xl md:text-5xl font-bold mt-3 ${light ? "text-white" : "text-white"}`}>
        {title}
        <span className="text-cyan-400">.</span>
      </h2>
      <div className="mt-4 flex justify-center">
        <div className="w-16 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
      </div>
    </motion.div>
  );
};

export default SectionTitle;
