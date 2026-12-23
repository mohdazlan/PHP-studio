import { InlineText } from '../components/LessonText';
import React from 'react';
import { Link } from 'react-router-dom';
import { lessonMap } from '../data/curriculum';

const workbook = '/workbooks/latihan-v2-student.pdf';

const stages = [
  {
    title: 'Build the print catalogue',
    tasks: [
      { title: 'Run your first PHP page', page: 3, lesson: 'php-syntax-fundamentals',
        check: 'Change the desk name and refresh localhost. Look for the new heading and a separate order line.' },
      { title: 'Calculate a price and apply a rule', page: 4, lesson: 'control-flow-functions',
        check: 'Calculate the price of three RM1.50 prints. Try pickup days 1, 2, 3 and 5. At which day does the label change?' },
      { title: 'Build a catalogue with arrays and loops', page: 6, lesson: 'arrays',
        check: 'Trace the item ID and row on each pass. Display all three print types, then look up the colour rate by its ID, C02.' },
      { title: 'Turn repeated logic into functions', page: 8, lesson: 'functions',
        check: 'Call printTotal() with two different orders. Call pickupLabel() with 2 and 3 days and compare the returned text.' },
    ],
  },
  {
    title: 'Build and validate the order form',
    tasks: [
      { title: 'Give two pages one shared layout', page: 10, lesson: 'modular-coding-and-reusability',
        check: 'Share the header, footer and helpers between the order and summary pages. Change the shared title and check both browser tabs.' },
      { title: 'Send a Bootstrap form with POST', page: 13, lesson: 'forms-and-superglobals',
        check: 'Match the name, item, qty and days controls to their PHP keys. Compare opening the page directly with submitting the form.' },
      { title: 'Validate input and keep the form filled', page: 16, lesson: 'secure-coding',
        check: 'Try 11 colour prints when the limit is 10. Check the error and retained values. On a valid order, verify that Aina <Lee> displays in full.' },
    ],
  },
  {
    title: 'Save the draft and test the whole order',
    tasks: [
      { title: 'Save and clear a draft with sessions', page: 19, lesson: 'sessions-and-cookies',
        check: 'Save a valid order, refresh its summary, then try an invalid order. Check which draft survives before clearing it.' },
      { title: 'Remember a choice with a cookie', page: 21, lesson: 'sessions-and-cookies',
        check: 'Remember the photo print type, clear the draft and revisit the form. Repeat with Remember unticked and compare the selection.' },
      { title: 'Rehearse the complete workflow', page: 23, lesson: 'forms-and-superglobals',
        check: 'Run the five tests in workbook order in one browser. Record the actual result for each test and explain where the draft and print preference are stored.' },
    ],
  },
];

export default function LatihanWorkbookPage() {
  return (
    <article className="lesson-page">
      <Link to="/topic/2">← Back to Topic 2</Link>
      <h1>Campus Print Desk Exercise</h1>
      <p className="lead">Build a Campus Print Desk order app in ten exercises. Each exercise uses the working files from the one before it.</p>
      <p>Start Apache in XAMPP and create <code>htdocs/print-practice</code> for your own PHP files. Open <code>http://localhost/print-practice/</code> to test each change. Have your class Bootstrap stylesheet ready for exercise 5.</p>
      <a className="button primary" href={workbook} download>Download student workbook (PDF)</a>
      <p className="workbook-help"><a href={workbook + '#page=2'}>Open the help sheet</a> for the file map and common PHP errors.</p>
      {stages.map(({ title, tasks }, index) => (
        <section className="practice-section" key={title}>
          <h2>{title}</h2>
          <ol start={[1, 5, 8][index]}>
            {tasks.map((task) => (
              <li key={task.page} className="workbook-task">
                <h3><a href={workbook + '#page=' + task.page}>{task.title}</a></h3>
                <p><InlineText>{task.check}</InlineText></p>
                <Link to={'/topic/2/' + task.lesson}>Review {lessonMap['2/' + task.lesson].title}</Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </article>
  );
}
