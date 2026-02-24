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
        },
        {
            question: "What is the warranty on Solar Panels and Inverters?",
            answer: "IB Solar Panel offers 12 years product warranty and 30 years performance warranty.\nPahal Solar Panels offers 10 years product warranty and 27 years of performance warranty.\nEVVO AND V-SOLE Solar Inverters offers 8 years warranty."
        },
        {
            question: "What is covered under warranty?",
            answer: "Any defect which occurs due to manufacturing defect is covered under warranty. Any defects arising due to reasons like thunder storms, extreme high voltage supply, flood, normal wear and tear, rat bites, physical damage, electrical damages are not covered under warranty. For more details please refer to Warranty Manuals of manufacturers and Government guidelines on subsidy."
        },
        {
            question: "What brand of products do you provide?",
            answer: "We provide only MNRE empanelled companies materials which meets highest quality standards. Depending on stock availability we are providing solar panels of IB & Pahal brands. We are providing inverters of EVVO & V-Sole brands. All other materials provided are of top notch quality."
        },
        {
            question: "How much space is needed to install roof top solar?",
            answer: "Space needed to install roof top solar:\n1 KW – 100 sq ft\n2 KW – 200 sq ft\n3 KW – 300 sq ft"
        },
        {
            question: "How many units does a Solar Panel generate?",
            answer: "1 KW Solar Panel generates minimum 100 Units in 1 month.\nIn summers this can increase from 100 to 130 units per month.\n2KW, 3KW and above will increase proportionally."
        },
        {
            question: "Do I need a battery storage system?",
            answer: "No. This is an On Grid system which does not require any battery storage system. If you produce solar energy more than you consume it will automatically go to APDCL grid. If you produce less than demand then APDCL grid will directly provide extra electricity. There is no need and use of storage."
        },
        {
            question: "Will the Solar System work during power cuts?",
            answer: "No. Solar System will shut down during APDCL power outage. This is done keeping safety of lineman and other people and systems. If a lineman is working on the line and for his safety APDCL cut the power but Solar System provides power to the grid then lineman safety is compromised."
        },
        {
            question: "How is the Net Metering calculated?",
            answer: "Units supplied by consumer to APDCL will be deducted from units supplied by APDCL to consumer. This will be carry forwarded to subsequent month if unit supplied by consumer to GRID is more than unit supplied from GRID to consumer."
        },
        {
            question: "What kind of Solar Panels do you use?",
            answer: "We supply bifacial mono perc half cut PV panels. This is the latest technology which has more efficiency. These are Made in India panel in adherence to Government of India policies."
        },
        {
            question: "What is the system warranty?",
            answer: "The warranty of the system is for 5 years. If there is any fault in the system consumer will contact the vendor. Vendor will rectify the defect upto 5 years from the date of installation.\nSystem Warranty of 5 years is mandatory as per government rules. If any component of Solar System or supply of electricity is affected then the vendor has to rectify the connection or defective product upto 5 years. However product warranty is available only for the product as per product manufacturers warranty norms."
        },
        {
            question: "What if there is shadow on the panels?",
            answer: "Shadow free area are required for better performance of Solar System. In case of partial shadowing performance can be improved by installing Panel level optimiser or microinverter."
        },
        {
            question: "How much power is generated per day?",
            answer: "In summer or sunny days generation per kw per day vary from 4-5 kWh. In cloudy days 3-3.5 unit per kw per day."
        },
        {
            question: "How can I check my Solar Generation?",
            answer: "Inverters have a Data logger. Through which we can check Daily, Monthly, Yearly generation in our Mobile apps."
        },
        {
            question: "How often should panels be cleaned?",
            answer: "Panels should be cleaned two times in a month. This can be done by spraying water and using a wiper."
        },
        {
            question: "What is the lifespan of a Solar Installation?",
            answer: "Lifespan of a Solar Installation is 25 years."
        },
        {
            question: "Are Solar Panels waterproof?",
            answer: "Solar Panel is water proof so there is no effect of rain on it. Solar Inverters etc stay inside the house and is already protected. In case of lightning we already have lightning arrestors and earthing provided with the system. These will protect the system."
        },
        {
            question: "What to do if there is a fault in the system?",
            answer: "Any fault in the system will show in the mobile app. The screen shot of the same to be shared with us for fixing of fault. Our service team will assist in resolving the fault."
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
