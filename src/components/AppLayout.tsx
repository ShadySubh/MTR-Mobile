"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Grid, MessageSquare, HelpCircle, Phone, ArrowLeft } from "lucide-react";
import React, { useEffect, useRef } from "react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const scrollRef = useRef<HTMLDivElement>(null);

    // Scroll back to top on route change to simulate native page rendering
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [pathname]);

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
                        <span className="font-display font-bold tracking-tight text-white text-xl">MTR</span>
                    </div>
                    <div className="pointer-events-auto flex items-center gap-3">
                        <a href="tel:+918135971360" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 active:scale-95 transition-transform transform-gpu select-none backdrop-blur-md [-webkit-tap-highlight-color:transparent]">
                            <Phone className="w-4 h-4 text-zinc-300" />
                        </a>
                    </div>
                </header>

                {/* Scrollable Area */}
                <div
                    id="scroll-container"
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth overscroll-y-none touch-pan-y [-webkit-tap-highlight-color:transparent] [&::-webkit-scrollbar]:hidden"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={pathname}
                            initial={{ opacity: 0, y: 15, scale: 0.99 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -5, scale: 0.99 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="w-full min-h-max pt-16 pb-28 flex flex-col transform-gpu will-change-transform"
                        >
                            {/* Decorative Top Glow */}
                            <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 w-[250px] h-[250px] bg-blue-500/20 blur-[80px] rounded-full pointer-events-none mix-blend-screen transform-gpu hidden sm:block"></div>

                            {/* Page Content */}
                            {children}

                            {/* Global App Footer */}
                            <footer className="text-center px-5 pt-8 pb-6 border-t border-white/5 mt-auto">
                                <h2 className="font-display font-bold text-xl text-white mb-4">MTR</h2>
                                <p className="text-zinc-500 text-xs mb-6">
                                    <span className="font-display font-medium text-white mb-1 block">MTR Construction & Inputs</span>
                                    © 2026 All Rights Reserved.
                                </p>
                            </footer>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Floating WhatsApp Button */}
                <a
                    href="https://wa.me/918135971360?text=Hi%2C%20I%20am%20interested%20in%20MTR%20Solar%20Solutions."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-[96px] right-5 z-40 w-[52px] h-[52px] rounded-[16px] bg-[#25D366]/20 backdrop-blur-2xl border border-[#25D366]/30 flex items-center justify-center shadow-[0_0_25px_rgba(37,211,102,0.25)] active:scale-95 transition-all transform-gpu [-webkit-tap-highlight-color:transparent]"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-7 h-7 text-[#25D366] drop-shadow-md"
                    >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                    </svg>
                </a>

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
