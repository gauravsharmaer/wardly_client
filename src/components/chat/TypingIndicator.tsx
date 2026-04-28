import { motion } from "framer-motion";
import { Stethoscope } from "lucide-react";

export function TypingIndicator() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-end gap-3 mb-4"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white shadow-lg border border-white/20">
        <Stethoscope className="h-4 w-4" />
      </div>
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl rounded-bl-none px-4 py-3 flex gap-1.5 items-center shadow-lg">
        <motion.span 
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
          className="h-2 w-2 rounded-full bg-indigo-300" 
        />
        <motion.span 
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
          className="h-2 w-2 rounded-full bg-indigo-300" 
        />
        <motion.span 
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
          className="h-2 w-2 rounded-full bg-indigo-300" 
        />
      </div>
    </motion.div>
  );
}
