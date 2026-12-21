"use client";

import { useMemo, useState } from "react";

function suggestClass(weightLbs: number, radiusFt: number, heightFt: number) {
  const rigged = weightLbs * 1.1;
  const radiusFactor = Math.max(0.12, 1.05 - radiusFt / 90);
  const heightFactor = heightFt > 120 ? 0.75 : heightFt > 80 ? 0.85 : 1;
  const requiredTons = rigged / 2000 / (radiusFactor * heightFactor) / 0.75;
  if (requiredTons <= 18) return { label: "Boom truck or 30-ton class", href: "/fleet/30-ton-crane-rental", tons: requiredTons };
  if (requiredTons <= 32) return { label: "50-ton class", href: "/fleet/50-ton-crane-rental", tons: requiredTons };
  if (requiredTons <= 62) return { label: "100-ton class", href: "/fleet/100-ton-crane-rental", tons: requiredTons };
  if (requiredTons <= 95) return { label: "150-ton class", href: "/fleet/150-ton-crane-rental", tons: requiredTons };
  return { label: "200-ton+ heavy lift class", href: "/fleet/200-ton-heavy-lift-crane-rental", tons: requiredTons };
}

export function TonnageEstimator() {
  const [weight, setWeight] = useState("8000");
  const [radius, setRadius] = useState("40");
  const [height, setHeight] = useState("35");

  const result = useMemo(() => {
    const weightLbs = Number(weight);
    const radiusFt = Number(radius);
    const heightFt = Number(height);
    if (![weightLbs, radiusFt, heightFt].every((n) => Number.isFinite(n) && n > 0)) {
      return null;
    }
    return suggestClass(weightLbs, radiusFt, heightFt);
  }, [weight, radius, height]);

  return (
    <div className="rounded-lg border border-charcoal/10 bg-card p-5 shadow-sm">
      <h2 className="font-display text-2xl text-charcoal">Interactive tonnage estimator</h2>
      <p className="mt-2 text-sm leading-6 text-steel">
        Enter planning numbers. The result is a starting crane class for a Taylor-area quote, not a load-chart calculation.
      </p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <label className="text-sm font-medium">
          Load weight (lb)
          <input value={weight} onChange={(e) => setWeight(e.target.value)} inputMode="decimal" className="mt-1 w-full rounded border border-charcoal/15 px-3 py-2" />
        </label>
        <label className="text-sm font-medium">
          Radius (ft)
          <input value={radius} onChange={(e) => setRadius(e.target.value)} inputMode="decimal" className="mt-1 w-full rounded border border-charcoal/15 px-3 py-2" />
        </label>
        <label className="text-sm font-medium">
          Hook height (ft)
          <input value={height} onChange={(e) => setHeight(e.target.value)} inputMode="decimal" className="mt-1 w-full rounded border border-charcoal/15 px-3 py-2" />
        </label>
      </div>
      {result ? (
        <div className="mt-4 rounded bg-charcoal p-4 text-sand">
          <p className="text-sm text-amber">Suggested starting class</p>
          <p className="font-display text-3xl">{result.label}</p>
          <p className="mt-1 text-sm text-sand/80">
            Planning index about {result.tons.toFixed(1)} tons after a conservative radius and chart allowance.
          </p>
          <a href={result.href} className="mt-3 inline-block text-sm font-semibold text-amber underline">
            Read the matching fleet page
          </a>
        </div>
      ) : (
        <p className="mt-4 text-sm text-steel">Enter positive numbers for weight, radius, and height.</p>
      )}
    </div>
  );
}
