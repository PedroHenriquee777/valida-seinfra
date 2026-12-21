import { ReportCarousel } from "@/components/reports/report-carousel";
import { CARD_COLOR_CLASS, REPORT_TYPE_CARDS } from "@/lib/report-type-cards";
import { cn } from "@/lib/utils";

export function ReportTypeCards() {
    return (
        <ReportCarousel>
            {REPORT_TYPE_CARDS.map(({ title, description, icon: Icon, color }) => (
                <article
                    key={title}
                    className="w-full shrink-0 snap-center rounded-lg border border-card-border bg-card p-4 sm:p-5 md:w-auto"
                >
                    <span
                        aria-hidden
                        className={cn(
                            "flex size-10 items-center justify-center rounded-sm",
                            CARD_COLOR_CLASS[color].icon,
                        )}
                    >
                        <Icon className="size-5" />
                    </span>

                    <h1
                        className={cn(
                            "mt-3 inline-block border-b-2 pb-1 text-base font-bold text-foreground",
                            CARD_COLOR_CLASS[color].line,
                        )}
                    >
                        {title}
                    </h1>

                    <p className="mt-2 text-sm text-gray-800">{description}</p>
                </article>
            ))}
        </ReportCarousel>
    );
}
