// The PHP source, visual cells and trace all use the same classroom records.
const results = {
  Aiman: { Web: 85, Database: 78, Networking: 90 },
  Balqis: { Web: 92, Database: 88, Networking: 81 },
  Chong: { Web: 70, Database: 65, Networking: 74 },
};
const rows = Object.entries(results);
const source = ['<?php', '$results = [', ...rows.map(([name, marks]) =>
  "  '" + name + "' => [" + Object.entries(marks).map(([key, value]) => "'" + key + "' => " + value).join(', ') + '],'
), '];', 'foreach ($results as $name => $marks) {',
  '  foreach ($marks as $subject => $mark) {',
  '    echo "$name · $subject · $mark<br>";', '  }', '}'];
const code = document.querySelector('#code');
const lines = source.map(text => {
  const line = document.createElement('span');
  line.textContent = text;
  code.append(line);
  return line;
});
const outerLine = source.indexOf('foreach ($results as $name => $marks) {');
const steps = [{ message: 'Predict the first student and their first subject, then select Next step.', line: 1 }];
rows.forEach(([name, marks], row) => {
  steps.push({ row, line: outerLine, message: 'Outer loop: $name is ' + name + '. $marks holds all three subject–mark pairs. Which pair comes first?' });
  Object.entries(marks).forEach(([subject, mark], col) => {
    steps.push({ row, col, line: outerLine + 1, message: 'Inner loop: $name is still ' + name + '. $subject is ' + subject + ' and $mark is ' + mark + '. Predict the output.' });
    const output = name + ' · ' + subject + ' · ' + mark;
    steps.push({ row, col, line: outerLine + 2, output, message: 'Echo adds one line. ' + (col < 2 ? 'The next pass stays with ' + name + '.' : 'This student’s subjects are finished. Control returns to the outer loop.') });
  });
});
steps.push({ message: 'Finished. The outer loop visited three students. The inner loop printed three marks per student, giving nine output lines.' });

function createBoard() {
  const stage = document.querySelector('#stage');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({antialias:true, alpha:true}); }
  catch { stage.hidden = true; return () => {}; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  stage.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-7,7,2.5,-2.5,.1,50);
  camera.position.set(0,1.8,12);
  camera.lookAt(0,0,0);
  const cells = [];
  function tile(text, row, col) {
    const canvas = document.createElement('canvas');
    canvas.width = 384; canvas.height = 120;
    const ctx = canvas.getContext('2d');
    const texture = new THREE.CanvasTexture(canvas);
    const face = new THREE.MeshBasicMaterial({map:texture});
    const edge = new THREE.MeshBasicMaterial({color:0x69766a});
    const tile = new THREE.Mesh(new THREE.BoxGeometry(3,.92,.25), [edge,edge,edge,edge,face,edge]);
    tile.position.set((col-.5)*3.2,(1-row)*1.25,0);
    scene.add(tile);
    cells.push(step => {
      const selected = step.row === row;
      const focus = selected && (col === -1 || step.col === col);
      tile.position.z = focus ? .65 : selected ? .25 : 0;
      ctx.fillStyle = focus ? '#29513e' : selected ? '#f6d992' : '#ffffff';
      ctx.fillRect(0,0,384,120);
      ctx.font = 'bold 38px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = focus ? 'white' : '#21392d';
      ctx.fillText(text,192,60);
      texture.needsUpdate = true;
    });
  }
  rows.forEach(([name, marks], row) => {
    tile(name,row,-1);
    Object.entries(marks).forEach(([subject,mark],col) => tile(subject+' '+mark,row,col));
  });
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const halfWidth = Math.max(6.7, 2.3*w/h);
    camera.left = -halfWidth; camera.right = halfWidth;
    camera.top = halfWidth*h/w; camera.bottom = -camera.top;
    camera.updateProjectionMatrix(); renderer.setSize(w,h,false);
    renderer.render(scene,camera);
  }
  new ResizeObserver(resize).observe(stage);
  return step => { cells.forEach(update => update(step)); resize(); };
}

const draw = createBoard();
let index = 0;
function show(i) {
  index = i;
  const step = steps[i];
  document.querySelector('#status').textContent = step.message;
  document.querySelector('#output').textContent = steps.slice(0,i+1).filter(s => s.output).map(s => s.output).join('\n') || '(No output yet)';
  lines.forEach((line,n) => line.classList.toggle('active', n === step.line));
  document.querySelector('#prev').disabled = i === 0;
  document.querySelector('#next').disabled = i === steps.length-1;
  draw(step);
}
document.querySelector('#next').onclick = () => show(index+1);
document.querySelector('#prev').onclick = () => show(index-1);
document.querySelector('#reset').onclick = () => show(0);
show(0);
