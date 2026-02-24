"use client";

import { FileText } from "lucide-react";
import { FAQItem } from "@/components/ui/FAQItem";

export default function FAQPage() {
    const faqs = [
        {
            question: "Is Roof Top Solar fully free?",
            answer: "It is not fully free but there is a very huge amount of subsidy provided by the Government of India. There is subsidy from central and state government after installation."
        },
        {
            question: "How much is the Subsidy?",
            answer: "Assam Central Govt Subsidy: 1 KW – Rs 33000, 2KW – 66000, 3KW & Above – 85800.\nState Govt Subsidy: 1KW - Rs 15000, 2KW – 30000, 3KW & Above – 45000.\nTotal: 1KW - 48000, 2KW - 96000, 3KW & above - 130800."
        },
        {
            question: "How to get Central Subsidy?",
            answer: "Step 1: Register in Portal\nStep 2: Select KW capacity & Vendor.\nStep 3: Vendor installs & submits report.\nStep 4: Central Govt submits Subsidy directly in your bank account (15-30 days)."
        },
        {
            question: "How to get State Subsidy?",
            answer: "There is no extra document submission or paper work needed to get State Subsidy. After Central Government Subsidy payment State Government will pay on its own directly."
        }
    ];

    return (
        <div className="pt-6 px-5 pb-10">
            <h2 className="font-display text-2xl font-bold text-white mb-2 flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-400" /> Common Questions
            </h2>
            <p className="text-zinc-400 text-sm mb-6">Explore detailed answers about PM Surya Ghar subsidies and how to get them processed.</p>

            <div className="space-y-4">
                {faqs.map((faq, i) => (
                    <FAQItem key={i} question={faq.question} answer={faq.answer} />
                ))}
            </div>
        </div>
    );
}
