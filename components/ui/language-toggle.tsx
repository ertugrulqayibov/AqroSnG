"use client";

import { Button } from "./button";
import { useLanguage } from "@/lib/languageContext";

export function LanguageToggle() {
    const { language, setLanguage } = useLanguage();

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={() => setLanguage(language === "az" ? "en" : "az")}
            className="font-semibold w-12"
            aria-label={language === "az" ? "Switch to English" : "Azərbaycan dilinə keç"}
        >
            {language === "az" ? "EN" : "AZ"}
        </Button>
    );
}
