import { InlineText } from '../components/LessonText';
import React from 'react';
import KenduriTrace from './KenduriTrace';
import ArrayVisual from './ArrayVisual';
import CodePanel from './CodePanel';

const loopTasks = [
  {
    heading: 'Count the steps with for',
    prompt: 'Boleh kira? Write the counter, the result of the condition and the output for each round, including the last check.',
    code: `<?php
for ($step = 1; $step <= 5; $step++) {
    echo "Anak tangga $step<br>";
}`,
    check: 'Steps 1 to 5 print. At 6 the condition is false, so there is no sixth line. Change the loop to welcome 50 guests, then try a countdown from 10 to 1.',
  },
  {
    heading: 'Fill a tabung with while',
    prompt: 'Selagi belum cukup. You save RM5 each day until you have RM50. Predict the last two balances and the number of days.',
    code: `<?php
$tabung = 0;
$days = 0;
while ($tabung < 50) {
    $tabung += 5;
    $days++;
    echo "Day $days — RM$tabung<br>";
}`,
    check: 'Day 9 ends at RM45 and day 10 at RM50. Try starting with RM20. On paper, explain what would happen if the balance never changed.',
  },
  {
    heading: 'Visit each guest with foreach',
    prompt: 'Bagi setiap anak. Read “as $anak” as “panggil dia $anak”. Trace which name PHP assigns to $anak on each round.',
    code: `<?php
$senarai = ['Ali', 'Siti', 'Aina'];
foreach ($senarai as $anak) {
    echo "Duit raya untuk $anak<br>";
}`,
    check: 'Ali, Siti and Aina each get one line. Add two guests and run the same loop. Explain what makes it stop.',
  },
];

const arrayTasks = [
  ['Kenduri guest list', 'Ali, Siti, Ahmad, Nurul, Hasan and Aminah are coming. Add Hafiz and Zainab, number the guests from 1, count them and display the names alphabetically.', 'Eight guests. The sorted list starts with Ahmad and ends with Zainab.'],
  ['Kedai runcit bill', 'Beras costs RM28.50, gula RM3.20, minyak masak RM5.90 and tepung RM2.80. Look up gula by name. Price a basket of two beras, three gula and one minyak masak.', 'Gula costs RM3.20. The basket costs RM72.50.'],
  ['Mukah bus timetable', 'Store each trip with its time, destination, fare and spare seats. Use 07:00 Sibu (RM25, 12), 09:30 Bintulu (RM45, 0), 13:00 Sibu (RM25, 5) and 16:00 Miri (RM60, 20). Render all trips in an HTML table, then list the ones with seats.', 'The table has four trips. The available list has three, starting at 07:00, 13:00 and 16:00.'],
  ['Student results', 'In Web, Database and Networking, Aiman scored 85, 78, 90. Balqis scored 92, 88, 81 and Chong scored 70, 65, 74. Read one mark by student and subject, then calculate each average and find the highest.', 'Aiman averages 84.33, Balqis 87.00 and Chong 69.67. Balqis leads.'],
];

function Check({ children }) {
  return <details className="practice-check"><summary>Check your result</summary><p><InlineText>{children}</InlineText></p></details>;
}

export function LoopPractice() {
  return (
    <section className="practice-section">
      <h2>Trace one round at a time</h2>
      <p>How many lines of PHP would you need to welcome 500 guests? For each example, predict on paper, run the code in a local PHP file, then explain the first round and the stopping rule.</p>
      {loopTasks.map(({ heading, prompt, code, check }) => (
        <div className="practice-task" key={heading}>
          <h3>{heading}</h3><p><InlineText>{prompt}</InlineText></p>
          <CodePanel filename="loops.php" lines={code.split('\n')} />
          <Check>{check}</Check>
        </div>
      ))}
      <h3>Apply it to class marks</h3>
      <p>Store Ali 78, Siti 85, Ah Meng 62, Kumar 45, Aina 91 and Farid 55 under their names. Visit each name and mark, show LULUS for 50 or above and GAGAL otherwise, then report the average and highest scorer.</p>
      <Check>Six students average 69.33. Kumar is the only student below 50. Aina has the highest mark. Explain which variable accumulated the marks and which held just one mark.</Check>
    </section>
  );
}

export function ArrayAnimations() {
  React.useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
  }, []);
  return (
    <section className="practice-section">
      <h2>Array loop animations</h2>
      <nav aria-label="Jump to an array animation" className="guest-controls">
        <a href="#indexed-array">Indexed</a>
        <a href="#associative-array">Associative</a>
        <a href="#multidimensional-array">Multidimensional</a>
      </nav>
      <KenduriTrace />
      <ArrayVisual id="associative-array" title="Associative array · Kedai runcit stock" src="/visuals/foreach-stok.html">
        Choose Langkah to move one step, or Main to play. Follow beras into <code>$barang</code> and 12 into <code>$baki</code>. Before the second round, predict both variable values and the line that will appear. Use Ulang to replay.
      </ArrayVisual>
      <ArrayVisual id="multidimensional-array" title="Multidimensional array · Student results" src="/visuals/foreach-results.html">
        In the stock example each key led to one number. Here each student name leads to a whole row of marks. Select Next step to lift the current row, follow one subject and watch the output grow. After Aiman’s Web mark, predict which variable changes and which keeps its value.
      </ArrayVisual>
    </section>
  );
}

export function ArrayPractice() {
  return (
    <section className="practice-section">
      <h2>Sketch the data before you code</h2>
      <p>A kedai runcit owner looks up stock by item name. Sketch two columns for the item and its balance. Trace the key and value that <code>foreach</code> receives on each round.</p>
      <CodePanel filename="stok.php" lines={[
        '<?php', "$stok = ['beras' => 12, 'gula' => 30, 'minyak' => 8];",
        'foreach ($stok as $barang => $baki) {', '    echo "$barang: $baki unit<br>";', '}',
      ]} />
      <p>Add tepung with 15 units, display only balances below 10, then use <code>count()</code> to report how many different items the shop carries.</p>
      <Check>Only minyak appears in the low-stock list. The shop carries four different items.</Check>
      <h3>Choose a structure for each job</h3>
      <p>Draw the list or table you need. Name the key you would use for one lookup and explain your choice before writing the PHP.</p>
      {arrayTasks.map(([title, prompt, check]) => (
        <div key={title} className="practice-task">
          <h4>{title}</h4><p><InlineText>{prompt}</InlineText></p><Check>{check}</Check>
        </div>
      ))}
      <details className="practice-check">
        <summary>Three extension tasks</summary>
        <ul>
          <li>Build a drinks menu for Kopi O (RM1.80), Teh Tarik (RM2.20), Milo Ais (RM3.50) and Teh O Ais Limau (RM2.00). Add Air Kelapa at RM3, check for Nescafe by key, remove Milo Ais and list drinks below RM2.50.</li>
          <li>For daily temperatures of 31, 33, 34, 30, 32, 35 and 33 °C, find the minimum, maximum, mean and number of days above 33 °C.</li>
          <li>Group kangkung, sawi and terung under Sayur, durian, rambutan and langsat under Buah, and tenggiri, kembung and udang under Ikan. Add pisang under Buah, then use nested loops to list and count all items.</li>
        </ul>
      </details>
      <p>Inspect one array with <code>print_r()</code>. Point to the key or keys needed for a lookup. What would change if you stored the same data another way?</p>
    </section>
  );
}
