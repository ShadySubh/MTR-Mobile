"use client";

import Link from "next/link";
import Image from "next/image";
import { Sun, Zap, ArrowRight, ShieldCheck, IndianRupee, Grid, Award, HelpCircle, CheckCircle2, Settings, Star, Leaf, Phone, Factory, TreePine } from "lucide-react";
import { FAQItem } from "@/components/ui/FAQItem";

export default function LandingPage() {
  return (
    <div className="pb-10 font-sans">
      {/* Ambient Background Glow */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-emerald-900/20 via-blue-900/10 to-transparent pointer-events-none -z-10 blur-3xl"></div>

      {/* Hero Section */}
      <div className="pt-8 px-5 pb-10 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md mb-6 shadow-sm">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">Govt. Approved Vendor</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.05] mb-5">
          Power Your Future <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400">With Solar.</span>
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-[90%] font-medium">
          Premium rooftop solar solutions in North-East India. Claim huge subsidies and eliminate power bills permanently.
        </p>

        {/* Mega Subsidy Card (App-like Wallet Card) */}
        <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[24px] p-6 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          {/* Internal Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>

          <div className="absolute -top-8 -right-8 opacity-10 transform rotate-12 pointer-events-none">
            <Sun className="w-40 h-40 text-emerald-400" />
          </div>
          <div className="relative z-10">
            <p className="text-zinc-400 text-[10px] font-bold tracking-widest uppercase mb-1.5 flex items-center gap-2">
              <IndianRupee className="w-3.5 h-3.5 text-emerald-400" /> Limited Time
            </p>
            <div className="text-[2.75rem] font-display font-black text-white mb-0.5 tracking-tighter drop-shadow-sm">₹1,30,000</div>
            <p className="text-emerald-300/90 text-[11px] mb-6 font-semibold tracking-wide uppercase">Max Subsidy via PM Surya Ghar</p>
            <Link href="/contact" className="w-full bg-white hover:bg-zinc-200 text-black font-extrabold h-12 rounded-[14px] text-sm shadow-[0_4px_14px_rgba(255,255,255,0.25)] active:scale-[0.98] transition-all transform-gpu select-none flex items-center justify-center [-webkit-tap-highlight-color:transparent]">
              Claim Subsidy Now <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>

        {/* Social Proof Banner */}
        <div className="mt-8 flex items-center justify-center gap-4 bg-white/[0.03] border border-white/10 py-4 px-6 rounded-[20px] backdrop-blur-xl relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-32 h-16 bg-blue-500/10 blur-2xl pointer-events-none"></div>
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-[#090b14] bg-zinc-800 flex items-center justify-center overflow-hidden">
                <Image src={`/Images/Trusted_Homes/${i}.jpg`} width={32} height={32} alt="Trusted Home" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />)}
            </div>
            <p className="text-zinc-400 text-[10px] font-medium mt-0.5">Trusted by 500+ homes</p>
          </div>
        </div>
      </div>

      {/* Quick Actions (Grid) */}
      <div className="px-5 mb-12">
        <div className="grid grid-cols-4 gap-3 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[24px] p-4 shadow-lg">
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
      <div className="px-5 mb-16">
        <h2 className="font-display text-2xl font-extrabold text-white mb-2 leading-tight tracking-[-0.02em]">
          Government of India <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-green-500">Initiative.</span>
        </h2>
        <h3 className="text-zinc-400 text-sm mb-6 leading-relaxed font-medium pr-4">
          Join the Pradhan Mantri Surya Ghar Muft Bijli Yojana and be a part of India&apos;s Solar Revolution.
        </h3>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="relative rounded-[20px] overflow-hidden border border-white/10 bg-white/[0.03] shadow-lg">
            <Image src="/Images/PM.jpg" alt="Hon'ble Prime Minister" width={200} height={200} className="w-full h-40 object-cover object-top opacity-90" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#030509] via-[#030509]/80 to-transparent p-3 pt-8">
              <p className="text-white text-[10px] leading-tight font-bold drop-shadow-md">Hon&apos;ble Prime Minister <br /><span className="text-zinc-300 font-medium">Narendra Modi</span></p>
            </div>
          </div>
          <div className="relative rounded-[20px] overflow-hidden border border-white/10 bg-white/[0.03] shadow-lg">
            <Image src="/Images/CM.jpg" alt="Hon'ble Chief Minister" width={200} height={200} className="w-full h-40 object-cover object-top opacity-90" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#030509] via-[#030509]/80 to-transparent p-3 pt-8">
              <p className="text-white text-[10px] leading-tight font-bold drop-shadow-md">Hon&apos;ble Chief Minister <br /><span className="text-zinc-300 font-medium">Assam</span></p>
            </div>
          </div>
        </div>

        <h2 className="font-display text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" /> Scheme Benefits
        </h2>
        <div className="space-y-3">
          {[
            { title: "Direct Bank Transfer", desc: "Subsidy credited securely within 30 days.", icon: <IndianRupee className="w-4 h-4 text-emerald-400" />, color: "bg-emerald-500/10 border-emerald-500/20" },
            { title: "Free Electricity", desc: "Save up to ₹18,000 annually.", icon: <Sun className="w-4 h-4 text-yellow-400" />, color: "bg-yellow-500/10 border-yellow-500/20" },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-[20px] bg-white/[0.03] backdrop-blur-xl border border-white/10 items-center shadow-sm">
              <div className={`w-10 h-10 rounded-[12px] border ${item.color} flex items-center justify-center shrink-0`}>
                {item.icon}
              </div>
              <div>
                <h4 className="text-white text-sm font-bold mb-0.5">{item.title}</h4>
                <p className="text-zinc-400 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Environmental Impact Section */}
      <div className="px-5 mb-16">
        <h2 className="font-display text-2xl font-extrabold text-white mb-2 flex items-center gap-2 tracking-[-0.02em]">
          <Leaf className="w-6 h-6 text-emerald-400" /> True Impact
        </h2>
        <p className="text-zinc-400 text-sm mb-6 pr-4">A single 3kV system over its 25-year lifespan does more than just save you money.</p>

        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[24px] overflow-hidden flex flex-col shadow-lg">
          {/* Grid/Coal Side */}
          <div className="p-6 bg-red-950/20 border-b border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform -translate-y-2 translate-x-4 transition-transform group-hover:scale-110 duration-700">
              <Factory className="w-32 h-32 text-red-500" />
            </div>
            <h3 className="text-red-400 text-[10px] font-bold uppercase tracking-widest mb-1.5 flex items-center gap-1.5"><Factory className="w-3.5 h-3.5" /> Grid Electricity</h3>
            <p className="text-zinc-300 text-sm leading-relaxed mb-6 max-w-[85%] relative z-10">Relying on state power grids for 25 years burns a staggering amount of fossil fuels.</p>
            <div className="flex gap-4 items-center">
              <div className="text-white text-4xl font-display font-black tracking-tighter drop-shadow-sm">43+ Tons</div>
              <div className="text-red-400/80 text-[10px] uppercase font-bold leading-tight border-l border-red-500/30 pl-3">Coal<br />Burned</div>
            </div>
          </div>

          {/* Solar Side */}
          <div className="p-6 bg-emerald-950/30 relative overflow-hidden group">
            <div className="absolute -bottom-4 right-0 opacity-10 pointer-events-none transform translate-x-3 transition-transform group-hover:scale-110 duration-700">
              <TreePine className="w-32 h-32 text-emerald-500" />
            </div>
            <h3 className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-1.5 drop-shadow-sm flex items-center gap-1.5"><Sun className="w-3.5 h-3.5" /> Rooftop Solar</h3>
            <p className="text-zinc-300 text-sm leading-relaxed mb-6 max-w-[85%] relative z-10">Going solar completely eliminates this carbon footprint, acting as a lung for the planet.</p>
            <div className="flex gap-4 items-center">
              <div className="text-white text-4xl font-display font-black tracking-tighter drop-shadow-sm">1,500+</div>
              <div className="text-emerald-400/80 text-[10px] uppercase font-bold leading-tight border-l border-emerald-500/30 pl-3">Trees<br />Planted</div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Step Process Section */}
      <div className="px-5 mb-16">
        <h2 className="font-display text-2xl font-extrabold text-white mb-2 flex items-center gap-2 tracking-[-0.02em]">
          <CheckCircle2 className="w-6 h-6 text-blue-400" /> Simple Process
        </h2>
        <p className="text-zinc-400 text-sm mb-8 pr-4">From requesting a quote to powering your home.</p>

        <div className="relative border-l-2 border-white/10 ml-4 space-y-8 pb-4">
          {[
            { step: "01", title: "Free Consultation", desc: "We analyze your roof & electricity bill to predict exact savings." },
            { step: "02", title: "Subsidy Approval", desc: "We handle 100% of the PM Surya Ghar government paperwork." },
            { step: "03", title: "Fast Installation", desc: "Premium panels installed by certified APDCL-approved engineers." },
            { step: "04", title: "Power Up", desc: "Your meter spins backwards. Say goodbye to heavy power bills!" },
          ].map((item, i) => (
            <div key={i} className="relative pl-6">
              <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-[#0a0a0a] border border-white/20 flex items-center justify-center text-[10px] font-bold text-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.15)]">
                {item.step}
              </div>
              <h3 className="text-white text-base font-semibold mb-1">{item.title}</h3>
              <p className="text-zinc-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="px-5 mb-16">
        <h2 className="font-display text-2xl font-extrabold text-white mb-2 flex items-center gap-2 tracking-[-0.02em]">
          <Award className="w-6 h-6 text-emerald-400" /> Why Choose MTR?
        </h2>
        <p className="text-zinc-400 text-sm mb-6 pr-4">Premium quality and end-to-end support for our customers.</p>

        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[24px] p-6 shadow-lg">
          <div className="space-y-6">
            {[
              { title: "High-Quality Product", desc: "Sourced from reputable manufacturers with 25+ years warranty on panels. Your investment is safe with our certified materials that endure harsh weather conditions.", icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" /> },
              { title: "Professional Installation", desc: "Safe, fast, and fully certified. Our engineers ensure your system is perfectly angled and wired, following all APDCL guidelines to guarantee zero risk and maximum efficiency.", icon: <Settings className="w-5 h-5 text-blue-400" /> },
              { title: "Easy Financing", desc: "Flexible low-interest loan options up to 90%. We partner with major banks via the Jan Samarth Portal to instantly subsidize your initial solar setup footprint.", icon: <IndianRupee className="w-5 h-5 text-indigo-400" /> },
            ].map((item, i) => (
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

      {/* 4 FAQs Section */}
      <div className="px-5 mb-16">
        <h2 className="font-display text-2xl font-extrabold text-white mb-4 flex items-center gap-2 tracking-[-0.02em]">
          <HelpCircle className="w-6 h-6 text-purple-400" /> Common Questions
        </h2>
        <div className="space-y-3">
          {[
            {
              question: "Is Roof Top Solar fully free?",
              answer: "It is not fully free but there is a very huge amount of subsidy provided by the Government of India. There is subsidy from central and state government after installation."
            },
            {
              question: "How much is the Subsidy?",
              answer: "Assam Central Govt Subsidy: 1 KW – Rs 33000, 2KW – 66000, 3KW & Above – 85800.\nState Govt Subsidy: 1KW - Rs 15000, 2KW – 30000, 3KW & Above – 45000.\nTotal: 1KW - 48000, 2KW - 96000, 3KW & above - 130800."
            },
            {
              question: "Space needed to install roof top solar?",
              answer: "1 KW – 100 sq ft\n2 KW – 200 sq ft\n3 KW – 300 sq ft"
            },
            {
              question: "Do I need a battery storage system?",
              answer: "No. This is an On Grid system which does not require any battery storage system. If you produce solar energy more than you consume it will automatically go to APDCL grid. If you produce less than demand then APDCL grid will directly provide extra electricity."
            }
          ].map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
        <div className="mt-5 text-center">
          <Link href="/faq" className="inline-flex items-center text-xs font-semibold text-zinc-400 hover:text-white transition-colors active:opacity-70">
            View All FAQs <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>
      </div>

      {/* Heavy CTA Section */}
      <div className="px-5 mb-8">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-900 rounded-[24px] p-8 text-center relative overflow-hidden shadow-[0_0_40px_rgba(37,99,235,0.2)] border border-white/10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[50px] rounded-full pointer-events-none mix-blend-overlay"></div>
          <Zap className="w-10 h-10 text-yellow-300 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(253,224,71,0.5)]" />
          <h2 className="font-display text-2xl font-bold text-white mb-3 tracking-tight">
            Ready to secure your energy future?
          </h2>
          <p className="text-blue-100 text-[13px] mb-8 leading-relaxed px-2 font-medium">
            Claim your Govt. Subsidy and protect your home against rising electricity rates today.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 w-full bg-white text-blue-900 hover:bg-zinc-100 font-black h-14 rounded-xl text-sm active:scale-[0.98] transition-all transform-gpu shadow-xl select-none [-webkit-tap-highlight-color:transparent]">
            Get Your Free Quote <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>

      {/* Phone CTA Card */}
      <div className="px-5 mt-4 mb-4">
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[24px] p-6 flex flex-col items-center justify-center text-center shadow-lg">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
            <Phone className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="font-display text-lg font-bold text-white mb-1">Still have questions?</h3>
          <p className="text-zinc-400 text-xs mb-6 px-4 leading-relaxed">Our solar experts are completely ready to help you figure out your power requirements.</p>
          <div className="flex flex-col gap-3 w-full">
            <a href="tel:+918135971360" className="flex items-center justify-center gap-2 w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium h-12 rounded-xl text-sm active:scale-[0.98] transition-all transform-gpu select-none [-webkit-tap-highlight-color:transparent]">
              <Phone className="w-3.5 h-3.5 text-emerald-400" /> +91 81359 71360
            </a>
            <a href="tel:+916003195639" className="flex items-center justify-center gap-2 w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium h-12 rounded-xl text-sm active:scale-[0.98] transition-all transform-gpu select-none [-webkit-tap-highlight-color:transparent]">
              <Phone className="w-3.5 h-3.5 text-emerald-400" /> +91 60031 95639
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
