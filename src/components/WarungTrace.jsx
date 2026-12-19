import React, { useEffect, useState } from 'react';
import CodePanel from './CodePanel';
import './warung-trace.css';

const orders = [
  { cup: '$cawan1', kind: 'O ais', sweetness: 'kurang manis' },
  { cup: '$cawan2', kind: 'tarik', sweetness: 'kaw' },
];

function buildTrace(mode) {
  const givesCup = mode === 'return';
  const lines = [
    '<?php', 'function bancuhTeh($jenis, $manis) {',
    '    ' + mode + ' "Teh " . $jenis . ", " . $manis;', '}',
    ...orders.map(({ cup, kind, sweetness }) => cup + ' = bancuhTeh("' + kind + '", "' + sweetness + '");'),
    'echo $cawan1 . "<br>";', 'echo $cawan2 . " + roti canai";',
  ];
  const steps = [];
  let output = '';
  const cups = {};
  function add(line, message, token, from, to, order) {
    steps.push({ line, message, token, from, to, order, cups: { ...cups }, output });
  }
  add(2, 'The recipe is defined. Step forward to place the first order.', 'Order slip', 0, 0);
  orders.forEach((order, i) => {
    const { cup, kind, sweetness } = order;
    const tea = 'Teh ' + kind + ', ' + sweetness;
    add(5+i, 'The caller sends the two arguments in order.', kind + ' · ' + sweetness, 0, 1, order);
    add(2, 'Inside the function, $jenis takes the first argument and $manis takes the second.', 'Mix tea', 1, 1, order);
    if (!givesCup) output += tea;
    add(3, givesCup ? 'return sends the finished tea description back to the call.' : 'echo prints the tea description in the browser while the function is still running.',
      givesCup ? '☕ Tea' : 'Printed tea', 1, givesCup ? 0 : 2, order);
    cups[cup] = givesCup ? tea : 'null';
    add(givesCup ? 5+i : 4, givesCup ? 'The caller stores the returned string in ' + cup + '.' : 'The function ends without a return statement. The caller stores null in ' + cup + '.',
      givesCup ? '☕ Stored' : 'null', givesCup ? 0 : 1, 0);
  });
  output += (givesCup ? cups.$cawan1 : '') + '\n';
  add(7, 'The caller prints the first cup and a line break. A null cup contributes no text.', 'Print line', 0, 2);
  output += (givesCup ? cups.$cawan2 : '') + ' + roti canai';
  add(8, givesCup ? 'The second cup still holds the tea description, so the caller can add the food order.' : 'Both teas were printed earlier. The second cup holds null, so this line prints just the food suffix.', 'Print order', 0, 2);
  return { lines, steps };
}

const traces = { return: buildTrace('return'), echo: buildTrace('echo') };

export default function WarungTrace() {
  const [mode, setMode] = useState('return');
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { steps, lines } = traces[mode];
  const step = steps[index];
  const last = index === steps.length - 1;

  useEffect(() => {
    if (!playing || last) return;
    const timer = setTimeout(() => {
      setIndex(index + 1);
      if (index + 2 === steps.length) setPlaying(false);
    }, 2600);
    return () => clearTimeout(timer);
  }, [playing, index, last, steps]);

  function go(i) { setPlaying(false); setIndex(i); }
  return (
    <div className="warung-trace">
      <p>Run the orders with <code>return</code>, then switch to <code>echo</code>. Watch where the tea goes and when the browser first shows text.</p>
      <fieldset><legend>Inside the function</legend>
        {Object.keys(traces).map(choice => <label key={choice}><input type="radio" name="warung-mode" checked={mode === choice} onChange={() => { setMode(choice); go(0); }} /> <code>{choice}</code></label>)}
      </fieldset>
      <div className="warung-stations"><strong>Caller</strong><strong>Pak Din</strong><strong>Browser</strong></div>
      <div className="warung-track" aria-hidden="true">
        <div key={mode + index} className="warung-parcel" style={{ '--from': step.from * 100 + '%', '--to': step.to * 100 + '%' }}><span>{step.token}</span></div>
      </div>
      <p aria-live="polite"><strong>Step {index + 1}/{steps.length}.</strong> {step.message}</p>
      {step.order && <p><code>$jenis = "{step.order.kind}"</code> · <code>$manis = "{step.order.sweetness}"</code></p>}
      <div className="warung-values">
        <div><strong>Caller’s cups</strong>{orders.map(({ cup }) => <div key={cup}><code>{cup}</code> · {step.cups[cup] ?? 'unassigned'}</div>)}</div>
        <div><strong>Browser output</strong><samp>{step.output || '(empty)'}</samp></div>
      </div>
      <div className="guest-controls">
        <button className="button outline" disabled={!index} onClick={() => go(index-1)}>Previous</button>
        <button className="button primary" disabled={last} onClick={() => go(index+1)}>Next step</button>
        <button className="button outline" onClick={() => { if (last) setIndex(0); setPlaying(!playing); }}>{playing ? 'Pause' : last ? 'Replay' : 'Play'}</button>
        <button className="button outline" onClick={() => go(0)}>Restart</button>
      </div>
      <CodePanel filename="warung.php" lines={lines} highlight={step.line} />
    </div>
  );
}
