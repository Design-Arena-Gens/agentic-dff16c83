"use client";

import { useState } from 'react';

export default function Page() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function runAutomation() {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await fetch(`/api/run`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setResult(JSON.stringify(data, null, 2));
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Indian Digital Frauds Automation</h1>
      <p className="small">Research recent fraud news in India, auto-generate posts and images, and publish via Buffer.</p>

      <div className="card" style={{ marginTop: 16 }}>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn" onClick={runAutomation} disabled={loading}>
            {loading ? 'Running?' : 'Run automation now'}
          </button>
          <a className="btn" href="/api/research" target="_blank" rel="noreferrer">Preview research JSON</a>
        </div>
        <p className="small" style={{ marginTop: 12 }}>
          Publishing requires environment variables for Buffer. If missing, the run will skip publishing safely.
        </p>
      </div>

      {error && (
        <div className="card" style={{ marginTop: 16, borderColor: '#fecaca' }}>
          <strong>Error</strong>
          <pre>{error}</pre>
        </div>
      )}

      {result && (
        <div className="card" style={{ marginTop: 16 }}>
          <strong>Result</strong>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{result}</pre>
        </div>
      )}

      <hr />
      <div className="grid">
        <div className="card">
          <strong>Environment</strong>
          <ul>
            <li>OPENAI_API_KEY (optional)</li>
            <li>BUFFER_ACCESS_TOKEN (optional)</li>
            <li>BUFFER_PROFILE_ID (optional)</li>
            <li>RUN_SECRET (optional, protects /api/run via header)</li>
          </ul>
        </div>
        <div className="card">
          <strong>Endpoints</strong>
          <ul>
            <li><code>/api/research</code>: Fetch and filter RSS sources</li>
            <li><code>/api/generate-post</code>: Generate post text</li>
            <li><code>/api/og-image</code>: Generate on-the-fly image</li>
            <li><code>/api/publish-buffer</code>: Publish an update</li>
            <li><code>/api/run</code>: Orchestrate end-to-end</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
