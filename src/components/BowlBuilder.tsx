import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { cn } from "../lib/cn";

// Toy data to show the idea of the real feature (live pricing + nutrition).
interface BowlOption {
  name: string;
  kcal: number;
  price: number;
}

interface BowlStep {
  step: "Base" | "Protein" | "Toppings";
  single: boolean;
  options: readonly BowlOption[];
}

type Selection = Record<BowlStep["step"], readonly string[]>;

const BUILDER: readonly BowlStep[] = [
  {
    step: "Base",
    single: true,
    options: [
      { name: "Saffron rice", kcal: 290, price: 0 },
      { name: "Greens", kcal: 25, price: 0 },
      { name: "Pita", kcal: 220, price: 0 },
    ],
  },
  {
    step: "Protein",
    single: true,
    options: [
      { name: "Chicken", kcal: 210, price: 11.5 },
      { name: "Falafel", kcal: 260, price: 10.5 },
      { name: "Steak", kcal: 240, price: 13.5 },
    ],
  },
  {
    step: "Toppings",
    single: false,
    options: [
      { name: "Hummus", kcal: 90, price: 0 },
      { name: "Feta", kcal: 70, price: 1 },
      { name: "Pickled onion", kcal: 10, price: 0 },
      { name: "Tahini", kcal: 80, price: 0 },
    ],
  },
];

const INITIAL_SELECTION: Selection = {
  Base: ["Saffron rice"],
  Protein: ["Chicken"],
  Toppings: ["Hummus", "Pickled onion"],
};

const totalsFor = (picked: Selection) => {
  let kcal = 0;
  let price = 0;
  for (const group of BUILDER) {
    for (const option of group.options) {
      if (picked[group.step].includes(option.name)) {
        kcal += option.kcal;
        price += option.price;
      }
    }
  }
  return { kcal, price };
};

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  decimals?: number;
}

const AnimatedNumber = ({ value, prefix = "", decimals = 0 }: AnimatedNumberProps) => (
  <AnimatePresence mode="popLayout" initial={false}>
    <motion.span
      key={value}
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -10, opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="inline-block tabular-nums"
    >
      {prefix}
      {value.toFixed(decimals)}
    </motion.span>
  </AnimatePresence>
);

/** Interactive sketch of the "Build Your Own" ordering flow. */
const BowlBuilder = () => {
  const [picked, setPicked] = useState<Selection>(INITIAL_SELECTION);

  const toggle = (group: BowlStep, name: string) => {
    setPicked((prev) => {
      if (group.single) return { ...prev, [group.step]: [name] };
      const current = prev[group.step];
      return {
        ...prev,
        [group.step]: current.includes(name) ? current.filter((n) => n !== name) : [...current, name],
      };
    });
  };

  // Cheap enough to derive on every render; no memo needed.
  const totals = totalsFor(picked);

  return (
    <div className="self-center rounded-2xl border border-white/10 bg-ink-950/50 p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Your bowl</span>
        <span aria-hidden="true" className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-teal-300/70" />
        </span>
      </div>

      <div className="space-y-4">
        {BUILDER.map((group) => (
          <fieldset key={group.step}>
            <legend className="mb-2 text-xs text-white/45">
              {group.step}
              <span className="text-white/25"> · {group.single ? "pick one" : "pick any"}</span>
            </legend>
            <div className="flex flex-wrap gap-1.5">
              {group.options.map((option) => {
                const on = picked[group.step].includes(option.name);
                return (
                  <button
                    key={option.name}
                    type="button"
                    onClick={() => {
                      toggle(group, option.name);
                    }}
                    aria-pressed={on}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs transition-all duration-200",
                      on
                        ? "border-teal-300/50 bg-teal-300/15 text-teal-100"
                        : "border-white/10 bg-white/[0.03] text-white/55 hover:border-white/25 hover:text-white/85",
                    )}
                  >
                    {on && <FiCheck aria-hidden="true" className="text-teal-300" />}
                    {option.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 border-t border-white/[0.06] pt-4" aria-live="polite">
        <div className="rounded-xl bg-white/[0.04] px-3 py-2.5">
          <p className="text-[11px] text-white/40">Calories</p>
          <p className="text-lg font-semibold text-white">
            <AnimatedNumber value={totals.kcal} /> <span className="text-xs font-normal text-white/40">kcal</span>
          </p>
        </div>
        <div className="rounded-xl bg-teal-300/[0.08] px-3 py-2.5">
          <p className="text-[11px] text-teal-200/60">Total</p>
          <p className="text-lg font-semibold text-teal-100">
            <AnimatedNumber value={totals.price} prefix="$" decimals={2} />
          </p>
        </div>
      </div>
      <p className="mt-3 text-center text-[10px] text-white/30">Try it. A toy version of the real feature, with made-up values.</p>
    </div>
  );
};

export default BowlBuilder;
