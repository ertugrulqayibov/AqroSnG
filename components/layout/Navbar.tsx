"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { useLanguage } from "@/lib/languageContext";
import { cn } from "@/lib/utils";

import Image from "next/image";

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);
    const { t } = useLanguage();

    const navItems = [
        { name: t("Məhsul", "Product"), href: "#solution" },
        { name: t("Necə İşləyir", "How it Work"), href: "#how-it-works" },
        { name: t("İstifadə Halları", "Use Cases"), href: "#use-cases" },
        { name: t("API", "API"), href: "#api" },
        { name: t("Etibar", "Trust"), href: "#trust" },
        { name: t("Komanda", "Team"), href: "#team" },
        { name: t("Əlaqə", "Contact"), href: "#contact" },
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 font-bold text-xl text-primary">
                    <div className="relative w-10 h-10 overflow-hidden rounded-full border border-primary/10">
                        <Image
                            src="/logo.png"
                            alt="AqroSnG Logo"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <span className="font-heading tracking-tight">AqroSnG</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium hover:text-primary transition-colors"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <ModeToggle />
                    <LanguageToggle />
                    <Button size="sm" asChild>
                        <Link href="#contact">{t("Demo Tələb Et", "Request Demo")}</Link>
                    </Button>
                </nav>

                {/* Mobile menu toggle */}
                <div className="flex items-center gap-2 lg:hidden">
                    <ModeToggle />
                    <LanguageToggle />
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 text-foreground"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="lg:hidden border-t bg-background">
                    <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="text-sm font-medium py-2 hover:text-primary transition-colors"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Button className="w-full" asChild>
                            <Link href="#contact" onClick={() => setIsOpen(false)}>
                                {t("Demo Tələb Et", "Request Demo")}
                            </Link>
                        </Button>
                    </nav>
                </div>
            )}
        </header>
    );
}
