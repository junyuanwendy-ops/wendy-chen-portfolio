"use client";

import { useState } from "react";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const gain = 746583;
const setup = 150000;
const loans = 8000;

export function CreditStudy({full=false}:{full?:boolean}) {
  const [cost, setCost] = useState(90);
  const difference = gain - setup - loans * cost;
  return (
    <article id="credit" className="my-12 grid scroll-mt-24 gap-8 rounded-2xl border border-primary/40 bg-card/60 p-5 sm:p-9 lg:grid-cols-[1.2fr_1fr]">
      <div>
        {full ? <>
          <p className="font-mono text-xs uppercase tracking-widest text-teal-200">Scenario analysis</p>
          <h3 className="mt-4 font-display text-3xl font-bold">How much room is there for acquisition costs?</h3>
          <p className="my-5 leading-7 text-muted-foreground">The new mix earned an additional $746,583 in the simulation. After a one-time $150,000 setup cost, $596,583 remains to acquire 8,000 loans. Each additional dollar per funded loan reduces the advantage by $8,000.</p>
          <p className="leading-7">At $50 per loan the new mix leads by $196,583. At $90 the advantage disappears. I would compare channel quotes with both the simulated threshold and the more conservative $28.13 base threshold.</p>
        </> : <>
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Featured research &nbsp; / &nbsp; U.S. consumer credit</p>
        <h3 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">When does a safer loan portfolio pay off?</h3>
        <p className="my-5 leading-7 text-muted-foreground">I used SQL and Python to analyze 427,252 U.S. loans and compared credit risk in California, Florida, New York and Texas. I built four Tableau dashboards to explore regional differences, portfolio risk and expansion costs.</p>
        <p className="leading-7">In a $100M simulation, shifting capital from the highest risk tier into an equal mix of low and medium risk loans raised the simulated margin from 0.81% to 1.56%. Average loss in the worst 5% of outcomes fell from 3.18% to 1.58%.</p>
        <a href="/projects/consumer-credit" className="mt-5 inline-block font-semibold text-teal-200 underline underline-offset-4">Explore the SQL charts and portfolio model →</a></>}
        <details className="mt-5 text-sm leading-6 text-muted-foreground">
          <summary className="cursor-pointer font-semibold text-primary">Method, sample and limitations</summary>
          <p className="mt-3">The national sample covers fully paid or charged off 36-month loans originated from January 2012 through June 2015. The four states account for 167,819 loans. Platform volume does not measure total market demand.</p>
          <p className="mt-3">The Q3 2015 stress simulation estimates a $746,583 improvement before expansion costs. Only the new mix incurs the additional costs below. Without simulated shocks, the improvement was $375,024 and the threshold fell to $28.13 per loan. These historical scenarios cannot predict current returns.</p>
        </details>
      </div>
      <div className="min-w-0 rounded-xl border bg-background/80 p-5 sm:p-7">
        <h4 className="font-display text-xl font-semibold">Expansion cost simulator</h4>
        <p className="mt-2 text-sm text-muted-foreground">8,000 funded loans · $150,000 setup cost</p>
        <label htmlFor="cost" className="mt-7 flex items-center justify-between gap-2 text-sm">Extra acquisition cost per loan <strong className="font-mono text-lg">${cost}</strong></label>
        <input id="cost" type="range" min="0" max="150" step="1" value={cost} aria-valuetext={usd.format(cost)} onChange={e=>setCost(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-primary" />
        <div className="flex justify-between font-mono text-xs text-muted-foreground"><span>$0</span><span>$150</span></div>
        <div className="mt-5 border-t pt-5" aria-live="polite">
          <p className="text-sm text-muted-foreground">Modeled gain versus the reference portfolio</p>
          <output htmlFor="cost" className="my-2 block font-mono text-3xl font-bold">{usd.format(difference)}</output>
          <p className="text-sm leading-6">{difference>0 ? "The new mix covers the added costs." : "The reference portfolio earns more."} The simulated break-even cost is <strong>$74.57</strong> per funded loan.</p>
        </div>
        <button type="button" className="mt-4 text-sm font-medium text-primary underline underline-offset-4" onClick={()=>setCost(90)}>Reset to $90</button>
      </div>
    </article>
  );
}
