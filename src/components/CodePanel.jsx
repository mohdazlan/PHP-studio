import React, { useState } from 'react';

/**
 * CodePanel — dark-themed code block with:
 *   - macOS-style title bar + filename
 *   - line numbers
 *   - optional highlighted (error) line
 *   - copy-to-clipboard button
 *
 * Props:
 *   filename  string   — shown in the title bar
 *   lines     string[] — each line of code
 *   highlight number   — 1-based line number to highlight (optional)
 *   label     string   — annotation shown on highlighted line (optional)
 */
export default function CodePanel({ filename = 'example.php', lines = [], highlight, label }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard?.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  return (
    <div className="code-panel">
      <div className="code-panel-header">
        <div className="code-panel-dots" aria-hidden="true">
          <i /><i /><i />
        </div>
        <span className="code-panel-filename">{filename}</span>
        <button className="code-panel-copy" onClick={handleCopy} aria-label="Copy code">
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <pre aria-label={`Code: ${filename}`}>
        <code>
          {lines.map((line, idx) => {
            const lineNum = idx + 1;
            const isHighlighted = highlight && lineNum === highlight;
            return (
              <span
                key={idx}
                className={`code-line${isHighlighted ? ' highlighted' : ''}`}
              >
                <span className="line-number">{lineNum}</span>
                <span className="line-code">{line}</span>
                {isHighlighted && label && (
                  <span className="line-label">{label}</span>
                )}
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
