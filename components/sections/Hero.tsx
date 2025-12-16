"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/languageContext";

export function Hero() {
    const { t } = useLanguage();

    const bullets = [
        t("Peyk + Torpaq + İqlim Məlumatları", "Satellite + Soil + Climate Data"),
        t("Yerli Dildə Süni İntellekt", "Local-language AI"),
        t("API + Veb + Mobil Çıxış", "API + Web + Mobile Access"),
    ];

    return (
        <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-to-b from-background to-muted/20">
            <div className="container px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
                    <div className="flex flex-col justify-center space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                                {t(
                                    "Azərbaycan Kənd Təsərrüfatı üçün Süni İntellekt Dəstəkli Gələcək",
                                    "AI-Powered Future for Azerbaijan Agriculture"
                                )}
                            </h1>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl">
                                {t(
                                    "Peyk məlumatları və yerli dildə AqroGPT ilə məhsuldarlığı artırın, riskləri azaldın və dəqiq qərarlar qəbul edin.",
                                    "Increase productivity, reduce risks, and make precise decisions with satellite data and local-language AqroGPT."
                                )}
                            </p>
                        </div>

                        <ul className="space-y-3">
                            {bullets.map((bullet, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                        <Check size={14} />
                                    </div>
                                    <span className="text-sm font-medium">{bullet}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="gap-2" asChild>
                                <Link href="#contact">
                                    {t("Demo Tələb Et", "Request a Demo")} <ArrowRight size={16} />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="#contact">
                                    {t("Tərəfdaşlıq / Satış", "Partnerships / Talk to Sales")}
                                </Link>
                            </Button>
                        </div>
                    </div>

                    <div className="relative mx-auto lg:ml-auto w-full max-w-[500px] lg:max-w-none aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 pointer-events-none" />
                        <Image
                            src="/hero.png"
                            alt="AqroSnG Satellite Analysis"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 right-0 -z-10 opacity-30 blur-3xl w-[50%] h-[50%] bg-gradient-to-bl from-primary to-secondary rounded-full transform translate-x-1/2 -translate-y-1/2" />
        </section>
    );
}
