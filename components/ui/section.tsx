import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
    id?: string;
    className?: string;
    children: ReactNode;
    noContainer?: boolean;
}

export function Section({ id, className, children, noContainer = false }: SectionProps) {
    return (
        <section id={id} className={cn("py-16 md:py-24", className)}>
            {noContainer ? (
                children
            ) : (
                <div className="container mx-auto px-4 md:px-6">{children}</div>
            )}
        </section>
    );
}
