"use client";

import { Section } from "@/components/ui/section";
import { useLanguage } from "@/lib/languageContext";
import { ShieldCheck } from "lucide-react";

export function Trust() {
    const { t } = useLanguage();

    return (
        <Section id="trust" className="bg-primary/5 border-y border-primary/10">
            <div className="max-w-4xl mx-auto text-center space-y-6">
                <div className="inline-flex items-center justify-center p-3 bg-background rounded-full shadow-sm mb-4">
                    <ShieldCheck className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold tracking-tighter">
                    {t("Etibar və Şəffaflıq", "Trust & Transparency")}
                </h2>

                <div className="grid md:grid-cols-2 gap-8 text-left mt-8">
                    <div>
                        <h3 className="font-bold text-lg mb-2">{t("Məlumat Mənbələri", "Data Sources")}</h3>
                        <p className="text-muted-foreground">
                            {t(
                                "Qlobal peyk şəbəkələri (Sentinel, Landsat), yerli torpaq analizləri və iqlim stansiyaları.",
                                "Global satellite networks (Sentinel, Landsat), local soil analyses, and climate stations."
                            )}
                        </p>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-2">{t("Məhdudiyyətlər və Dəqiqlik", "Limitations & Accuracy")}</h3>
                        <p className="text-muted-foreground">
                            {t(
                                "Nəticələr yerüstü yoxlamalar və əlavə inteqrasiyalarla daha da dəqiqləşdirilir.",
                                "Results are further refined with ground truth checks and additional integrations."
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </Section>
    );
}
