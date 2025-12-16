"use client";

import { Section } from "@/components/ui/section";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/languageContext";
import { Droplets, TrendingDown, Activity, AlertCircle, Map, Landmark } from "lucide-react";

export function UseCases() {
    const { t } = useLanguage();

    const cases = [
        {
            icon: <Droplets className="w-6 h-6 text-blue-500" />,
            title: t("Suvarma Vaxtı", "Irrigation Timing"),
            desc: t("Su ehtiyatlarından səmərəli istifadəyə dəstək.", "Supports efficient use of water resources."),
        },
        {
            icon: <TrendingDown className="w-6 h-6 text-red-500" />,
            title: t("Məhsul Riski", "Yield Risk"),
            desc: t("Potensial itkiləri əvvəlcədən proqnozlaşdırın.", "Forecast potential losses in advance."),
        },
        {
            icon: <Activity className="w-6 h-6 text-green-500" />,
            title: t("Məhsul Sağlamlığı", "Crop Health"),
            desc: t("Bitki inkişafını davamlı izləyin.", "Continuously monitor plant development."),
        },
        {
            icon: <AlertCircle className="w-6 h-6 text-orange-500" />,
            title: t("Erkən Stress", "Early Stress"),
            desc: t("Xəstəlik və quraqlıq əlamətlərini tez aşkarlayın.", "Quickly detect signs of disease and drought."),
        },
        {
            icon: <Map className="w-6 h-6 text-purple-500" />,
            title: t("Sahə Sərhədləri", "Field Boundaries"),
            desc: t("Əkin sahələrini dəqiqliklə xəritələşdirin.", "Accurately map planting areas."),
        },
        {
            icon: <Landmark className="w-6 h-6 text-gray-500" />,
            title: t("Kredit/Sığorta", "Loan/Insurance"),
            desc: t("Maliyyə qərarları üçün obyektiv məlumat.", "Objective data for financial decisions."),
        },
    ];

    return (
        <Section id="use-cases">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl mb-4">
                    {t("İstifadə Halları", "Use Cases")}
                </h2>
                <p className="text-muted-foreground">{t("Geniş tətbiq sahələri", "Wide range of applications")}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {cases.map((item, i) => (
                    <Card key={i} className="hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center gap-4 pb-2">
                            <div className="p-2 bg-muted rounded-lg">
                                {item.icon}
                            </div>
                            <CardTitle className="text-lg">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
