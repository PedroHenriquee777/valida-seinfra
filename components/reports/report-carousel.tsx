"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useRef, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

export function ReportCarousel({ children }: { children: ReactNode }) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [current, setCurrent] = useState(0);
    const total = Children.count(children);

    function goTo(index: number) {
        const track = trackRef.current;
        const slide = track?.children[index] as HTMLElement | undefined;

        if (track && slide) {
            track.scrollTo({ left: slide.offsetLeft, behavior: "smooth"});
        }
    }

    function handleScroll() {
        const track = trackRef.current;

        if (track) {
            setCurrent(Math.round(track.scrollLeft / track.clientWidth));
        }
    }

    return (
        <section aria-label="Tipos de relatório">
            <div
                ref={trackRef}
                onScroll={handleScroll}
                className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible"
            >
                {children}
            </div>

            <div className="mt-3 flex items-center justify-center gap-4 md:hidden">
                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Card anterior"
                    disabled={current === 0}
                    onClick={() => goTo(current - 1)}
                    className="cursor-pointer bg-card"
                >
                    <ChevronLeft aria-hidden/>
                </Button>

                <p aria-live="polite" className="text-sm text-gray-800">
                    {current + 1} de {total}
                </p>

                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Próximo card"
                    disabled={current === total - 1}
                    onClick={() => goTo(current + 1)}
                    className="cursor-pointer bg-card"
                >
                    <ChevronRight aria-hidden/>
                </Button>
            </div>
        </section>
    );
}