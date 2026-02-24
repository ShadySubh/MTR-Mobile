"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function FAQItem({ question, answer }: { question: string; answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-white/5 rounded-2xl bg-white/[0.02] overflow-hidden transition-colors active:bg-white/[0.04] transform-gpu">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left px-5 py-4 flex items-center justify-between select-none [-webkit-tap-highlight-color:transparent]"
            >
                <h3 className="font-display text-sm font-medium text-white pr-4">{question}</h3>
                <div className={`shrink-0 w-7 h-7 rounded-full bg-white/5 flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-180 bg-blue-500/20 text-blue-400" : "text-zinc-500"}`}>
                    <ChevronDown className="w-4 h-4" />
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-5 text-zinc-400 text-xs font-light leading-relaxed border-t border-white/5 pt-3 whitespace-pre-line">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
