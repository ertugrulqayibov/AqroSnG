"use client";

import { Section } from "@/components/ui/section";
import { useLanguage } from "@/lib/languageContext";
import { Button } from "@/components/ui/button";
import { Code2, ArrowRight } from "lucide-react";
import Link from "next/link";

export function APISection() {
    const { t } = useLanguage();

    const codeSnippet = `{
  "region": "Aze_Ganja_04",
  "crop_type": "wheat",
  "analysis": ["ndvi", "ndwi", "soil_moisture"],
  "response_format": "json"
}`;

    return (
        <Section id="api">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                        <Code2 size={16} /> Developer Friendly
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                        {t("Tərtibatçılar üçün API", "API for Developers")}
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        {t(
                            "Mürəkkəb peyk sorğularını sadə REST çağırışlarına çevirin. İnteqrasiya asan və sürətlidir.",
                            "Turn complex satellite queries into simple REST calls. Integration is easy and fast."
                        )}
                    </p>
                    <Button variant="outline" className="gap-2" asChild>
                        <Link href="#contact">
                            {t("API Sənədləri", "API Docs")} <ArrowRight size={16} />
                        </Link>
                    </Button>
                </div>

                <div className="relative rounded-lg overflow-hidden bg-slate-900 border border-slate-700 shadow-2xl">
                    <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 border-b border-slate-700">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="ml-2 text-xs text-slate-400 font-mono">POST /api/v1/analyze</span>
                    </div>
                    <div className="p-6 overflow-x-auto">
                        <pre className="font-mono text-sm text-blue-400">
                            <code>{codeSnippet}</code>
                        </pre>
                    </div>
                    <div className="absolute top-4 right-4 text-xs text-slate-500 font-mono">
                        {t("Nümunə Sorğu", "Sample Request")}
                    </div>
                </div>
            </div>
        </Section>
    );
}
