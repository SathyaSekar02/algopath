import { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw, SkipForward, Sparkles } from "lucide-react";
import { binarySearchSteps, bubbleSortSteps, linearSearchSteps, selectionSortSteps } from "../features/visualizer/algorithms";

const initial = [8, 3, 6, 1, 9, 4, 2];
const algorithms = {
  bubble: { label: "Bubble Sort", build: a => bubbleSortSteps(a), complexity: "O(n²)", description: "Repeatedly compare adjacent values and swap them when they are in the wrong order." },
  selection: { label: "Selection Sort", build: a => selectionSortSteps(a), complexity: "O(n²)", description: "Select the smallest value from the unsorted section and move it to the next sorted position." },
  linear: { label: "Linear Search", build: (a,t) => linearSearchSteps(a,t), complexity: "O(n)", description: "Check each element in order until the target is found or the array ends." },
  binary: { label: "Binary Search", build: (a,t) => binarySearchSteps(a,t), complexity: "O(log n)", description: "Repeatedly halve a sorted search range by comparing the target with the middle value." }
};

export default function Visualizer() {
  const [type,setType] = useState("bubble");
  const [values,setValues] = useState(initial.join(", "));
  const [target,setTarget] = useState("6");
  const [step,setStep] = useState(0);
  const [playing,setPlaying] = useState(false);
  const array = useMemo(()=>values.split(",").map(x=>Number(x.trim())).filter(Number.isFinite).slice(0,14),[values]);
  const steps = useMemo(()=>algorithms[type].build(array,Number(target)),[type,array,target]);
  const current = steps[Math.min(step,steps.length-1)] || steps[0];

  useEffect(()=>{setStep(0);setPlaying(false)},[type,values,target]);
  useEffect(()=>{
    if(!playing) return;
    const timer=setInterval(()=>setStep(s=>{
      if(s>=steps.length-1){setPlaying(false);return s}
      return s+1;
    }),650);
    return ()=>clearInterval(timer);
  },[playing,steps.length]);

  return <div className="page-stack">
    <section className="visualizer-intro"><span className="eyebrow">SEE THE LOGIC</span><h2>Watch algorithms<br/><em>come to life.</em></h2><p>Change the input, move through each step and understand what the algorithm is doing.</p></section>
    <section className="panel visualizer-panel">
      <div className="visualizer-controls"><div className="control-field"><label>Algorithm</label><select value={type} onChange={e=>setType(e.target.value)}>{Object.entries(algorithms).map(([key,a])=><option value={key} key={key}>{a.label}</option>)}</select></div><div className="control-field array-input"><label>Array values (comma separated)</label><input value={values} onChange={e=>setValues(e.target.value)}/></div>{["linear","binary"].includes(type)&&<div className="control-field target-input"><label>Target</label><input type="number" value={target} onChange={e=>setTarget(e.target.value)}/></div>}</div>
      <div className="visual-stage"><div className="visual-stage-top"><span>ARRAY VISUALIZATION</span><span>Step {step+1} of {steps.length}</span></div><div className="bars-area">{current?.array.map((value,index)=>{
        const max=Math.max(...current.array,1);
        const active=current.comparing?.includes(index);
        const found=current.found===index;
        const isRange=type==="binary"&&current.low!==undefined&&index>=current.low&&index<=current.high;
        return <div className={`bar-column ${active?"comparing":""} ${found?"found":""} ${type==="binary"&&!isRange?"outside-range":""}`} key={`${index}-${value}`}><div className="bar-value">{value}</div><div className="bar" style={{height:`${Math.max(12,value/max*170)}px`}}/><span className="bar-index">{index}</span>{type==="binary"&&<small>{current.low===index?"LOW":current.mid===index?"MID":current.high===index?"HIGH":""}</small>}</div>
      })}</div><div className="step-message"><Sparkles size={16}/>{current?.message}</div></div>
      <div className="visualizer-action-row"><div className="step-controls"><button className="secondary-button" onClick={()=>{setStep(0);setPlaying(false)}}><RotateCcw size={15}/> Reset</button><button className="secondary-button" onClick={()=>setStep(s=>Math.max(0,s-1))} disabled={step===0}>Previous</button><button className="secondary-button" onClick={()=>setStep(s=>Math.min(steps.length-1,s+1))} disabled={step>=steps.length-1}><SkipForward size={15}/> Step</button><button className="primary-button" onClick={()=>setPlaying(p=>!p)}>{playing?<Pause size={15}/>:<Play size={15}/>} {playing?"Pause":"Play"}</button></div><div className="complexity-chip">Time complexity <strong>{algorithms[type].complexity}</strong></div></div>
    </section>
    <section className="panel concept-panel"><div className="concept-icon"><Sparkles size={19}/></div><div><h3>How it works</h3><p>{algorithms[type].description}</p>{type==="binary"&&<p className="concept-note">The visualizer sorts your entered values before running Binary Search, because Binary Search requires sorted input.</p>}</div></section>
  </div>;
}
