"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/languageContext";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2 } from "lucide-react";

export function LeadForm() {
    const { t } = useLanguage();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrors({});
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);
        const newErrors: Record<string, string> = {};

        // Validation
        if (!data.name || (data.name as string).length < 2) {
            newErrors.name = t("Bu sahə vacibdir (min 2 simvol).", "This field is required (min 2 chars).");
        }
        if (!data.surname || (data.surname as string).length < 2) {
            newErrors.surname = t("Bu sahə vacibdir.", "This field is required.");
        }
        // Phone is now required
        if (!data.phone || (data.phone as string).length < 9) {
            newErrors.phone = t("Düzgün telefon nömrəsi daxil edin.", "Please enter a valid phone number.");
        }
        // Email is optional, but if provided must be valid
        if (data.email && !(data.email as string).includes("@")) {
            newErrors.email = t("Düzgün e-poçt ünvanı daxil edin.", "Please enter a valid email address.");
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setLoading(false);
            return;
        }

        // Send form data to API
        try {
            const response = await fetch("/api/lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: data.name,
                    surname: data.surname,
                    phone: data.phone,
                    email: data.email || "",
                    role: data.role,
                }),
            });

            if (!response.ok) {
                console.error("Failed to submit lead");
            }
        } catch (error) {
            console.error("Lead submission error:", error);
        }

        setSuccess(true);
        setLoading(false);
    };

    if (success) {
        return (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400">
                    <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-bold text-green-800 dark:text-green-300">
                    {t("Təşəkkür edirik!", "Thank you!")}
                </h3>
                <p className="text-green-700 dark:text-green-400">
                    {t("Tezliklə sizinlə əlaqə saxlayacağıq.", "We'll contact you soon.")}
                </p>
                <Button onClick={() => setSuccess(false)} variant="outline" className="mt-4">
                    {t("Yeni Sorğu", "New Request")}
                </Button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 bg-card p-6 rounded-xl border shadow-lg">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                        {t("Ad", "Name")} <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        autoComplete="given-name"
                    />
                    {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="surname" className="text-sm font-medium">
                        {t("Soyad", "Surname")} <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="surname"
                        name="surname"
                        type="text"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        autoComplete="family-name"
                    />
                    {errors.surname && <p className="text-xs text-red-500">{errors.surname}</p>}
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium">
                    {t("Telefon", "Phone")} <span className="text-red-500">*</span>
                </label>
                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+994 XX XXX XX XX"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    autoComplete="tel"
                />
                {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                    {t("E-poçt", "Email")} <span className="text-muted-foreground text-xs">({t("İstəyə bağlı", "Optional")})</span>
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    autoComplete="email"
                />
                {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
            </div>

            <div className="space-y-2">
                <label htmlFor="role" className="text-sm font-medium">
                    {t("Mən kiməm:", "I am a:")}
                </label>
                <select
                    id="role"
                    name="role"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <option value="Farmer">{t("Fermer/Aqronom", "Farmer/Agronomist")}</option>
                    <option value="Agribusiness">{t("Aqrobiznes", "Agribusiness")}</option>
                    <option value="Bank">{t("Bank/Sığortaçı", "Bank/Insurer")}</option>
                    <option value="Government">{t("Dövlət Qurumu", "Government Agency")}</option>
                    <option value="Other">{t("Digər", "Other")}</option>
                </select>
            </div>

            <p className="text-xs text-muted-foreground">
                {t("Məlumatlarınız qorunur.", "Your data is protected.")}
            </p>

            <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {t("Göndərilir...", "Sending...")}
                    </>
                ) : (
                    t("Demo Tələb Et", "Request a Demo")
                )}
            </Button>
        </form>
    );
}
