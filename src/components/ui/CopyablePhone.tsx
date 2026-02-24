"use client";

import { useState } from "react";
import { Copy, CheckCircle2 } from "lucide-react";

export function CopyablePhone({ number }: { number: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(number);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <span className="inline-flex items-center gap-2 group/phone active:opacity-70 transition-opacity transform-gpu select-none">
            {number}
            <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg bg-white/5 active:bg-white/10 border border-white/5 transition-colors cursor-pointer [-webkit-tap-highlight-color:transparent]"
            >
                {copied ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                    <Copy className="w-4 h-4 text-zinc-400" />
                )}
            </button>
        </span>
    );
}
