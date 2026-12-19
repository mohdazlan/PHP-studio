import React, { useEffect, useState } from 'react';
import clinic from '../examples/klinik.php?raw';
import CodePanel from './CodePanel';
import { InlineText } from './LessonText';
import './bmi-trace.css';

const categoryBranches = [
  { below: 18.5, line: 11, label: 'Kurang berat badan' },
  { below: 25, line: 12, label: 'Normal' },
  { below: 30, line: 13, label: 'Lebih berat badan' },
  { below: Infinity, line: 14, label: 'Obes' },
];

// Line numbers refer to the runnable klinik.php shown below the trace.
function traceRecord(weight) {
  const bmi = weight / (1.70 * 1.70);
  const number = bmi.toFixed(5) + '…';
  const displayed = bmi.toFixed(1);
  const category = categoryBranches.find(branch => bmi < branch.below);
  const message = 'Kategori dalam latihan ini: ' + category.label;
  return [
    {
      caller: 24, fn: 6, values: [weight + ' kg', '1.70 m'],
      note: 'The inputs passed isInputSah(). The first argument fills $berat and the second fills $tinggi.',
    },
    {
      caller: 24, fn: 7, returns: true, values: [number],
      note: 'Divide ' + weight + ' by (1.70 × 1.70). The caller stores the full result in $bmi.',
    },
    {
      caller: 25, fn: 10, values: [number],
      note: 'The caller passes that same number to kategoriBMI(). Which return line will PHP reach?',
    },
    {
      caller: 25, fn: category.line, returns: true, values: [category.label],
      note: 'PHP stops at the first return it reaches. The caller stores the text in $kategori.',
    },
    {
      caller: 26, values: [displayed], output: displayed,
      note: 'number_format() rounds the value for display. The stored number in $bmi keeps its precision.',
    },
    {
      caller: 27, fn: 17, values: [category.label],
      note: 'The third function receives the category text. Its parameter is called $kategori.',
    },
    {
      caller: 27, fn: 18, returns: true, values: [message],
      note: 'The dot joins the opening words to the category. The complete string returns to the echo statement.',
    },
    {
      caller: 27, values: [message], output: displayed + '\n' + message,
      note: 'The caller prints the returned sentence under the number. Try another weight and predict which return line will change.',
    },
  ];
}

function SourceLine({ label, line, lines }) {
  return (
    <div className="bmi-source">
      <small>{label} · Line {line}</small>
      <code>{lines[line - 1].trim()}</code>
    </div>
  );
}

export default function BmiTrace() {
  const [weight, setWeight] = useState(70);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const lines = clinic.trimEnd().replace('$berat = 70;', '$berat = ' + weight + ';').split('\n');
  const steps = traceRecord(weight);
  const step = steps[index];
  const last = index === steps.length - 1;

  function go(next) {
    setPlaying(false);
    setIndex(next);
  }

  useEffect(() => {
    if (!playing || last) return;
    const timer = setTimeout(() => {
      setIndex(index + 1);
      if (index + 2 === steps.length) setPlaying(false);
    }, 3400);
    return () => clearTimeout(timer);
  }, [playing, index, last, steps.length]);

  return (
    <>
      <section className="bmi-trace" aria-label="BMI function animation">
        <div className="bmi-toolbar">
          <label>Weight <select value={weight} onChange={event => {
            setWeight(Number(event.target.value));
            go(0);
          }}>
            {[50, 70, 85, 100].map(kg => <option key={kg} value={kg}>{kg} kg</option>)}
          </select></label>
          <span>Height 1.70 m</span>
          <strong>Step {index + 1} of {steps.length}</strong>
        </div>
        <div className="guest-controls">
          <button className="button outline" disabled={!index} onClick={() => go(index - 1)}>Previous</button>
          <button className="button primary" disabled={last} onClick={() => go(index + 1)}>Next step</button>
          <button className="button outline" onClick={() => {
            if (last) setIndex(0);
            setPlaying(!playing);
          }}>{playing ? 'Pause' : last ? 'Replay' : 'Play'}</button>
          <button className="button outline" onClick={() => go(0)}>Restart</button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <SourceLine label="Caller" line={step.caller} lines={lines} />
          <div key={weight + '-' + index} className={step.returns ? 'bmi-path bmi-up' : 'bmi-path'} data-playing={playing}>
            <span className="bmi-direction">{step.returns ? 'Return ↑' : step.output ? 'Print ↓' : 'Call ↓'}</span>
            {step.values.map(value => <div key={value} className="bmi-arrow"><samp>{value}</samp></div>)}
          </div>
          {step.output ? (
            <div className="bmi-source bmi-screen"><small>Browser output</small><samp>{step.output}</samp></div>
          ) : (
            <SourceLine label="Inside the function" line={step.fn} lines={lines} />
          )}
          <p><InlineText>{step.note}</InlineText></p>
        </div>
      </section>
      <CodePanel filename="klinik.php" lines={lines} highlight={step.fn ?? step.caller} />
    </>
  );
}
