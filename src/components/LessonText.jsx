import React from 'react';

// Backticks allow authors to mark any expression explicitly. The other alternatives
// cover the variable references and function calls in the original lesson data.
const inlinePHP = /(`[^`\n]+`|<\?php|\$[\w]+(?:\[[^\]\n]+\])*|\b[a-zA-Z_]\w*\((?:[^()\n]|\([^()\n]*\))*\))/g;

export function InlineText({ children }) {
  return String(children).split(inlinePHP).map((part, i) => i % 2
    ? <code className="php-inline" key={i}>{part.startsWith('`') ? part.slice(1, -1) : part}</code>
    : part);
}

export default function LessonText({ children }) {
  const nodes = [];
  let script = [];
  let fenced = false;
  function flush() {
    if (!script.length) return;
    nodes.push(<pre className="php-example" key={nodes.length}><code>{script.join('\n')}</code></pre>);
    script = [];
  }
  for (const line of children.split('\n')) {
    if (/^```(?:php)?$/.test(line.trim())) {
      flush();
      fenced = !fenced;
      continue;
    }
    if (fenced) { script.push(line); continue; }
    const entry = line.match(/^(.+?)\s+—\s+(.+)$/);
    if (entry && /^(?:\$|\w+\(|include |require |fopen )/.test(entry[1])) {
      flush();
      nodes.push(<p key={nodes.length}><code className="php-inline">{entry[1]}</code> — {entry[2]}</p>);
    } else if (/^\s*(?:<[^ ]|\/\/|[}\]]|["'][^"']+["']\s*=>|\[["']|(?:if|for|foreach|while)\s*\(.*\{\s*$|function \w+\(|(?:echo |return |\$\w|\w+\(|require_once |exit;).*;(?:\s*\/\/.*)?\s*$|\$\w+\s*=\s*\[\s*$)/.test(line)) {
      script.push(line);
    } else {
      flush();
      if (line) nodes.push(<p key={nodes.length}><InlineText>{line}</InlineText></p>);
    }
  }
  flush();
  return nodes;
}
