"use client";

import Image from "next/image";
import { Section } from "@/components/ui/section";
import { useLanguage } from "@/lib/languageContext";
import { useState } from "react";

// Product images data
const productImages = [
    { src: "/images/FIG. azerbaijan RGB Composite.png", label: { az: "Azərbaycan RGB Kompozit", en: "Azerbaijan RGB Composite" } },
    { src: "/images/FIG. azerbaijan ndvi.png", label: { az: "Azərbaycan NDVI", en: "Azerbaijan NDVI" } },
    { src: "/images/FIG. azerbaijan ndwi.png", label: { az: "Azərbaycan NDWI", en: "Azerbaijan NDWI" } },
    { src: "/images/FIG. azerbaijan ndre.png", label: { az: "Azərbaycan NDRE", en: "Azerbaijan NDRE" } },
    { src: "/images/FIG. azerbaijan labeled parch.png", label: { az: "Etiketlənmiş Sahələr", en: "Labeled Parcels" } },
    { src: "/images/FIG. azerbaijan world cover.png", label: { az: "Dünya Örtüyü", en: "World Cover" } },
    { src: "/images/FIG. france ndvi.png", label: { az: "Fransa NDVI", en: "France NDVI" } },
    { src: "/images/FIG. france rgb comp.png", label: { az: "Fransa RGB", en: "France RGB" } },
];

// GIF animations data
const productGifs = [
    { src: "/gifs/temp_animation_Absheron_NDVI.gif", label: { az: "Abşeron NDVI Animasiyası", en: "Absheron NDVI Animation" } },
    { src: "/gifs/temp_animation_Absheron_True Color.gif", label: { az: "Abşeron Həqiqi Rəng", en: "Absheron True Color" } },
    { src: "/gifs/temp_animation_Shamakhi_NDVI.gif", label: { az: "Şamaxı NDVI Animasiyası", en: "Shamakhi NDVI Animation" } },
    { src: "/gifs/temp_animation_Shamakhi_True Color.gif", label: { az: "Şamaxı Həqiqi Rəng", en: "Shamakhi True Color" } },
];

export function ProductGallery() {
    const { t, language } = useLanguage();
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <Section id="gallery" className="bg-muted/30">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl font-heading mb-4">
                    {t("Məhsul Nəticələri", "Product Results")}
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    {t(
                        "AqroSeq ilə əldə edilmiş peyk analizi nümunələri və animasiyalar.",
                        "Satellite analysis samples and animations obtained with AqroSeq."
                    )}
                </p>
            </div>

            {/* GIF Animations Section */}
            <div className="mb-16">
                <h3 className="text-xl font-bold mb-6 text-center font-heading">
                    {t("Zaman Seriyası Animasiyaları", "Time Series Animations")}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
                    {productGifs.map((gif, i) => (
                        <div
                            key={i}
                            className="group relative aspect-square rounded-xl overflow-hidden border bg-card shadow-sm hover:shadow-lg transition-all cursor-pointer"
                            onClick={() => setSelectedImage(gif.src)}
                        >
                            <Image
                                src={gif.src}
                                alt={gif.label[language]}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                                unoptimized // Required for GIFs
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                                <p className="text-white text-sm font-medium">{gif.label[language]}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Static Images Grid */}
            <div>
                <h3 className="text-xl font-bold mb-6 text-center font-heading">
                    {t("Peyk Analizi Nümunələri", "Satellite Analysis Samples")}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                    {productImages.map((img, i) => (
                        <div
                            key={i}
                            className="group relative aspect-[4/3] rounded-xl overflow-hidden border bg-card shadow-sm hover:shadow-lg transition-all cursor-pointer"
                            onClick={() => setSelectedImage(img.src)}
                        >
                            <Image
                                src={img.src}
                                alt={img.label[language]}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                                <p className="text-white text-sm font-medium">{img.label[language]}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-5xl max-h-[90vh] w-full h-full">
                        <Image
                            src={selectedImage}
                            alt="Enlarged view"
                            fill
                            className="object-contain"
                            unoptimized={selectedImage.endsWith('.gif')}
                        />
                    </div>
                    <button
                        className="absolute top-4 right-4 text-white text-4xl font-light hover:text-primary transition-colors"
                        onClick={() => setSelectedImage(null)}
                    >
                        ×
                    </button>
                </div>
            )}
        </Section>
    );
}
