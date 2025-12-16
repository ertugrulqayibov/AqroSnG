"use client";


import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/lib/languageContext";

export function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-muted text-muted-foreground py-12 border-t">
            <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                    <Link href="/" className="flex items-center gap-3 font-bold text-xl text-foreground">
                        <div className="relative w-8 h-8 overflow-hidden rounded-full border border-primary/20">
                            <Image
                                src="/logo.png"
                                alt="AqroSnG Logo"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="font-heading tracking-tight">AqroSnG</span>
                    </Link>
                    <p className="text-sm">
                        {t(
                            "Azərbaycan kənd təsərrüfatı üçün peyk və süni intellekt həlləri.",
                            "Satellite and AI solutions for Azerbaijan agriculture."
                        )}
                    </p>
                </div>

                {/* Links */}
                <div>
                    <h3 className="font-semibold mb-4 text-foreground">{t("Şirkət", "Company")}</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="#team" className="hover:text-primary">{t("Komanda", "Team")}</Link></li>
                        <li><Link href="#contact" className="hover:text-primary">{t("Əlaqə", "Contact")}</Link></li>
                        <li><Link href="#investor" className="hover:text-primary">{t("İnvestorlar", "Investors")}</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4 text-foreground">{t("Məhsul", "Product")}</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="#solution" className="hover:text-primary">AqroSeq</Link></li>
                        <li><Link href="#solution" className="hover:text-primary">AqroGPT</Link></li>
                        <li><Link href="#api" className="hover:text-primary">API</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4 text-foreground">{t("Ünvan", "Address")}</h3>
                    <p className="text-sm">Baku, Azerbaijan</p>
                    <p className="text-sm">+994 50 640 73 70</p>
                    <p className="text-sm">info@aqrosng.az</p>
                </div>
            </div>
            <div className="container mx-auto px-4 md:px-6 mt-8 pt-8 border-t border-border text-center text-sm">
                &copy; {new Date().getFullYear()} AqroSnG. {t("Bütün hüquqlar qorunur.", "All rights reserved.")}
            </div>
        </footer>
    );
}
