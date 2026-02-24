"use client";

import Link from "next/link";
import Image from "next/image";
import { Sun, Zap, ArrowRight, ShieldCheck, IndianRupee, Grid, Award, HelpCircle } from "lucide-react";
import { CopyablePhone } from "@/components/ui/CopyablePhone";

export default function LandingPage() {
  return (
    <div className="pb-10 font-sans">
      {/* Hero Section */}
      <div className="pt-8 px-5 pb-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[10px] font-medium text-zinc-300 uppercase tracking-wider">Govt. Approved Vendor</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-4">
          Power Your Future <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">With Solar.</span>
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-[90%]">
          Premium rooftop solar solutions in North-East India. Claim huge subsidies and eliminate power bills permanently.
        </p>

        {/* Mega Subsidy Card (App-like Wallet Card) */}
        <div className="bg-gradient-to-br from-emerald-900/40 via-blue-900/20 to-[#030509] border border-white/10 rounded-[2rem] p-6 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <div className="absolute -top-10 -right-10 opacity-20 transform rotate-12 pointer-events-none">
            <Sun className="w-48 h-48 text-emerald-400" />
          </div>
          <div className="relative z-10">
            <p className="text-zinc-400 text-[10px] font-bold tracking-widest uppercase mb-1 flex items-center gap-2">
              <IndianRupee className="w-3 h-3 text-emerald-400" /> Limited Time
            </p>
            <div className="text-[2.5rem] font-display font-black text-white mb-1 tracking-tighter">₹1,30,000</div>
            <p className="text-emerald-300 text-xs mb-6 font-medium tracking-wide">Max Subsidy via PM Surya Ghar</p>
            <Link href="/contact" className="w-full bg-white hover:bg-zinc-200 text-black font-bold h-12 rounded-xl text-sm shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-[0.98] transition-all transform-gpu select-none flex items-center justify-center [-webkit-tap-highlight-color:transparent]">
              Claim Subsidy Now <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions (Grid) */}
      <div className="px-5 mb-10">
        <div className="grid grid-cols-4 gap-3 bg-white/[0.02] border border-white/5 rounded-[2rem] p-4">
          {[
            { icon: <Zap className="w-5 h-5 text-yellow-400" />, label: "Quote", id: "/contact" },
            { icon: <Grid className="w-5 h-5 text-blue-400" />, label: "Products", id: "/products" },
            { icon: <Award className="w-5 h-5 text-emerald-400" />, label: "Why Us", id: "/whyus" },
            { icon: <HelpCircle className="w-5 h-5 text-purple-400" />, label: "FAQ", id: "/faq" },
          ].map((action, i) => (
            <Link href={action.id} key={i} className="flex flex-col items-center justify-center gap-2.5 group active:scale-90 transition-transform transform-gpu cursor-pointer pt-1 select-none [-webkit-tap-highlight-color:transparent]">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center shadow-inner text-zinc-300 group-active:bg-white/10 transition-colors">
                {action.icon}
              </div>
              <span className="text-[10px] text-zinc-400 font-medium tracking-wide">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Government of India Initiative Section */}
      <div className="px-5 mb-14">
        <h2 className="font-display text-2xl font-bold text-white mb-2 leading-tight">
          Government of India <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-green-500">Initiative.</span>
        </h2>
        <h3 className="text-zinc-300 text-sm mb-6 leading-relaxed font-medium">
          A Solar Revolution is Happening in India.
        </h3>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
            <Image src="/Images/PM.jpg" alt="Hon'ble Prime Minister" width={200} height={200} className="w-full h-40 object-cover object-top opacity-90" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 pt-6">
              <p className="text-white text-[10px] leading-tight font-semibold drop-shadow-md">Hon&apos;ble Prime Minister <br /><span className="text-zinc-300 font-light">Narendra Modi</span></p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
            <Image src="/Images/CM.jpg" alt="Hon'ble Chief Minister" width={200} height={200} className="w-full h-40 object-cover object-top opacity-90" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 pt-6">
              <p className="text-white text-[10px] leading-tight font-semibold drop-shadow-md">Hon&apos;ble Chief Minister <br /><span className="text-zinc-300 font-light">Assam</span></p>
            </div>
          </div>
        </div>

        <h2 className="font-display text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-400" /> Scheme Benefits
        </h2>
        <div className="space-y-3">
          {[
            { title: "Direct Bank Transfer", desc: "Subsidy credited securely within 30 days.", icon: <IndianRupee className="w-4 h-4 text-blue-400" />, color: "bg-blue-500/10" },
            { title: "Free Electricity", desc: "Save up to ₹18,000 annually.", icon: <Sun className="w-4 h-4 text-yellow-400" />, color: "bg-yellow-500/10" },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 items-center">
              <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center shrink-0`}>
                {item.icon}
              </div>
              <div>
                <h4 className="text-white text-sm font-semibold mb-0.5">{item.title}</h4>
                <p className="text-zinc-400 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 mt-8 border-t border-white/5 pt-8">
        <h4 className="font-display text-zinc-500 text-[10px] uppercase tracking-widest mb-3">Questions? Call Directly</h4>
        <div className="flex flex-col gap-3">
          <CopyablePhone number="+91 8135971360" />
          <CopyablePhone number="+91 6003195639" />
        </div>
      </div>
    </div>
  );
}
