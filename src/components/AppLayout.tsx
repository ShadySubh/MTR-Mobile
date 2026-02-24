"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, Home, Grid, MessageSquare, HelpCircle, Phone, ArrowLeft } from "lucide-react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // If we are in the privacy policy, we can still render the layout but maybe just allow going back?
    const isHome = pathname === "/";

    return (
        <div className="min-h-[100dvh] bg-black sm:bg-zinc-950 flex justify-center text-zinc-50 font-sans selection:bg-blue-500/30">
            {/* Mobile App Container */}
            <div className="w-full max-w-[480px] bg-[#030509] sm:border-x border-white/5 relative shadow-2xl flex flex-col h-[100dvh] overflow-hidden">

                {/* Top App Bar */}
                <header className="absolute top-0 inset-x-0 z-50 h-16 flex items-center justify-between px-5 bg-gradient-to-b from-[#030509] via-[#030509]/90 to-transparent pointer-events-none">
                    <div className="pointer-events-auto flex items-center gap-2.5">
                        {!isHome && (
                            <Link href="/" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 active:scale-95 transition-transform backdrop-blur-md">
                                <ArrowLeft className="w-4 h-4 text-zinc-300" />
                            </Link>
                        )}
                        {isHome && (
                            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                                <Sun className="w-4 h-4 text-blue-400" />
                            </div>
                        )}
                        <span className="font-display font-bold tracking-tight text-white text-lg">MTR</span>
                    </div>
                    <div className="pointer-events-auto flex items-center gap-3">
                        <a href="tel:+918135971360" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 active:scale-95 transition-transform transform-gpu select-none backdrop-blur-md [-webkit-tap-highlight-color:transparent]">
                            <Phone className="w-4 h-4 text-zinc-300" />
                        </a>
                    </div>
                </header>

                {/* Scrollable Area */}
                <div id="scroll-container" className="flex-1 overflow-y-auto overflow-x-hidden pt-16 pb-28 relative scroll-smooth overscroll-y-none touch-pan-y [-webkit-tap-highlight-color:transparent] [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {/* Decorative Top Glow */}
                    <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 w-[250px] h-[250px] bg-blue-500/20 blur-[80px] rounded-full pointer-events-none mix-blend-screen transform-gpu hidden sm:block"></div>
                    {children}

                    {/* Global App Footer */}
                    <footer className="text-center px-5 pt-12 pb-6 border-t border-white/5 mt-auto">
                        <div className="mb-6 flex justify-center">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                                <Sun className="w-5 h-5 text-zinc-400" />
                            </div>
                        </div>
                        <p className="text-zinc-500 text-xs mb-6">
                            <span className="font-display font-medium text-white mb-1 block">MTR Construction & Inputs</span>
                            © 2026 All Rights Reserved.
                        </p>
                    </footer>
                </div>

                {/* Bottom Navigation */}
                <div className="absolute bottom-0 inset-x-0 h-20 bg-[#030509]/95 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-2 z-50">
                    {[
                        { id: '/', icon: <Home className="w-5 h-5" />, label: 'Home' },
                        { id: '/products', icon: <Grid className="w-5 h-5" />, label: 'Products' },
                        { id: '/contact', icon: <MessageSquare className="w-5 h-5" />, label: 'Contact' },
                        { id: '/faq', icon: <HelpCircle className="w-5 h-5" />, label: 'FAQ' }
                    ].map((tab) => {
                        const isActive = pathname === tab.id;
                        return (
                            <Link
                                key={tab.id}
                                href={tab.id}
                                className={`flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors select-none transform-gpu [-webkit-tap-highlight-color:transparent] ${isActive ? 'text-blue-400' : 'text-zinc-500 hover:text-zinc-300'}`}
                            >
                                {tab.icon}
                                <span className="text-[9px] font-medium tracking-wide">{tab.label}</span>
                                {isActive && (
                                    <motion.div layoutId="nav-indicator" className="absolute top-0 w-8 h-0.5 bg-blue-500 rounded-b-full shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                                )}
                            </Link>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}
