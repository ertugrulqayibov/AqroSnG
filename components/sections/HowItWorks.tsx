"use client";

import { Section } from "@/components/ui/section";
import { useLanguage } from "@/lib/languageContext";
import { ArrowRight, Satellite, Database, Cpu, Smartphone, TrendingUp } from "lucide-react";

export function HowItWorks() {
    const { t } = useLanguage();

    const steps = [
        {
            icon: <Satellite className="w-8 h-8 text-secondary" />,
            title: t("Məlumat", "Data"),
            desc: t("Peyk, Torpaq, İqlim", "Satellite, Soil, Climate"),
        },
        {
            icon: <Database className="w-8 h-8 text-secondary" />,
            title: "AqroSeq",
            desc: t("Analiz və Seqmentasiya", "Analysis & Segmentation"),
        },
        {
            icon: <Cpu className="w-8 h-8 text-primary" />,
            title: "AqroGPT",
            desc: t("Qərar və Proqnoz", "Decision & Forecast"),
        },
        {
            icon: <Smartphone className="w-8 h-8 text-primary" />,
            title: t("İnterfeys", "Interface"),
            desc: "Web, Mobile, API",
        },
        {
            icon: <TrendingUp className="w-8 h-8 text-green-600" />,
            title: t("Nəticə", "Outcome"),
            desc: t("Məhsuldarlıq və Gəlir", "Productivity & Profit"),
        },
    ];

    return (
        <Section id="how-it-works" className="bg-muted/30">
            <div className="text-center mb-16 space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-foreground">
                    {t("İş Prosesi", "How It Works")}
                </h2>
                <p className="text-muted-foreground text-lg">
                    {t(
                        "Məlumat layından real nəticələrə qədər tam avtomatlaşdırılmış axın.",
                        "Fully automated flow from data layer to real results."
                    )}
                </p>
            </div>

            {/* Pipeline Visualization */}
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 max-w-6xl mx-auto px-4">
                {steps.map((step, index) => (
                    <div key={index} className="flex flex-col md:flex-row items-center w-full md:w-auto relative z-10">
                        <div className="flex flex-col items-center bg-background border p-6 rounded-xl shadow-sm w-48 h-48 justify-center text-center space-y-3 z-10 transition-transform hover:scale-105">
                            <div className="p-3 bg-muted rounded-full">{step.icon}</div>
                            <h3 className="font-bold text-lg">{step.title}</h3>
                            <p className="text-sm text-muted-foreground">{step.desc}</p>
                        </div>

                        {index < steps.length - 1 && (
                            <div className="hidden md:flex items-center justify-center w-full px-4 text-muted-foreground/30 absolute left-1/2 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                <ArrowRight size={32} />
                                {/* Visual connector line handled by alignment or absolute positioning? 
                     Actually standard flow is better. Let's keep it simple with flex gap. */}
                            </div>
                        )}
                        {/* Mobile Arrow */}
                        {index < steps.length - 1 && (
                            <div className="md:hidden py-4 text-muted-foreground/30">
                                <ArrowRight size={32} className="rotate-90" />
                            </div>
                        )}
                    </div>
                ))}

                {/* Connector Line behind (Desktop) */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 -z-0" />
            </div>

            {/* User Walkthroughs (Mini Cards) */}
            <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto">
                <div className="p-6 bg-background rounded-lg border shadow-sm">
                    <h4 className="font-bold mb-2 text-primary">{t("Fermer Üçün", "For Farmer")}</h4>
                    <p className="text-sm text-muted-foreground">
                        {t(
                            "Sahənin vəziyyətini izləyin və suvarma vaxtı barədə dəqiq tövsiyələr alın.",
                            "Monitor field status and get precise irrigation timing recommendations."
                        )}
                    </p>
                </div>
                <div className="p-6 bg-background rounded-lg border shadow-sm">
                    <h4 className="font-bold mb-2 text-secondary">{t("Bank/Sığortaçı", "Bank/Insurer")}</h4>
                    <p className="text-sm text-muted-foreground">
                        {t(
                            "Kredit riskini qiymətləndirmək üçün tarixi məhsuldarlıq məlumatlarına baxın.",
                            "View historical yield data to assess credit risk."
                        )}
                    </p>
                </div>
                <div className="p-6 bg-background rounded-lg border shadow-sm">
                    <h4 className="font-bold mb-2 text-foreground">{t("Dövlət Üçün", "For Government")}</h4>
                    <p className="text-sm text-muted-foreground">
                        {t(
                            "Regional məhsul proqnozlarını izləyin və strateji planlama edin.",
                            "Monitor regional crop forecasts and perform strategic planning."
                        )}
                    </p>
                </div>
            </div>
        </Section>
    );
}
