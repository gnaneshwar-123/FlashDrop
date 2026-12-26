"use client";
import { useEffect, useRef, useState } from "react";
import { BottomNav } from "@/components/Chrome";
type Step = { title: string; body: string; timerSeconds: number | null };
export default function CookClient({ title, slug, steps, ingredients }:
  { title: string; slug: string; steps: Step[]; ingredients: string[] }) {
  const [i, setI] = useState(0); const [left, setLeft] = useState(steps[0]?.timerSeconds ?? 0);
  const [running, setRunning] = useState(false); const [checked, setChecked] = useState<Record<number, boolean>>({});
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => { setLeft(steps[i]?.timerSeconds ?? 0); setRunning(false); }, [i, steps]);
  useEffect(() => {
    if (!running) return;
    timer.current = setInterval(() => setLeft((s) => {
      if (s <= 1) { setRunning(false); try { navigator.vibrate?.(300); } catch {} return 0; } return s - 1;
    }), 1000);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [running]);
  const step = steps[i]; const mm = String(Math.floor(left/60)).padStart(2,"0"), ss = String(left%60).padStart(2,"0");
  return <main className="wrap">
    <a href={`/recipes/${slug}`}>← {title}</a>
    <h1 className="h">Cooking Companion 👨‍🍳</h1>
    <div className="progress"><i style={{width:`${((i+1)/Math.max(steps.length,1))*100}%`}}/></div>
    <p className="muted">Step {i+1} of {steps.length}</p>
    <section className="sheet"><h2>{step?.title}</h2><p style={{fontSize:18,lineHeight:1.6}}>{step?.body}</p>
      {step?.timerSeconds ? <><div className="timer">{mm}:{ss}</div>
        <div className="row"><button className="btn2" onClick={()=>setRunning(!running)}>{running?"⏸ Pause":"▶ Start timer"}</button>
        <button className="btn2" onClick={()=>setLeft(step.timerSeconds ?? 0)}>↺ Reset</button></div></> : null}
    </section>
    <section className="sheet"><h3>Ingredients checklist</h3>
      {ingredients.map((g, idx) => <label key={idx} style={{display:"flex",gap:10,padding:"8px 0"}}>
        <input type="checkbox" checked={!!checked[idx]} onChange={()=>setChecked({...checked,[idx]:!checked[idx]})}/>
        <span style={{textDecoration:checked[idx]?"line-through":"none"}}>{g}</span></label>)}
    </section>
    <div className="row">
      <button className="btn2" disabled={i===0} onClick={()=>setI(i-1)}>← Prev</button>
      {i < steps.length-1
        ? <button className="btn" style={{width:"auto",padding:"14px 28px"}} onClick={()=>setI(i+1)}>Next step →</button>
        : <a className="btn" style={{width:"auto",padding:"14px 28px"}} href={`/recipes/${slug}`}>🎉 Done!</a>}
    </div>
    <BottomNav active="reels"/>
  </main>;
}
