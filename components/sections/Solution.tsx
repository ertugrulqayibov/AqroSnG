"use client";

import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/languageContext";
import { Scan, BrainCircuit } from "lucide-react";

export function Solution() {
    const { t } = useLanguage();

    return (
        <Section id="solution">
            <div className="text-center space-y-4 mb-16">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl font-heading">
                    {t("AqroSnG Platforması: Hərtərəfli Həll", "AqroSnG Platform: The Comprehensive Solution")}
                </h2>
                <p className="text-muted-foreground text-lg max-w-[800px] mx-auto">
                    {t(
                        "Fermerlərə, banklara və dövlət qurumlarına məlumatlara əsaslanan idarəetmə imkanı yaradır.",
                        "Enables farmers, banks, and government agencies to manage based on data."
                    )}
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {/* AqroSeq */}
                <Card className="border-primary/20 shadow-lg overflow-hidden">
                    <CardHeader>
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                            <Scan size={24} />
                        </div>
                        <CardTitle className="text-2xl font-heading">AqroSeq</CardTitle>
                        <CardDescription className="text-base">
                            {t("Dəqiq Seqmentasiya və Analiz", "Precision Segmentation & Analysis")}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                            {t(
                                "37-dən çox multispektral indeks və sahə sərhədlərinin avtomatik təyini. Peyk sorğularını sadə API çağırışlarına çevirir.",
                                "37+ multispectral indices and automatic field boundary detection. Converts satellite queries into simple API calls."
                            )}
                        </p>
                        {/* Product Demo Image */}
                        <div className="relative aspect-video rounded-lg overflow-hidden border bg-muted">
                            <Image
                                src="/aqroseq-demo.png"
                                alt={t("AqroSeq Peyk Analizi", "AqroSeq Satellite Analysis")}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* AqroGPT */}
                <Card className="border-secondary/20 shadow-lg overflow-hidden">
                    <CardHeader>
                        <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary mb-4">
                            <BrainCircuit size={24} />
                        </div>
                        <CardTitle className="text-2xl font-heading">AqroGPT</CardTitle>
                        <CardDescription className="text-base">
                            {t("Ağıllı Qərar Dəstəyi", "Smart Decision Support")}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                            {t(
                                "Azərbaycan dilində yerli LLM. Peyk, torpaq və iqlim məlumatlarını birləşdirərək qərarlar, risk siqnalları və proqnozlar verir.",
                                "Local LLM in Azerbaijani. Combines satellite, soil, and climate data to provide decisions, risk signals, and forecasts."
                            )}
                        </p>
                        {/* Product Demo Image */}
                        <div className="relative aspect-video rounded-lg overflow-hidden border bg-muted">
                            <Image
                                src="/aqrogpt-demo.png"
                                alt={t("AqroGPT Çat İnterfeysi", "AqroGPT Chat Interface")}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Field Boundary Detection Showcase */}
            <div className="mt-16 max-w-4xl mx-auto">
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold font-heading mb-2">
                        {t("Sahə Sərhədlərinin Avtomatik Təyini", "Automatic Field Boundary Detection")}
                    </h3>
                    <p className="text-muted-foreground">
                        {t(
                            "Peyk görüntülərindən sahə sərhədlərini dəqiqliklə müəyyən edir.",
                            "Precisely identifies field boundaries from satellite imagery."
                        )}
                    </p>
                </div>
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden border shadow-xl">
                    <Image
                        src="/field-boundary-demo.png"
                        alt={t("Sahə Sərhədləri", "Field Boundaries")}
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </Section>
    );
}
