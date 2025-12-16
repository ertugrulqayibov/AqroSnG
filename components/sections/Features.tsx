"use client";

import { Section } from "@/components/ui/section";
import { useLanguage } from "@/lib/languageContext";
import { CheckCircle2 } from "lucide-react";

export function Features() {
    const { t } = useLanguage();

    const groups = [
        {
            title: "AqroSeq",
            items: [
                t("Multispektral Analiz (37+ İndeks)", "Multispectral Analysis (37+ Indices)"),
                t("Avtomatik Sahə Seçimi", "Automatic Field Detection"),
                t("Peyk Məlumatlarının Emalı", "Satellite Data Processing"),
            ],
        },
        {
            title: "AqroGPT",
            items: [
                t("Azərbaycan Dilində Dəstək", "Support in Azerbaijani"),
                t("Risk Proqnozları", "Risk Forecasts"),
                t("İqlim və Torpaq İnteqrasiyası", "Climate and Soil Integration"),
            ],
        },
        {
            title: t("Platforma", "Platform"),
            items: [
                "REST API",
                t("Veb İdarəetmə Paneli", "Web Dashboard"),
                t("Mobil Tətbiq", "Mobile App"),
                t("Çatbot İnterfeysi", "Chatbot Interface"),
            ],
        },
    ];

    return (
        <Section id="features" className="bg-muted/50">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl mb-4">
                    {t("Funksionallıq", "Features")}
                </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {groups.map((group, i) => (
                    <div key={i} className="bg-background rounded-xl p-8 shadow-sm border">
                        <h3 className="text-xl font-bold mb-6 text-primary">{group.title}</h3>
                        <ul className="space-y-4">
                            {group.items.map((item, j) => (
                                <li key={j} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                                    <span className="text-sm font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    );
}
