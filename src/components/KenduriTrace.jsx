import React, { useEffect, useState } from 'react';
import CodePanel from './CodePanel';

const guests = ['Ali', 'Siti', 'Ahmad', 'Nurul', 'Hasan', 'Aminah', 'Hafiz', 'Zainab'];
const script = [
  '<?php',
  "$guests = [" + guests.map(name => "'" + name + "'").join(', ') + "];",
  'foreach ($guests as $index => $name) {',
  '    $guestNumber = $index + 1;',
  '    echo "Guest $guestNumber: $name<br>";',
  '}',
];

export default function KenduriTrace() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = index === guests.length - 1;
  useEffect(() => {
    if (!playing) return;
    if (last) { setPlaying(false); return; }
    const timer = setTimeout(() => setIndex(index + 1), 1600);
    return () => clearTimeout(timer);
  }, [playing, index, last]);

  function go(i) { setPlaying(false); setIndex(i); }
  return (
    <section id="indexed-array" className="array-demo">
      <h3>Indexed array · Kenduri guest list</h3>
      <p>The host calls Ali guest 1. PHP finds Ali at index 0. Choose Next guest and predict Siti’s printed number before the highlight moves.</p>
      <ol className="guest-seats" aria-label="Guests in array order">
        {guests.map((name, i) => <li key={name} aria-current={i === index ? 'step' : undefined}><small>Index {i}</small><strong>{name}</strong></li>)}
      </ol>
      <p className="guest-round" aria-live="polite"><code>$index = {index}</code> → <code>$guestNumber = {index} + 1</code> → <strong>Guest {index + 1}: {guests[index]}</strong></p>
      <div className="guest-controls">
        <button className="button outline" disabled={!index} onClick={() => go(index - 1)}>Previous guest</button>
        <button className="button primary" disabled={last} onClick={() => go(index + 1)}>Next guest</button>
        <button className="button outline" onClick={() => { if (last) setIndex(0); setPlaying(!playing); }}>{playing ? 'Pause' : last ? 'Play again' : 'Play'}</button>
        <button className="button outline" onClick={() => go(0)}>Restart</button>
      </div>
      <CodePanel filename="kenduri.php" lines={script} />
      <details><summary>Browser output through this guest</summary><pre>{guests.slice(0,index+1).map((name,i) => 'Guest ' + (i+1) + ': ' + name).join('\n')}</pre></details>
    </section>
  );
}
