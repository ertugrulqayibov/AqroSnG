"use client";

import { Section } from "@/components/ui/section";
import { useLanguage } from "@/lib/languageContext";
import { ChevronDown } from "lucide-react";

export function FAQ() {
    const { t } = useLanguage();

    const faqs = [
        {
            q: t("Bu platforma kimlər üçündür?", "Who is this platform for?"),
            a: t(
                "AqroSnG (AqroSeq + AqroGPT) fermerlər, aqronomlar, aqrobizneslər, banklar/sığorta qurumları və dövlət təşkilatları üçün nəzərdə tutulub.",
                "AqroSnG (AqroSeq + AqroGPT) is designed for farmers, agronomists, agribusinesses, banks/insurers, and government organizations."
            )
        },
        {
            q: t("AqroGPT Azərbaycan dilində işləyirmi?", "Does AqroGPT work in Azerbaijani?"),
            a: t(
                "Bəli. AqroGPT tam olaraq Azərbaycan dilində fəaliyyət göstərir.",
                "Yes. AqroGPT operates fully in the Azerbaijani language."
            )
        },
        {
            q: t("Tövsiyələr nə dərəcədə dəqiqdir?", "How accurate are the recommendations?"),
            a: t(
                "Biz qabaqcıl peyk məlumatları və iqlim modellərindən istifadə edirik. Dəqiqliyi artırmaq üçün yerində yoxlamalar və sahədən daxil edilən məlumatlar faydalıdır.",
                "We use advanced satellite data and climate models. On-site checks and field-provided inputs help improve accuracy."
            )
        },
        {
            q: t("Platformadan istifadə üçün internet lazımdırmı?", "Do I need internet access to use the platform?"),
            a: t(
                "Bəli, platformadan istifadə üçün internet bağlantısı tələb olunur.",
                "Yes, an internet connection is required to use the platform."
            )
        },
        {
            q: t("Qiymət necə müəyyən olunur?", "How is pricing determined?"),
            a: t(
                "Qiymətlər təsərrüfatın miqyası və tələb olunan xidmətlərə görə dəyişir. Dəqiq təklif üçün bizimlə əlaqə saxlayın.",
                "Pricing varies by farm size and the services you need. Contact us for a tailored quote."
            )
        },
        {
            q: t("Demo necə əldə edə bilərəm?", "How can I get a demo?"),
            a: t(
                "Səhifədəki \"Demo Tələb Et\" düyməsi ilə müraciət edin, komandamız sizinlə əlaqə saxlayacaq.",
                "Submit a request via the \"Request a Demo\" button, and our team will contact you."
            )
        },
        {
            q: t("Məlumat təhlükəsizliyi təmin olunurmu?", "Is data security ensured?"),
            a: t(
                "Bəli. Məlumat təhlükəsizliyi bizim üçün prioritetdir.",
                "Yes. Data security is a top priority for us."
            )
        },
        {
            q: t("Məhsul hansı mərhələdədir?", "What stage is the product in?"),
            a: t(
                "Məhsul aktiv inkişaf mərhələsindədir və ilkin tərəfdaşlarla işləyir.",
                "The product is under active development and is working with early partners."
            )
        },
    ];

    return (
        <Section id="faq">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl font-heading">
                    {t("Tez-tez Verilən Suallar", "Frequently Asked Questions")}
                </h2>
            </div>

            <div className="max-w-3xl mx-auto divide-y divide-border">
                {faqs.map((faq, i) => (
                    <details key={i} className="group py-4 cursor-pointer">
                        <summary className="flex items-center justify-between font-semibold list-none text-lg select-none">
                            {faq.q}
                            <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180 text-muted-foreground" />
                        </summary>
                        <p className="mt-4 text-muted-foreground leading-relaxed">
                            {faq.a}
                        </p>
                    </details>
                ))}
            </div>
        </Section>
    );
}
