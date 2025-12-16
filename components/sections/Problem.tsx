"use client";

import { Section } from "@/components/ui/section";
import { useLanguage } from "@/lib/languageContext";
import { AlertTriangle } from "lucide-react";

export function Problem() {
    const { t } = useLanguage();

    return (
        <Section className="bg-muted/50">
            <div className="flex flex-col items-center text-center space-y-8">
                <div className="inline-flex items-center justify-center p-3 bg-red-100 text-red-600 rounded-full mb-4">
                    <AlertTriangle size={32} />
                </div>

                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-foreground">
                    {t("Rəqəmsal Kənd Təsərrüfatına Keçid Vaxtıdır", "It's Time for the Transition to Digital Agriculture")}
                </h2>

                <div className="grid md:grid-cols-2 gap-12 items-center w-full max-w-4xl mt-8">
                    <div className="flex flex-col items-center p-8 bg-background rounded-2xl shadow-sm border">
                        <span className="text-6xl font-bold text-destructive mb-2">98%</span>
                        <p className="text-lg font-medium text-muted-foreground">
                            {t(
                                "Azərbaycanda kənd təsərrüfatı işçilərinin əksəriyyəti hələ də süni intellekt və ya peyk sistemlərindən istifadə etmir.",
                                "Approximately 98% of agricultural workers in Azerbaijan do not yet use AI or satellite-based systems."
                            )}
                        </p>
                    </div>

                    <div className="text-left space-y-4">
                        <p className="text-xl">
                            {t(
                                "Bu boşluq resurs itkisinə, məhsuldarlığın azalmasına və gözlənilməz iqlim risklərinə səbəb olur.",
                                "This gap leads to resource waste, reduced productivity, and unforeseen climate risks."
                            )}
                        </p>
                        <p className="text-xl font-semibold text-primary">
                            {t(
                                "AqroSnG bu problemi həll etmək üçün buradadır.",
                                "AqroSnG is here to bridge this gap."
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </Section>
    );
}
