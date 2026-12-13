import { Component, DestroyRef, computed, effect, inject, input, signal, untracked } from '@angular/core';

export type RollingNumberInput = number | bigint | string;

interface DigitPlace {
    place: number;
    threshold: bigint;
    separatorAfter?: bigint;
}

const DIGIT_PLACES: readonly DigitPlace[] = [
    { place: 100_000_000_000, threshold: 100_000_000_000n },
    { place: 10_000_000_000, threshold: 10_000_000_000n },
    { place: 1_000_000_000, threshold: 1_000_000_000n, separatorAfter: 1_000_000_000n },

    { place: 100_000_000, threshold: 100_000_000n },
    { place: 10_000_000, threshold: 10_000_000n },
    { place: 1_000_000, threshold: 1_000_000n, separatorAfter: 1_000_000n },

    { place: 100_000, threshold: 100_000n },
    { place: 10_000, threshold: 10_000n },
    { place: 1_000, threshold: 1_000n, separatorAfter: 1_000n },

    { place: 100, threshold: 100n },
    { place: 10, threshold: 10n },
    { place: 1, threshold: 0n },
];

/**
 * Converts a number, bigint, or numeric string into an exact integer bigint.
 */
function toBigInt(val: RollingNumberInput): bigint {
    if (typeof val === 'bigint') {
        return val;
    }

    if (typeof val === 'number') {
        if (!Number.isFinite(val)) {
            return 0n;
        }
        return BigInt(Math.trunc(val));
    }

    // Strip common grouping characters before parsing the integer part.
    const cleaned = val.replace(/[\s_,]/g, '').trim();
    if (!cleaned) {
        return 0n;
    }

    const intPart = cleaned.split('.')[0];
    return BigInt(intPart || '0');
}

@Component({
    selector: 'mg-rolling-number',
    templateUrl: './rolling-number.component.html',
    styleUrl: './rolling-number.component.css',
})
export class MagmaRollingNumber {
    private readonly destroyRef = inject(DestroyRef);

    readonly value = input<bigint, RollingNumberInput>(0n, {
        transform: toBigInt,
    });
    readonly separator = input('');
    readonly duration = input(600);

    // Current animated value stored as a bigint for exact integer precision.
    protected readonly displayValue = signal<bigint>(0n);

    protected readonly absDisplayValue = computed(() => {
        const v = this.displayValue();
        return v < 0n ? -v : v;
    });

    private frameId: number | null = null;

    protected readonly places = DIGIT_PLACES;

    protected isHidden(threshold: bigint): boolean {
        return threshold > 0n && this.absDisplayValue() < threshold;
    }

    constructor() {
        effect(onCleanup => {
            const target = this.value();
            // Read current displayValue without tracking it so rAF frames do not re-trigger the effect.
            const start = untracked(() => this.displayValue());
            const ms = Math.max(0, this.duration());

            this.cancelFrame();

            if (ms === 0 || start === target) {
                this.displayValue.set(target);
                return;
            }

            const prefersReducedMotion =
                typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (prefersReducedMotion) {
                this.displayValue.set(target);
                return;
            }

            const diff = target - start;
            const randomNoise = this.computeLowerLevelNoise(start, target);
            const startTime = performance.now();

            const step = (now: number) => {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / ms, 1);

                if (progress >= 1) {
                    this.displayValue.set(target);
                    this.frameId = null;
                    return;
                }

                // Cubic ease-out curve.
                const eased = 1 - Math.pow(1 - progress, 3);

                // Bell-shaped bump that starts at 0 and returns to 0 at completion.
                const bump = Math.sin(progress * Math.PI) * randomNoise;

                // Interpolate using a 1000n scale factor to preserve carries in bigint.
                const scaledStep = BigInt(Math.round(eased * 1000));
                const bumpBig = BigInt(Math.round(bump));
                const current = start + (diff * scaledStep) / 1000n + bumpBig;

                this.displayValue.set(current);
                this.frameId = requestAnimationFrame(step);
            };

            this.frameId = requestAnimationFrame(step);

            onCleanup(() => this.cancelFrame());
        });

        this.destroyRef.onDestroy(() => this.cancelFrame());
    }

    /**
     * Computes the vertical line offset (0..9) for a given place value (10^k).
     */
    protected digitOffset(placeInput: number): number {
        const place = BigInt(placeInput);
        return Number((this.absDisplayValue() / place) % 10n);
    }

    /**
     * Adds intermediate motion on lower digit groups when their start and end values match.
     */
    private computeLowerLevelNoise(start: bigint, target: bigint): number {
        let noise = 0;

        if (start % 1000n === target % 1000n) {
            noise += Math.floor(Math.random() * 800) + 100;
        }

        const startThousands = (start / 1000n) % 1000n;
        const targetThousands = (target / 1000n) % 1000n;
        const absDiff = target >= start ? target - start : start - target;

        if (startThousands === targetThousands && absDiff >= 1000n) {
            noise += (Math.floor(Math.random() * 800) + 100) * 1000;
        }

        return noise;
    }

    private cancelFrame(): void {
        if (this.frameId !== null) {
            cancelAnimationFrame(this.frameId);
            this.frameId = null;
        }
    }
}
