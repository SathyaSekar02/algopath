const API_BASE = (import.meta.env.VITE_JUDGE0_URL || "https://ce.judge0.com").replace(/\/$/, "");
const API_KEY = import.meta.env.VITE_JUDGE0_API_KEY;
const MAX_OUTPUT_CHARS = 4000;
const MAX_POLL_ATTEMPTS = 60;
const POLL_INTERVAL_MS = 500;

function truncate(value) {
  if (typeof value !== "string" || value.length <= MAX_OUTPUT_CHARS) return value;
  return value.slice(0, MAX_OUTPUT_CHARS) + "\n\n[AlgoPath truncated output to protect the browser.]";
}

export async function runCode({ sourceCode, languageId, stdin = "" }) {
  if (!sourceCode?.trim()) throw new Error("The editor is empty. Add your solution before running it.");
  const headers = { "Content-Type": "application/json" };
  if (API_KEY) headers["X-Auth-Token"] = API_KEY;
  const controller = new AbortController();
  const requestTimeout = setTimeout(() => controller.abort(), 12000);
  let response;
  try {
    response = await fetch(`${API_BASE}/submissions/?base64_encoded=false&wait=false`, {
      method: "POST", headers, signal: controller.signal,
      body: JSON.stringify({
        source_code: sourceCode,
        language_id: languageId,
        stdin,
        cpu_time_limit: 2,
        cpu_extra_time: 1,
        wall_time_limit: 4,
        memory_limit: 128000,
        stack_limit: 64000,
        max_file_size: 32,
        enable_per_process_and_thread_time_limit: true,
        number_of_runs: 1
      })
    });
  } catch (error) {
    if (error.name === "AbortError") throw new Error("Judge0 did not accept the request within 12 seconds. Check the service or try again.");
    throw new Error("Could not connect to Judge0. Check your internet connection or API endpoint.");
  } finally { clearTimeout(requestTimeout); }
  if (!response.ok) throw new Error(`Judge0 submission failed (${response.status}). The public service may be busy or rate-limited.`);
  const payload = await response.json();
  if (!payload.token) throw new Error("Judge0 did not return an execution token.");

  for (let attempt = 0; attempt < MAX_POLL_ATTEMPTS; attempt++) {
    await new Promise(resolve => setTimeout(resolve, POLL_INTERVAL_MS));
    const poll = await fetch(`${API_BASE}/submissions/${encodeURIComponent(payload.token)}?base64_encoded=false`, { headers: API_KEY ? { "X-Auth-Token": API_KEY } : {} });
    if (!poll.ok) throw new Error(`Could not retrieve execution result (${poll.status}).`);
    const result = await poll.json();
    if (result.status?.id > 2) {
      for (const key of ["stdout", "stderr", "compile_output", "message"]) result[key] = truncate(result[key]);
      if (result.status.id === 5) result.message = result.message || "Time Limit Exceeded: the program ran longer than the allowed time.";
      if (result.status.id === 12) result.message = result.message || "Output Limit Exceeded: the program produced too much output.";
      return result;
    }
  }
  throw new Error("Execution is still queued after 30 seconds. The Judge0 service may be overloaded; try again shortly.");
}
