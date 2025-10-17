const form = document.getElementById("gen-form");
const results = document.getElementById("results");

function renderSnippet(snippet) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>${snippet.name}</h3>
    <p>${snippet.description}</p>
    <p class="meta"><strong>Complexity:</strong> ${snippet.complexity}</p>
    <details open>
      <summary>Pseudocode</summary>
      <pre><code>${snippet.pseudocode}</code></pre>
    </details>
    <details>
      <summary>Code stub (${snippet.language})</summary>
      <pre><code>${snippet.code}</code></pre>
    </details>
    <details>
      <summary>Tests</summary>
      <pre><code>${snippet.tests}</code></pre>
    </details>
    <ul>${(snippet.tips||[]).map(t => `<li>${t}</li>`).join("")}</ul>
  `;
  results.appendChild(card);
}

function clearResults() {
  results.innerHTML = "";
}

function getPayload() {
  return {
    keyword: document.getElementById("keyword").value || null,
    count: Number(document.getElementById("count").value),
    boost: Number(document.getElementById("boost").value),
    idempotencyKey: crypto.randomUUID(),
  };
}

async function generateOnce(payload) {
  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text);
  }
  return res.json();
}

function streamGenerate(params) {
  const usp = new URLSearchParams(params);
  const es = new EventSource(`/api/generate/stream?${usp.toString()}`);
  es.onmessage = (evt) => {
    try {
      const msg = JSON.parse(evt.data);
      if (msg.snippet) renderSnippet(msg.snippet);
    } catch {}
  };
  es.addEventListener("item", (evt) => {
    const data = JSON.parse(evt.data);
    renderSnippet(data.snippet);
  });
  es.addEventListener("done", () => {
    es.close();
  });
  es.onerror = () => {
    es.close();
  };
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearResults();
  const payload = getPayload();
  const stream = document.getElementById("stream").checked;

  if (stream) {
    const params = { ...payload };
    // GET-friendly
    if (params.keyword == null) delete params.keyword;
    streamGenerate(params);
    return;
  }

  try {
    const data = await generateOnce(payload);
    (data.items || []).forEach(renderSnippet);
  } catch (err) {
    const pre = document.createElement("pre");
    pre.textContent = `Error: ${err}`;
    results.appendChild(pre);
  }
});
