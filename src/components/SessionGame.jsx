import React, { useState } from 'react';
import './session-game.css';

const rounds = [
  {
    title: 'Build the successful login',
    file: 'login.php',
    intro: 'The form values already match. Put these lines inside the successful credential check.',
    labels: ['Save the username', 'Send the browser to welcome.php', 'Stop this request'],
    code: ["$_SESSION['username'] = $username;", "header('Location: welcome.php');", 'exit;'],
  },
  {
    title: 'Build the welcome screen',
    file: 'welcome.php',
    intro: 'The page has loaded config.php and checked the session. Read the name, load the banner, then print the greeting.',
    labels: ['Read the session', 'Load the shared header', 'Your final line'],
    code: ["$name = $_SESSION['username'];", "include __DIR__ . '/includes/header.php';", 'echo "Welcome, " . htmlspecialchars($name) . "!";'],
  },
];

function Magnets({ round, next }) {
  const [slots, setSlots] = useState([null, null, null]);
  const [selected, select] = useState(null);
  const [prediction, predict] = useState('');
  const [message, say] = useState('');
  function place(slot, token) {
    if (![0, 1, 2].includes(token)) return;
    setSlots(slots.map((old, i) => i === slot ? token : old === token ? null : old));
    select(null);
    say('');
  }
  function check() {
    const wrong = slots.findIndex((token, i) => token !== i);
    if (wrong >= 0) return say('Look again at slot ' + (wrong + 1) + ': ' + round.labels[wrong] + '.');
    if (round === rounds[1] && prediction.trim() !== 'Welcome, azlan!') return say('Read the exact words and punctuation around the stored username.');
    next();
  }
  return <>
    <h3>{round.title}</h3><p>{round.intro} Tap a magnet, then a slot, or drag it into place.</p>
    <div className="sg-pool">{[2, 0, 1].filter(i => !slots.includes(i)).map(i =>
      <button type="button" key={i} draggable aria-pressed={selected === i} onClick={() => select(i)}
        onDragStart={e => e.dataTransfer.setData('text/plain', String(i))}><code>{round.code[i]}</code></button>)}</div>
    <strong>{round.file}</strong>
    <ol className="sg-slots">{round.labels.map((label, i) => <li key={label}>
      <button type="button" onDragOver={e => e.preventDefault()} onDrop={e => {
        e.preventDefault();
        const data = e.dataTransfer.getData('text/plain');
        if (/^[012]$/.test(data)) place(i, Number(data));
      }} onClick={() => {
        if (selected !== null) place(i, selected);
        else if (slots[i] !== null) { setSlots(slots.map((v,j) => i === j ? null : v)); say('Magnet returned to the tray.'); }
      }}>{label}<code>{slots[i] === null ? 'Place a magnet' : round.code[slots[i]]}</code></button>
    </li>)}</ol>
    {round === rounds[1] && <label>Predict the exact greeting <input value={prediction} onChange={e => predict(e.target.value)} /></label>}
    <button type="button" onClick={check}>Run these lines</button><p role="status">{message}</p>
  </>;
}

const files = ['login.php', 'welcome.php', 'includes/config.php', 'includes/header.php', 'includes/footer.php'];

export default function SessionGame() {
  const [step, setStep] = useState(0);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [failures, setFailures] = useState([]);
  const [message, say] = useState('');
  const next = () => { say(''); setStep(step + 1); };
  function tryFailure(name) {
    setFailures(previous => previous.includes(name) ? previous : [...previous, name]);
    say(name === 'password' ? 'login.php → credentials do not match → stay on login.php. No username is saved.'
      : 'welcome.php → no username in the session → redirect to login.php.');
  }
  return <section className="session-game" id="session-magnet-game" aria-labelledby="sg-title">
    <h2 id="sg-title">Build a two-page login</h2>
    <p>10-minute magnet game · How does the welcome page know who signed in?</p>
    <div className="sg-map" aria-label="Login journey">
      <div><strong>login.php</strong><small>Check the form</small></div><span aria-hidden="true">→</span>
      <div><strong>PHP session</strong><small>{step ? "username = azlan" : 'No username yet'}</small></div><span aria-hidden="true">→</span>
      <div><strong>welcome.php</strong><small>{step ? 'Welcome, azlan!' : 'Waiting for login'}</small></div>
    </div>
    {step === 0 && <form onSubmit={e => {
      e.preventDefault();
      if (username === 'azlan' && password === '123azlan') next();
      else say('Still on login.php. Try the demo username and password.');
    }}><h3>Try the student login</h3><p>Use <b>azlan</b> and the demo password <b>123azlan</b>.</p>
      <label>Username <input value={username} onChange={e => setUsername(e.target.value)} /></label>
      <label>Password <input type="password" value={password} onChange={e => setPassword(e.target.value)} /></label>
      <button>Log in</button></form>}
    {(step === 1 || step === 2) && <Magnets key={step} round={rounds[step - 1]} next={next} />}
    {step === 3 && <><h3>Test two fresh visits</h3><p>The diagram above shows your successful login. Try each case below in a separate empty session.</p>
      <button onClick={() => tryFailure('password')}>{failures.includes('password') && '✓ '}Submit a wrong password</button>
      <button onClick={() => tryFailure('direct')}>{failures.includes('direct') && '✓ '}Open welcome.php before login</button>
      {failures.length === 2 && <button onClick={next}>Continue to shared files</button>}</>}
    {step >= 4 && <>
      <h3>{step === 4 ? 'Rename the shared banner' : step === 5 ? 'Final challenge: update both footers' : 'Portal complete!'}</h3>
      <p>{step === 4 ? 'Both pages include the same header. Choose the file to rename Student Portal to Campus Portal.' : step === 5 ? 'Change Student Office to Campus Help Desk on both screens. Which single file do you edit?' : 'One footer edited · two pages updated.'}</p>
      <div className="sg-pages">{['login.php','welcome.php'].map((file,i) => <div key={file}><small>{file}</small>
        <strong>{step > 4 ? 'Campus Portal' : 'Student Portal'}</strong><p>{i ? 'Welcome, azlan!' : 'Username · Password'}</p>
        <small>{step === 6 ? 'Campus Help Desk' : 'Student Office'}</small></div>)}</div>
      {step < 6 ? <div className="sg-pool">{files.map(file => <button key={file} onClick={() => {
        if (file === files[step === 4 ? 3 : 4]) next();
        else say('Look for the shared file that draws the ' + (step === 4 ? 'top' : 'bottom') + ' of each page.');
      }}>{file}</button>)}</div> : <button onClick={() => {setStep(0); setUsername(''); setPassword(''); setFailures([]); say('');}}>Play again</button>}
    </>}
    <p role="status">{message}</p>
    <details><summary>Run the five files in XAMPP</summary><p>Start Apache. Extract mini_portal into htdocs and open localhost/mini_portal/login.php in your browser. Sign in with azlan and 123azlan. Try welcome.php in a fresh private window to test the login guard.</p><a href="/labs/mini-portal.zip" download>Download the five-file PHP portal (.zip)</a></details>
  </section>;
}
