import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

type HeadingTag = 'h1' | 'h2' | 'h3';

type GsapRevealTitleProps = {
    lines: string[];
    eyebrow?: string;
    subtitle?: string;
    as?: HeadingTag;
    align?: 'left' | 'center';
    immediate?: boolean;
    delay?: number;
    className?: string;
    headingClassName?: string;
    subtitleClassName?: string;
};

export function GsapRevealTitle({
    lines,
    eyebrow,
    subtitle,
    as = 'h2',
    align = 'left',
    immediate = false,
    delay = 0,
    className,
    headingClassName,
    subtitleClassName,
}: GsapRevealTitleProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return;
        }

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        if (prefersReducedMotion) {
            return;
        }

        const ctx = gsap.context(() => {
            const eyebrowEl = container.querySelector('[data-gsap-eyebrow]');
            const lineEls = container.querySelectorAll('[data-gsap-line]');
            const subtitleEl = container.querySelector('[data-gsap-subtitle]');

            const timeline = gsap.timeline({
                delay,
                scrollTrigger: immediate
                    ? undefined
                    : {
                          trigger: container,
                          start: 'top 86%',
                          once: true,
                      },
            });

            if (eyebrowEl) {
                timeline.from(eyebrowEl, {
                    y: 16,
                    opacity: 0,
                    duration: 0.55,
                    ease: 'power2.out',
                });
            }

            if (lineEls.length > 0) {
                timeline.from(
                    lineEls,
                    {
                        yPercent: 115,
                        opacity: 0,
                        skewY: 2.5,
                        duration: 0.85,
                        stagger: 0.11,
                        ease: 'power3.out',
                    },
                    eyebrowEl ? '-=0.3' : 0,
                );
            }

            if (subtitleEl) {
                timeline.from(
                    subtitleEl,
                    {
                        y: 18,
                        opacity: 0,
                        duration: 0.65,
                        ease: 'power2.out',
                    },
                    '-=0.45',
                );
            }
        }, container);

        return () => ctx.revert();
    }, [delay, immediate]);

    const HeadingTagName = as;
    const isCentered = align === 'center';

    return (
        <div
            ref={containerRef}
            className={cn(
                'flex flex-col gap-3',
                isCentered && 'items-center text-center',
                className,
            )}
        >
            {eyebrow && (
                <div
                    data-gsap-eyebrow
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-amber-800 uppercase dark:text-amber-400"
                >
                    <span className="h-px w-6 bg-amber-700/60 dark:bg-amber-400/60" />
                    <span>{eyebrow}</span>
                    {isCentered && (
                        <span className="h-px w-6 bg-amber-700/60 dark:bg-amber-400/60" />
                    )}
                </div>
            )}

            <HeadingTagName
                className={cn(
                    'font-display text-3xl leading-[1.12] font-semibold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl dark:text-amber-50',
                    headingClassName,
                )}
            >
                {lines.map((line, index) => (
                    <span
                        key={`${line}-${index}`}
                        className="block overflow-hidden pb-1"
                    >
                        <span
                            data-gsap-line
                            className="inline-block will-change-transform"
                        >
                            {line}
                        </span>
                    </span>
                ))}
            </HeadingTagName>

            {subtitle && (
                <p
                    data-gsap-subtitle
                    className={cn(
                        'max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300',
                        subtitleClassName,
                    )}
                >
                    {subtitle}
                </p>
            )}
        </div>
    );
}
