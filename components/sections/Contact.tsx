"use client";

import { Section } from "@/components/ui/section";
import { useLanguage } from "@/lib/languageContext";
import { LeadForm } from "@/components/forms/LeadForm";

export function Contact() {
    const { t } = useLanguage();

    return (
        <Section id="contact" className="bg-gradient-to-br from-primary/10 to-secondary/10">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <div className="space-y-6">
                    <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">
                        {t("Bizimlə Əlaqə Saxlayın", "Contact Us")}
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        {t(
                            "Sualınız var və ya əməkdaşlıq etmək istəyirsiniz? Formu doldurun və gələcəyin kənd təsərrüfatına qoşulun.",
                            "Have a question or want to partner? Fill out the form and join the future of agriculture."
                        )}
                    </p>
                    <div className="space-y-4 pt-4">
                        <div className="p-4 bg-background/50 rounded-lg border">
                            <h4 className="font-semibold">{t("Satış Şöbəsi", "Sales Department")}</h4>
                            <p className="text-sm text-muted-foreground">sales@aqrosng.az</p>
                        </div>
                        <div className="p-4 bg-background/50 rounded-lg border">
                            <h4 className="font-semibold">{t("Tərəfdaşlıq", "Partnerships")}</h4>
                            <p className="text-sm text-muted-foreground">partners@aqrosng.az</p>
                        </div>
                    </div>
                </div>

                <div className="w-full max-w-md mx-auto lg:ml-auto">
                    <LeadForm />
                </div>
            </div>
        </Section>
    );
}
