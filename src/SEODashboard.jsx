
import React, { useState } from "react";

export default function SEODashboard() {
  const [url, setUrl] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAudit = async () => {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(
  `https://seo-audit-api-github.onrender.com/audit?url=${encodeURIComponent(
    url
  )}&keyword=${encodeURIComponent(keyword)}`,
  {
    method: "POST"
  }
);

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Audit failed", error);
      setResult({ error: "Audit failed. Please try again." });
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: 'auto' }}>
      <h1>SEO Audit Dashboard</h1>
      <input
        type="text"
        placeholder="Enter website URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: '100%', marginBottom: 10, padding: 10 }}
      />
      <input
        type="text"
        placeholder="Keyword (optional)"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        style={{ width: '100%', marginBottom: 10, padding: 10 }}
      />
      <button onClick={handleAudit} disabled={loading}>
        {loading ? "Auditing..." : "Run SEO Audit"}
      </button>

      {result && (
        <div style={{ marginTop: 20 }}>
          {result.error ? (
            <p style={{ color: 'red' }}>{result.error}</p>
          ) : (
            <div style={{ whiteSpace: 'pre-wrap' }}>
              <h2>On-Page SEO</h2>
              <p><strong>Title:</strong> {result.on_page_seo?.title}</p>
              <p><strong>Meta Description:</strong> {result.on_page_seo?.meta_description}</p>
              <p><strong>Images Missing ALT:</strong> {result.on_page_seo?.images_missing_alt}</p>
              <p><strong>Keyword Found:</strong> {String(result.on_page_seo?.keyword_found)}</p>

              <h2>Keyword Density</h2>
              <p>{result.keyword_density}%</p>

              <h2>Broken Links</h2>
              <ul>
                {result.broken_links?.map((link, idx) => (
                  <li key={idx}>{link}</li>
                ))}
              </ul>

              <h2>Lighthouse SEO Score</h2>
              <p>{result.lighthouse_audit?.seo_score}</p>

              <h2>Sitemap</h2>
              <textarea value={result.sitemap} rows={10} style={{ width: '100%' }} readOnly />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
