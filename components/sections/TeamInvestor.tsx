"use client";

import { Section } from "@/components/ui/section";
import { useLanguage } from "@/lib/languageContext";
import { User } from "lucide-react";

export function TeamInvestor() {
    const { t } = useLanguage();

    const teamMembers = [
        {
            name: t("Ərtuğrul Qayıbov", "Artughrul Gayibov"),
            role: t("Layihə Rəhbəri", "Project Lead"),
        },
        {
            name: t("Prof. Vaqif Qasımov", "Prof. Vagif Gasimov"),
            role: t("Məhsul İnkişafı Meneceri", "Product Development Manager"),
        },
        {
            name: t("Nihad Həsənli", "Nihad Hasanli"),
            role: t("Satış Meneceri", "Sales Manager"),
        },
    ];

    return (
        <Section id="team" className="bg-muted/30">
            {/* Team */}
            <div className="mb-20">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter md:text-4xl mb-4 font-heading">
                        {t("Komanda", "Team")}
                    </h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {teamMembers.map((member, i) => (
                        <div key={i} className="flex flex-col items-center text-center space-y-3">
                            <div className="w-24 h-24 rounded-full bg-card border-2 border-primary/20 flex items-center justify-center">
                                <User size={40} className="text-muted-foreground" />
                            </div>
                            <h3 className="font-bold text-lg">{member.name}</h3>
                            <p className="text-sm text-primary font-medium">{member.role}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Investor Snapshot */}
            <div id="investor" className="max-w-4xl mx-auto bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 font-heading">
                    {t("İnvestorlar Üçün", "For Investors")}
                </h2>
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                    <div>
                        <span className="block text-4xl font-bold mb-2">72,000 AZN</span>
                        <span className="text-primary-foreground/80">{t("2.5% Pay", "2.5% Equity")}</span>
                    </div>
                    <div className="h-px w-full md:w-px md:h-16 bg-primary-foreground/30" />
                    <div className="text-left max-w-sm">
                        <p className="font-medium mb-1">{t("Məqsəd:", "Goal:")}</p>
                        <p className="text-sm opacity-90">
                            {t(
                                "Məhsulun miqyaslanması, məlumat tərəfdaşlıqları və bazara çıxış.",
                                "Product scaling, data partnerships, go-to-market."
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </Section>
    );
}
