"use client";

import { Mail, Phone, MapPin, ArrowRight, ChevronRight, PenTool } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
    return (
        <div className="pt-6 px-5 pb-10 space-y-8">
            {/* Request Quote Form */}
            <div className="bg-[#0a0a0a] rounded-[2rem] border border-white/10 p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
                <h2 className="font-display text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <PenTool className="w-5 h-5 text-blue-400" /> Request Quote
                </h2>
                <p className="text-zinc-400 text-xs mb-6">We will get back to you within 24 hours.</p>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <Input placeholder="Your Name" className="bg-white/5 border-white/10 text-white placeholder:text-zinc-600 h-12 rounded-xl text-sm" />
                    <Input placeholder="Mobile Number" className="bg-white/5 border-white/10 text-white placeholder:text-zinc-600 h-12 rounded-xl text-sm" />
                    <Textarea placeholder="How can we help?" className="bg-white/5 border-white/10 text-white placeholder:text-zinc-600 min-h-[100px] rounded-xl text-sm resize-none" />
                    <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold h-12 rounded-xl text-sm active:scale-[0.98] transition-all transform-gpu select-none [-webkit-tap-highlight-color:transparent]">
                        Send Request <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                </form>
            </div>

            <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-white mb-2 ml-1">
                    Other Ways to Connect
                </h2>

                <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5">
                    <h3 className="font-display text-sm font-semibold text-white mb-4 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-emerald-400" /> Phone Support
                    </h3>
                    <div className="flex flex-col gap-3">
                        <a href="tel:+918135971360" className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 active:scale-[0.98] transform-gpu select-none [-webkit-tap-highlight-color:transparent]">
                            <span className="text-zinc-200 text-sm font-medium">+91 81359 71360</span>
                            <ArrowRight className="w-4 h-4 text-zinc-400" />
                        </a>
                        <a href="tel:+916003195639" className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 active:scale-[0.98] transform-gpu select-none [-webkit-tap-highlight-color:transparent]">
                            <span className="text-zinc-200 text-sm font-medium">+91 60031 95639</span>
                            <ArrowRight className="w-4 h-4 text-zinc-400" />
                        </a>
                    </div>
                </div>

                <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5">
                    <h3 className="font-display text-sm font-semibold text-white mb-4 flex items-center gap-2">
                        <Mail className="w-4 h-4 text-purple-400" /> Email Support
                    </h3>
                    <a href="mailto:support@mtrconstruction.in" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors underline underline-offset-4 decoration-white/20 active:opacity-70">
                        support@mtrconstruction.in
                    </a>
                </div>

                <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5">
                    <h3 className="font-display text-sm font-semibold text-white mb-4 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-orange-400" /> Office Location
                    </h3>
                    <div className="text-zinc-400 text-sm leading-relaxed mb-4 space-y-3">
                        <div>
                            <span className="font-semibold text-zinc-300">Headquarters</span><br />
                            H.No. 46, Dwarka Nagar, Downtown<br />
                            Guwahati - 06, Assam
                        </div>
                        <div>
                            <span className="font-semibold text-zinc-300">Barak Valley Office</span><br />
                            Sarapur, Near Gas Agency<br />
                            Bhanga Bazar, Sribhumi
                        </div>
                    </div>
                    <Button variant="outline" onClick={() => window.open('https://maps.app.goo.gl/VSXB666hjkiA3izT7', '_blank')} className="w-full bg-white/5 border-white/10 text-white h-10 rounded-xl text-xs active:scale-[0.98] transition-all transform-gpu select-none [-webkit-tap-highlight-color:transparent]">
                        Get Directions <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
