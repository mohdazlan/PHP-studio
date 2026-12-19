import React from 'react';
import WarungTrace from './WarungTrace';
import BmiTrace from './BmiTrace';

export function TeaOrder() {
  return (
    <section className="practice-section">
      <h2>Two orders at Pak Din’s warung</h2>
      <p>You order teh O ais, kurang manis. The next customer orders teh tarik, kaw. Pak Din uses the same recipe for both. Read the two calls below and predict which cup each customer gets.</p>
      <WarungTrace />
      <details className="practice-check">
        <summary>Trace the first order</summary>
        <p><code>$jenis</code> and <code>$manis</code> are parameters in the definition. The first call fills them with the arguments <code>"O ais"</code> and <code>"kurang manis"</code>. The returned text, <samp>Teh O ais, kurang manis</samp>, goes into <code>$cawan1</code>. The second call fills the same slots with a new order.</p>
      </details>
      <p>On the last step, compare the caller’s two cups. Which version lets the caller add roti canai to the second tea description?</p>
      <details className="practice-check"><summary>Check the difference</summary><p>With <code>return</code>, you can store the tea description and add the food order later. With <code>echo</code>, the description prints during the call. The function then finishes with an implicit <code>null</code>, so only the food suffix prints on the last line.</p></details>
    </section>
  );
}

export function ClinicWorkshop() {
  return (
    <section className="practice-section">
      <h2>Pass a result to the next function</h2>
      <p>Press Play or Next step to follow a fictional clinic record through three functions. The arrows point down when the caller sends arguments and up when a function returns a value. Watch where the number becomes a text label.</p>
      <BmiTrace />
      <p>Run the script in XAMPP. Keep height at 1.70 m and predict the results for 50, 85 and 100 kg. Then try a height of 0 and explain which function prevents division by zero.</p>
      <details className="practice-check"><summary>Check the three runs and the boundary</summary>
        <ul><li>50 kg → 17.3 → Kurang berat badan</li><li>85 kg → 29.4 → Lebih berat badan</li><li>100 kg → 34.6 → Obes</li></ul>
        <p>At height 0, <code>isInputSah()</code> returns false and the calculation is skipped. Test the classifier on its own with <code>kategoriBMI(24.99)</code> and <code>kategoriBMI(25)</code>. The labels are <samp>Normal</samp> and <samp>Lebih berat badan</samp>, even though both numbers display as 25.0 to one decimal place.</p>
      </details>
      <h3>Design your own function</h3>
      <p>Choose a calculator for a tea bill, a checker for a pass mark, a formatter for an RM price, a converter from minutes to hours, or an aggregator for a list of donations. Complete “Given ___, my function returns ___.” Write three calls with their expected results before you write the body.</p>
    </section>
  );
}
