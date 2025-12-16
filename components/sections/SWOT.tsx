"use client";

import { Section } from "@/components/ui/section";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/languageContext";

export function SWOT() {
    const { t } = useLanguage();

    const data = [
        { type: t("Güclü Tərəf", "Strength"), color: "text-green-600", bg: "bg-green-100", title: t("Dəqiq Analitika", "Precise Analytics"), desc: t("Dəqiq peyk analitikası + yerli dildə süni intellekt dəstəyi.", "Precise satellite analytics + local-language AI support.") },
        { type: t("İmkan", "Opportunity"), color: "text-blue-600", bg: "bg-blue-100", title: t("Bazar Potensialı", "Market Potential"), desc: t("Böyük rəqəmsallaşmamış bazar + dövlət/maliyyə tərəfdaşlıqları.", "Large non-digital market + government/finance partnerships.") },
        { type: t("Zəif Tərəf", "Weakness"), color: "text-orange-600", bg: "bg-orange-100", title: t("Məlumat Asılılığı", "Data Dependency"), desc: t("Məlumat asılılığı + aşağı rəqəmsal qəbul səviyyəsi.", "Data dependency + low digital adoption.") },
        { type: t("Təhlükə", "Threat"), color: "text-red-600", bg: "bg-red-100", title: t("Uzun Dövrlər", "Long Cycles"), desc: t("Uzun B2G dövrləri + qlobal rəqabət.", "Long B2G cycles + global competition.") },
    ];

    return (
        <Section id="swot">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                    {t("Bazarın Analizi", "Market Analysis")}
                </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {data.map((item, i) => (
                    <Card key={i} className="border shadow-sm">
                        <CardHeader>
                            <div className={`w-fit px-3 py-1 rounded-full text-xs font-bold mb-2 ${item.bg} ${item.color}`}>
                                {item.type}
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
