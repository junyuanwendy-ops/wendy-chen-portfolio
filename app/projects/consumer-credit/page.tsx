import { CreditStudy } from "@/components/credit-study";
import { MarketFigure, Cohorts } from "@/components/credit-figures";

export const metadata = {
  title: "Consumer Credit Risk & Profitability Optimization | Wendy Chen",
  description: "A $100 million portfolio simulation, interactive SQL cohort charts and the acquisition cost that changes the expansion decision.",
};

const heading="mb-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl";
const eyebrow="mb-4 font-mono text-xs uppercase tracking-widest text-teal-200";

export default function CreditPage(){
 return <main className="mx-auto max-w-6xl px-5 pb-20 sm:px-10">
  <nav className="flex items-center justify-between border-b py-6 text-sm">
    <a className="font-semibold" href="/#evidence">← Wendy Chen</a>
    <a href="#credit" className="text-teal-200">Test the costs ↓</a>
  </nav>
  <header className="py-14 sm:py-20">
    <p className={eyebrow}>Consumer credit risk &amp; profitability optimization &nbsp; / &nbsp; December 2026</p>
    <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">Would a safer loan mix earn enough to fund expansion?</h1>
    <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">I tested a $100 million portfolio against 20,000 simulated shocks. A lower risk mix improved modeled earnings, but at $90 in additional acquisition costs per loan, the reference portfolio came out ahead by $123,417.</p>
    <p className="mt-6 font-mono text-sm">Junyuan Chen &nbsp; · &nbsp; SQL / Python / Tableau</p>
  </header>
  <section className="grid items-center gap-9 border-t py-14 lg:grid-cols-2">
   <div>
    <p className={eyebrow}>01 &nbsp; / &nbsp; Market selection</p>
    <h2 className={heading}>Florida had the highest charge-off rate. New York had the larger surprise.</h2>
    <p className="mb-4 leading-7">Of 427,252 resolved U.S. loans, 58,865 were charged off. I compared four markets against a national logistic regression that accounts for borrower characteristics, loan terms and origination month while excluding geography.</p>
    <p className="leading-7 text-muted-foreground">New York’s actual rate was 15.30% against 13.77% expected. I would investigate that gap before expanding. The model was fitted on the comparison sample, so the gap is descriptive and cannot establish a geographic cause.</p>
   </div>
   <MarketFigure />
  </section>
  <section className="border-t py-14">
    <p className={eyebrow}>02 &nbsp; / &nbsp; SQL cohort analysis</p>
    <h2 className={heading}>How did each market change over time?</h2>
    <p className="mb-7 max-w-3xl leading-7 text-muted-foreground">I joined origination and repayment records by loan ID, restricted the sample to resolved 36-month loans and grouped them by state and issue quarter. Switch between rate and volume to see how many loans support each estimate.</p>
    <Cohorts />
  </section>
  <section className="border-t py-14">
    <p className={eyebrow}>03 &nbsp; / &nbsp; Python portfolio optimization</p>
    <h2 className={heading}>Where did the improvement come from?</h2>
    <p className="max-w-3xl leading-7">I compared 66 feasible national allocations in five percentage point increments using Q2 2015 data. Each tier was capped at 50% of capital and limited by available loans. I ranked each mix by simulated mean margin minus half the average loss in the worst 5% of scenarios.</p>
    <div className="my-8 grid gap-8 sm:grid-cols-2">
    <div>
      <h3 className="mb-5 font-semibold">Share of the $100M budget</h3>
      {[{name:"Reference",values:[39.69,32.34,27.97]},{name:"Selected",values:[50,50,0]}].map(r=><div key={r.name} className="mb-5">
        <p className="mb-2 text-sm text-muted-foreground">{r.name}</p>
        <div className="flex overflow-hidden rounded-md text-sm font-bold text-slate-950">{r.values.map((v,i)=>v>0?<div key={i} className="py-3 text-center" style={{width:v+"%",background:["#71e0cb","#90baf9","#f4bb77"][i]}}>{v}%</div>:null)}</div>
      </div>)}
      <p className="text-sm"><span className="text-teal-200">● Low</span>　<span className="text-blue-300">● Medium</span>　<span className="text-orange-300">● High</span></p>
    </div>
    <table className="w-full text-left text-sm tabular-nums"><caption className="mb-3 text-left text-base font-semibold">Q3 2015 replay</caption>
      <thead><tr><th>Measure</th><th className="text-right">Reference</th><th className="text-right">Selected</th></tr></thead>
      <tbody>{[["Base margin","2.56%","2.93%"],["Simulated margin","0.81%","1.56%"],["Worst 5% mean loss","3.18%","1.58%"]].map(([m,b,s])=><tr className="border-t" key={m}><th scope="row" className="py-3 font-normal">{m}</th><td className="text-right">{b}</td><td className="text-right text-teal-200">{s}</td></tr>)}</tbody>
    </table>
    </div>
    <p className="max-w-3xl text-sm leading-6 text-muted-foreground">I replayed the Q2 weights on Q3 originations using common shocks across portfolios. The scenario uses a 4% cost assumption and 60% loss severity. The three tiers use score cutoffs of 5% and 10%. Scores rank risk and are not calibrated probabilities. This is an exploratory historical simulation.</p>
  </section>
  <section className="border-t pt-12">
    <p className={eyebrow}>04 &nbsp; / &nbsp; Decision</p>
    <h2 className={heading}>Test acquisition costs before committing capital.</h2>
    <p className="max-w-3xl leading-7">I would start with a California feasibility study and use Texas as a comparison. California had the largest historical funding pool of the four states. Texas had the lowest charge-off rate. No single state had enough eligible loans to support the full national allocation in the replay.</p>
    <CreditStudy full />
  </section>
  <footer className="border-t pt-7 text-sm leading-6 text-muted-foreground">Source: <a className="underline" href="https://www.kaggle.com/datasets/wordsforthewise/lending-club">LendingClub historical loan archive</a>. Calculations and scenario assumptions by Junyuan Chen. Figures are rounded for display.<a className="mt-6 block text-teal-200" href="/#evidence">← Back to all projects</a></footer>
 </main>
}
