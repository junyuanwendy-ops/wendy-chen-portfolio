import { describe, it, expect } from "vitest";
import { markets } from "./credit.json";
describe("Published credit figures",()=>{
 it("reconciles SQL cohorts to the state summary",()=>{
  let total=0;
  for(const m of markets){
   expect(m.quarters).toHaveLength(14);
   const n=m.quarters.reduce((a,r)=>a+r.loans,0);
   total+=n;
   expect(m.quarters.reduce((a,r)=>a+r.losses,0)*100/n).toBeCloseTo(m.actual,4);
   expect(m.actual-m.expected).toBeCloseTo(m.gap,4);
   for(const q of m.quarters)expect(q.losses*100/q.loans).toBeCloseTo(q.rate,2);
  }
  expect(total).toBe(167819);
 });
 it("distinguishes raw and adjusted rankings",()=>{
  expect([...markets].sort((a,b)=>b.actual-a.actual)[0].state).toBe("FL");
  expect([...markets].sort((a,b)=>b.gap-a.gap)[0].state).toBe("NY");
 });
});
