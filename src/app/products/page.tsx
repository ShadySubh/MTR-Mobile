"use client";

import Image from "next/image";
import Link from "next/link";
import { Grid, Home as HomeIcon, Building2, Droplets, Hammer, Sprout, ShieldCheck, Wrench, Battery, ArrowRight } from "lucide-react";

export default function ProductsPage() {
    const products = [
        {
            title: "Home Solar Systems",
            icon: <HomeIcon className="w-5 h-5 text-white" />,
            color: "bg-blue-500",
            desc: "Stop paying high electricity bills with complete rooftop solar solutions for your home. Get massive government subsidies and reduce your carbon footprint while enjoying uninterrupted power.",
            image: "/Images/Products/home_solar_systems.jpg"
        },
        {
            title: "Commercial Solar Setup",
            icon: <Building2 className="w-5 h-5 text-white" />,
            color: "bg-emerald-500",
            desc: "Powerful solar panels and sturdy inverters to run your business efficiently. Maximize your roof space to drastically cut operational costs and improve your company's green credentials.",
            image: "/Images/Products/commercial_solar.jpg"
        },
        {
            title: "Solar Water Pumps",
            icon: <Droplets className="w-5 h-5 text-white" />,
            color: "bg-cyan-500",
            desc: "Reliable solar pumps for farming and easy irrigation without relying on the unpredictable local power grid. Reduce diesel costs to zero with highly efficient submersible and surface pumps perfectly calibrated to complex agriculture needs.",
            image: "/Images/Products/solar_pumps.jpg"
        },
        {
            title: "Steel Structures",
            icon: <Hammer className="w-5 h-5 text-white" />,
            color: "bg-zinc-500",
            desc: "Strong, high-quality pre-fabricated steel structures, customized rooftop frames, and industrial sheds. We engineer robust foundational infrastructures meant to withstand severe weather, securely mounting expensive solar assets with precision.",
            image: "/Images/Products/steel-structures.jpg"
        },
        {
            title: "Green & Poly Houses",
            icon: <Sprout className="w-5 h-5 text-white" />,
            color: "bg-green-500",
            desc: "Modern greenhouses to protect crops from severe weather, maximize yield, and boost overall agricultural output. Custom designed for local climates guaranteeing optimal UV penetration and temperature retention.",
            image: "/Images/Products/green_and_poly_houses.jpg"
        },
        {
            title: "Irrigation Pipes",
            icon: <ShieldCheck className="w-5 h-5 text-white" />,
            color: "bg-blue-400",
            desc: "Durable plumbing and high-quality piping solutions ranging from sprinkler systems to extensive drip irrigation networks. Heavy-duty PVC ensuring maximum water delivery with minimal leakage.",
            image: "/Images/Products/irrigation_pipes.jpg"
        },
        {
            title: "Construction Supplies",
            icon: <Wrench className="w-5 h-5 text-white" />,
            color: "bg-orange-500",
            desc: "Wide range of high-quality machinery, construction equipment, and reliable inputs for your heavy structural or building projects. Designed for tough rugged use by professional contractors.",
            image: "/Images/Products/construction_supplies.jpg"
        },
        {
            title: "Solar Batteries",
            icon: <Battery className="w-5 h-5 text-white" />,
            color: "bg-purple-500",
            desc: "Individual premium solar panels, heavy-duty backup batteries, and high-efficiency hybrid inverters for highly customized, standalone energy storage needs and emergency backups.",
            image: "/Images/Products/solar_batteries.jpg"
        }
    ];

    return (
        <div className="pt-6 px-5 pb-10">
            <h2 className="font-display text-2xl font-bold text-white mb-2 flex items-center gap-2">
                <Grid className="w-5 h-5 text-blue-400" /> What We Build
            </h2>
            <p className="text-zinc-400 text-sm mb-6">Explore our premium solar and construction solutions tailored for your specific power needs.</p>

            <div className="flex flex-col gap-6">
                {products.map((product, idx) => (
                    <div key={idx} className="group relative rounded-[2rem] overflow-hidden border border-white/10 bg-[#0a0a0a]">
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10 pointer-events-none"></div>
                        <Image src={product.image} alt={product.title} width={400} height={350} className="w-full min-h-[320px] object-cover opacity-80" />
                        <div className="absolute inset-x-0 bottom-0 z-20 p-5 flex flex-col">
                            <div className="flex items-center gap-2 mb-3">
                                <div className={`p-1.5 rounded-lg ${product.color} shadow-lg`}>{product.icon}</div>
                                <h3 className="font-display font-bold text-xl text-white">{product.title}</h3>
                            </div>
                            <p className="text-zinc-300 text-xs leading-relaxed pr-2 mb-5 line-clamp-3">{product.desc}</p>

                            <Link href="/contact" className="flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 border border-white/10 text-white font-medium h-12 rounded-xl text-sm active:scale-[0.98] transition-all transform-gpu select-none [-webkit-tap-highlight-color:transparent] backdrop-blur-md">
                                Inquire Now <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
