"use client";

import { Award, CheckCircle2, Settings, IndianRupee } from "lucide-react";

export default function WhyUsPage() {
    const reasons = [
        { title: "High-Quality Product", desc: "Sourced from reputable manufacturers with 25+ years warranty on panels. Your investment is safe with our certified materials that endure harsh weather conditions.", icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" /> },
        { title: "Professional Installation", desc: "Safe, fast, and fully certified. Our engineers ensure your system is perfectly angled and wired, following all APDCL guidelines to guarantee zero risk and maximum efficiency.", icon: <Settings className="w-5 h-5 text-blue-400" /> },
        { title: "Easy Financing", desc: "Flexible low-interest loan options up to 90%. We partner with major banks via the Jan Samarth Portal to instantly subsidize your initial solar setup footprint.", icon: <IndianRupee className="w-5 h-5 text-indigo-400" /> },
    ];

    return (
        <div className="pt-6 px-5 pb-10">
            <h2 className="font-display text-2xl font-bold text-white mb-2 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-400" /> Why Choose MTR?
            </h2>
            <p className="text-zinc-400 text-sm mb-6">MTR Construction & Inputs stands out by focusing on premium quality and end-to-end support for our customers.</p>

            <div className="bg-gradient-to-b from-white/[0.04] to-transparent rounded-[2rem] border border-white/5 p-6 shadow-xl">
                <div className="space-y-6">
                    {reasons.map((item, i) => (
                        <div key={i} className="flex gap-4 group">
                            <div className="mt-0.5 shrink-0 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/5 text-zinc-400 group-hover:bg-white/10 transition-colors">
                                {item.icon}
                            </div>
                            <div>
                                <h4 className="text-white text-base font-semibold mb-1">{item.title}</h4>
                                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
