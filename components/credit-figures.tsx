"use client";

import { useState } from "react";
import { markets, sql } from "@/data/credit.json";

export function MarketFigure({home=false}:{home?:boolean}) {
  const [adjusted,setAdjusted]=useState(false);
  const key=adjusted?"gap":"actual";
  const sorted=[...markets].sort((a,b)=>b[key]-a[key]);
  return <figure className="min-w-0 rounded-2xl bg-[#f5f7f6] p-5 text-[#102c37] shadow-xl sm:p-8">
    <figcaption>
      <p className="font-mono text-xs font-semibold tracking-widest text-[#12665e]">CREDIT RESEARCH &nbsp; / &nbsp; 01</p>
      <h2 className="my-3 font-display text-2xl font-bold">Which state stands out?</h2>
      <div className="mb-6 flex gap-1 rounded-lg bg-[#e2eae9] p-1 text-sm font-semibold">
        {["Charge-off rate","Gap vs. model"].map((label,i)=><button type="button" key={label} aria-pressed={adjusted===!!i} onClick={()=>setAdjusted(!!i)} className="flex-1 rounded-md px-1 py-2 aria-pressed:bg-[#123545] aria-pressed:text-white">{label}</button>)}
      </div>
    </figcaption>
    <div aria-live="polite">
      <div className="space-y-4">
        {sorted.map(({state,name,...m},i)=>{
          const value=m[key],zero=adjusted?25:0, width=Math.abs(value)*(adjusted?100/2.25:100/18);
          return <div key={state} className="grid grid-cols-[4.7rem_1fr_4.7rem] items-center gap-1 text-xs sm:gap-3 sm:text-sm">
            <span>{name}</span>
            <div aria-hidden className="relative h-5 bg-[#e5ebeb]">
              <div className="absolute inset-y-0" style={{left:zero+Math.min(0,value)*(adjusted?100/2.25:0)+"%",width:width+"%",background:value<0?"#3564a0":i===0?"#007669":"#829da4"}}/>
              <span className="absolute -inset-y-1 w-px bg-slate-600" style={{left:zero+"%"}}/>
            </div>
            <span className="text-right font-mono font-semibold">{adjusted&&value>0?"+":""}{value.toFixed(2)}{adjusted?" pp":"%"}</span>
          </div>
        })}
      </div>
      <p className="mt-6 border-t border-slate-300 pt-4 text-sm leading-6">{adjusted?"New York exceeded its borrower mix benchmark by 1.53 percentage points. Texas came in below its benchmark.":"Florida had the highest share of loans charged off. New York followed closely. Compare both with what the model expected."}</p>
    </div>
    <p className="mt-3 text-xs leading-5 text-slate-600">LendingClub · 167,819 loans · Jan 2012 to Jun 2015<br/>Gap = observed rate minus modeled rate, in percentage points.</p>
    {home&&<a className="mt-5 inline-block font-semibold text-[#00675e] underline underline-offset-4" href="/projects/consumer-credit">Read the case study →</a>}
  </figure>
}

export function Cohorts(){
 const [idx,setIdx]=useState(0),[q,setQ]=useState(13),[volume,setVolume]=useState(false);
 const market=markets[idx], row=market.quarters[q], max=volume?Math.max(...markets.flatMap(m=>m.quarters.map(d=>d.loans))):20;
 return <figure className="min-w-0 rounded-2xl border bg-card/60 p-4 sm:p-7">
  <figcaption className="mb-5 font-display text-xl font-semibold">Loan performance by origination quarter</figcaption>
  <div className="flex flex-wrap gap-3 text-sm">
   <label>Market <select className="rounded-md border bg-background p-2" value={idx} onChange={e=>setIdx(+e.target.value)}>{markets.map((m,i)=><option value={i} key={m.state}>{m.name}</option>)}</select></label>
   <label>Measure <select className="rounded-md border bg-background p-2" value={+volume} onChange={e=>setVolume(!!+e.target.value)}><option value="0">Charge-off rate</option><option value="1">Loan count</option></select></label>
  </div>
  <p className="my-4 min-h-12 font-mono text-sm text-teal-200" aria-live="polite">{market.state} · {row.label} · {row.rate.toFixed(2)}% charged off<br/>{row.losses.toLocaleString("en-US")} of {row.loans.toLocaleString("en-US")} loans</p>
  <div className="flex h-40 gap-1 border-b border-slate-400" style={{background:"linear-gradient(#8395a52e 1px, transparent 1px) 0 0/100% 25%"}}>
    {market.quarters.map((d,i)=><button type="button" className="flex min-w-0 flex-1 items-end" key={d.label} aria-pressed={q===i} aria-label={d.label+", "+d.loans+" loans, "+d.rate+"% charged off"} onFocus={()=>setQ(i)} onMouseEnter={()=>setQ(i)} onClick={()=>setQ(i)}><span className={i===q?"w-full bg-teal-300":"w-full bg-slate-500"} style={{height:(volume?d.loans:d.rate)*100/max+"%"}}/></button>)}
  </div>
  <div className="mt-2 flex justify-between font-mono text-xs text-muted-foreground"><span>Q1 2012</span><span>Q2 2015</span></div>
  <p className="mt-4 text-sm text-muted-foreground">Select a bar to inspect a cohort. Scale from 0 to {volume?max.toLocaleString("en-US")+" loans":"20%"}. Each rate uses the final status of loans issued that quarter.</p>
  <details className="mt-5 border-t pt-4"><summary className="cursor-pointer font-mono text-sm text-teal-200">View the SQLite query</summary><pre className="mt-4 overflow-auto rounded-lg bg-black/40 p-4 text-xs leading-6"><code>{sql}</code></pre></details>
 </figure>
}
