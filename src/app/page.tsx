// "use client" lets this page use state, so it can react to typing and clicks.
"use client";

import { useState } from "react";

// Tip choices shown as buttons.
const TIP_OPTIONS = [0, 10, 15, 18, 20];

// Turn a number into dollars, like 12.5 -> "$12.50".
function formatMoney(amount: number) {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export default function Home() {
  // What the user has entered. Text fields are kept as strings.
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState(15);
  const [customTip, setCustomTip] = useState("");
  const [people, setPeople] = useState(2);

  // Use the custom tip if one is typed in, otherwise the selected button.
  const usingCustomTip = customTip !== "";
  const tipRate = usingCustomTip ? Number(customTip) : tipPercent;

  // Do the math. Bad or empty input counts as 0.
  const billAmount = Number(bill) > 0 ? Number(bill) : 0;
  const safeTipRate = tipRate > 0 ? tipRate : 0;
  const tipAmount = billAmount * (safeTipRate / 100);
  const total = billAmount + tipAmount;
  const perPerson = total / people;

  function reset() {
    setBill("");
    setTipPercent(15);
    setCustomTip("");
    setPeople(2);
  }

  return (
    <div className="mx-auto max-w-md px-4 pt-12 sm:pt-20">
      <h1 className="text-3xl font-semibold tracking-tight">Split the Bill</h1>
      <p className="mt-2 text-stone-600 dark:text-stone-400">
        Enter the bill, pick a tip, and see what each person owes.
      </p>

      <div className="mt-8 space-y-7 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-800">
        {/* Bill amount */}
        <div>
          <label htmlFor="bill" className="block text-sm font-medium text-stone-700 dark:text-stone-300">
            Bill amount
          </label>
          <div className="relative mt-2">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-stone-400 dark:text-stone-500">
              $
            </span>
            <input
              id="bill"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
              className="w-full rounded-lg border border-stone-300 py-2.5 pl-7 dark:border-stone-700 pr-3 text-lg tabular-nums outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>
        </div>

        {/* Tip */}
        <fieldset>
          <legend className="text-sm font-medium text-stone-700 dark:text-stone-300">Tip</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {TIP_OPTIONS.map((option) => {
              const selected = !usingCustomTip && tipPercent === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setTipPercent(option);
                    setCustomTip("");
                  }}
                  className={
                    "rounded-lg py-2.5 font-medium transition-colors " +
                    (selected
                      ? "bg-emerald-700 text-white"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700")
                  }
                >
                  {option}%
                </button>
              );
            })}
            <input
              type="number"
              inputMode="decimal"
              min="0"
              placeholder="Custom %"
              aria-label="Custom tip percent"
              value={customTip}
              onChange={(e) => setCustomTip(e.target.value)}
              className={
                "min-w-0 rounded-lg border px-1 py-2.5 text-center outline-none focus:ring-2 focus:ring-emerald-600/20 " +
                (usingCustomTip
                  ? "border-emerald-600"
                  : "border-stone-300 focus:border-emerald-600 dark:border-stone-700")
              }
            />
          </div>
        </fieldset>

        {/* Number of people */}
        <div>
          <span className="block text-sm font-medium text-stone-700 dark:text-stone-300">People</span>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              aria-label="Remove a person"
              onClick={() => setPeople(Math.max(1, people - 1))}
              disabled={people === 1}
              className="h-11 w-11 rounded-lg bg-stone-100 text-xl text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700 disabled:opacity-40"
            >
              −
            </button>
            <span className="w-10 text-center text-xl font-semibold tabular-nums" aria-live="polite">
              {people}
            </span>
            <button
              type="button"
              aria-label="Add a person"
              onClick={() => setPeople(people + 1)}
              className="h-11 w-11 rounded-lg bg-stone-100 text-xl text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-4 rounded-2xl bg-emerald-800 p-6 text-white">
        <div className="flex items-baseline justify-between">
          <span className="text-emerald-100">Each person pays</span>
          <span className="text-4xl font-semibold tabular-nums">{formatMoney(perPerson)}</span>
        </div>
        <dl className="mt-5 space-y-1.5 border-t border-emerald-700 pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-emerald-100">Bill</dt>
            <dd className="tabular-nums">{formatMoney(billAmount)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-emerald-100">Tip ({safeTipRate}%)</dt>
            <dd className="tabular-nums">{formatMoney(tipAmount)}</dd>
          </div>
          <div className="flex justify-between font-medium">
            <dt className="text-emerald-100">Total</dt>
            <dd className="tabular-nums">{formatMoney(total)}</dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        onClick={reset}
        className="mt-4 w-full rounded-lg py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-200/60 dark:text-stone-400 dark:hover:bg-stone-800"
      >
        Reset
      </button>
    </div>
  );
}
