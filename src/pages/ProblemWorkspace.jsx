import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { ArrowLeft, Bookmark, ChevronDown, ChevronRight, Play, RotateCcw, Lightbulb, CheckCircle2, Send } from "lucide-react";
import { getProblemBySlug } from "../data/problems";
import DifficultyBadge from "../components/common/DifficultyBadge";
import { runCode } from "../services/judge0";
import { loadProgress, markSolved, recordAttempt, toggleBookmark } from "../utils/storage";

const languages = {
  java: { label: "Java", monaco: "java", id: 62 },
  c: { label: "C", monaco: "c", id: 50 },
  cpp: { label: "C++", monaco: "cpp", id: 54 },
  python: { label: "Python 3", monaco: "python", id: 71 }
};

export default function ProblemWorkspace() {
  const { slug } = useParams();
  const problem = getProblemBySlug(slug);
  const [language, setLanguage] = useState("java");
  const editorRef = useRef(null);
  const [code, setCode] = useState("");
  const [stdin, setStdin] = useState(problem?.examples?.[0]?.input || "");
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("Write your solution, then run it with sample or custom input.");
  const [hintIndex, setHintIndex] = useState(0);
  const [showHints, setShowHints] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const progress = useMemo(() => loadProgress(), [refresh]);

  useEffect(() => { if (problem) { const template = problem.starterCode?.[language] || ""; setCode(template); setOutput(""); if (editorRef.current) editorRef.current.setValue(template); } }, [problem, language]);
  if (!problem) return <div className="panel empty-state"><strong>Problem not found</strong><Link to="/problems">Return to problems</Link></div>;

  function changeLanguage(next) { setLanguage(next); setOutput(""); setMessage(`Switched to ${languages[next].label}.`); }
  function resetCode() { const template = problem.starterCode?.[language] || ""; setCode(template); if (editorRef.current) editorRef.current.setValue(template); setOutput(""); setMessage("Editor reset to the original starter template."); }

  async function execute(input = stdin) {
    const result = await runCode({ sourceCode: code, languageId: languages[language].id, stdin: input });
    return result;
  }
  async function runCurrent() {
    if (running) return;
    setRunning(true); setOutput(""); setMessage("Running with CPU, memory and output limits...");
    try {
      const result = await execute();
      const stdout = result.stdout || "";
      const errorText = result.stderr || result.compile_output || result.message || "";
      setOutput(stdout || errorText || (result.status?.id === 3 ? "Program completed successfully with no output." : result.status?.description || "No output returned."));
      const passed = result.status?.id === 3;
      const status = result.status?.description || "Unknown status";
      setMessage(passed ? "Execution finished. Run Submit to validate the sample tests." : `Execution ${status.toLowerCase()}.`);
      recordAttempt({ problemId: problem.id, language, status: passed ? "executed" : "failed", kind: "run" });
      setRefresh(x => x + 1);
    } catch (error) { setMessage(error.message || "Execution failed."); setOutput("Execution service error. Check the Judge0 endpoint and your network connection."); recordAttempt({ problemId: problem.id, language, status: "error", kind: "run" }); setRefresh(x => x + 1); }
    finally { setRunning(false); }
  }
  async function submitSolution() {
    if (running) return;
    if (!problem.examples?.length) { setMessage("No sample tests are configured for this problem yet."); return; }
    setRunning(true); setOutput(""); setMessage(`Checking ${problem.examples.length} sample test(s)...`);
    try {
      const results = [];
      for (let i = 0; i < problem.examples.length; i++) {
        const test = problem.examples[i];
        const result = await execute(test.input);
        const actual = (result.stdout || "").trim();
        const expected = (test.output || "").trim();
        const ok = result.status?.id === 3 && actual === expected;
        results.push({ index: i + 1, ok, actual, expected, status: result.status?.description || "Unknown status", error: result.stderr || result.compile_output || "" });
        if (!ok) break;
      }
      const allPassed = results.length === problem.examples.length && results.every(item => item.ok);
      setOutput(results.map(r => `Test ${r.index}: ${r.ok ? "PASSED" : "FAILED"}\nExpected: ${r.expected || "(empty)"}\nActual: ${r.actual || r.error || "(no output)"}\nStatus: ${r.status}`).join("\n\n"));
      recordAttempt({ problemId: problem.id, language, status: allPassed ? "accepted" : "wrong-answer", kind: "submit", passedTests: results.filter(r => r.ok).length, totalTests: problem.examples.length });
      if (allPassed) { markSolved(problem.id); setMessage("Accepted: all configured sample tests passed. This is sample validation, not hidden-test judging."); }
      else setMessage(`Not accepted: ${results.filter(r => r.ok).length}/${problem.examples.length} sample test(s) passed.`);
      setRefresh(x => x + 1);
    } catch (error) { setMessage(error.message || "Submission failed."); setOutput("The execution service did not return a valid result. Try again later."); recordAttempt({ problemId: problem.id, language, status: "error", kind: "submit" }); setRefresh(x => x + 1); }
    finally { setRunning(false); }
  }
  function checkExamples() { setStdin(problem.examples?.[0]?.input || ""); setMessage("Sample input loaded."); }

  return <div className="workspace-page">
    <div className="workspace-topline"><Link to="/problems" className="back-link"><ArrowLeft size={16}/> All problems</Link><button className={`bookmark-button ${progress.bookmarkedProblemIds.includes(problem.id)?"saved":""}`} onClick={()=>{toggleBookmark(problem.id);setRefresh(x=>x+1)}}><Bookmark size={16}/> {progress.bookmarkedProblemIds.includes(problem.id)?"Saved":"Save problem"}</button></div>
    <div className="workspace-grid">
      <section className="panel problem-description">
        <div className="problem-title-row"><div><span className="eyebrow">{problem.topic}</span><h2>{problem.title}</h2></div><DifficultyBadge level={problem.difficulty}/></div>
        {progress.solvedProblemIds.includes(problem.id)&&<div className="solved-banner"><CheckCircle2 size={16}/> Sample tests accepted in this browser</div>}
        <p className="description-text">{problem.description}</p><h3>Input format</h3><p>{problem.inputFormat}</p><h3>Output format</h3><p>{problem.outputFormat}</p>
        <h3>Example</h3>{problem.examples.map((ex,i)=><div className="example-box" key={i}><div><strong>Input</strong><pre>{ex.input}</pre></div><div><strong>Expected output</strong><pre>{ex.output}</pre></div></div>)}
        <button className="hint-toggle" onClick={()=>setShowHints(!showHints)}><Lightbulb size={16}/> Progressive hints <ChevronDown size={15}/></button>
        {showHints&&<div className="hint-box"><p>{problem.hints[ Math.min(hintIndex,problem.hints.length-1)]}</p><button className="text-link" onClick={()=>setHintIndex(x=>Math.min(x+1,problem.hints.length-1))}>Next hint <ChevronRight size={14}/></button></div>}
      </section>
      <section className="editor-panel">
        <div className="editor-toolbar"><div className="editor-language"><span className="live-dot"/> Code editor <select value={language} onChange={e=>changeLanguage(e.target.value)}>{Object.entries(languages).map(([key,item])=><option key={key} value={key}>{item.label}</option>)}</select></div><button className="editor-tool" onClick={resetCode} type="button"><RotateCcw size={14}/> Reset</button></div>
        <div className="monaco-wrap"><Editor height="430px" language={languages[language].monaco} theme="vs-dark" value={code} onMount={editor => { editorRef.current = editor; }} onChange={value=>setCode(value??"")} options={{fontSize:14,minimap:{enabled:false},automaticLayout:true,scrollBeyondLastLine:false,tabSize:4,wordWrap:"on",padding:{top:16},readOnly:false}}/></div>
        <div className="input-area"><div className="input-heading"><strong>Custom input (stdin)</strong><button onClick={checkExamples}>Load example</button></div><textarea value={stdin} onChange={e=>setStdin(e.target.value)} rows={3} placeholder="Enter input for your program..."/></div>
        <div className="run-toolbar"><span className="run-note">Judge0 · 2s CPU · 4s wall time · capped output</span><div className="editor-actions"><button className="run-button secondary-run" onClick={runCurrent} disabled={running}><Play size={15} fill="currentColor"/>{running?"Running...":"Run code"}</button><button className="run-button" onClick={submitSolution} disabled={running}><Send size={14}/>{running?"Checking...":"Submit"}</button></div></div>
        <div className="output-panel"><div className="output-heading"><strong>Output / Test results</strong><span>{message}</span></div><pre>{output || "Run output and sample test results will appear here."}</pre></div>
      </section>
    </div>
  </div>;
}
