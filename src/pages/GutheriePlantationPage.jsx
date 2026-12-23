import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import NarratorVoice from '../components/NarratorVoice';
import Callout from '../components/Callout';
import {
  FolderStructureComparator,
  NamingRulesPoster,
  ComponentSessionDiagram,
} from '../components/GutherieVisuals';

const GLOSSARY = [
  { term: 'Sago palm', desc: 'A palm tree that stores starch in its trunk. It grows well in wet, swampy land.' },
  { term: 'Sago starch', desc: 'The white powder washed out of the trunk. It is used for flour and pearls.' },
  { term: 'Melanau', desc: 'The people of Mukah and nearby areas, who have eaten sago for generations.' },
  { term: 'Estate (ladang)', desc: 'A large area of farmland where crops are planted and looked after.' },
  { term: 'Hectare (ha)', desc: 'A unit of land area. One hectare is a little bigger than one football field.' },
  { term: 'Tonne', desc: 'A unit of weight. One tonne is 1,000 kilograms.' },
];

const ESTATES = [
  ['Ladang Oya', 'Oya', '1,500', '2009', '9,000', 'Medium Output'],
  ['Ladang Dalat', 'Dalat', '1,100', '2012', '5,500', 'Medium Output'],
  ['Ladang Igan', 'Igan', '2,000', '2006', '14,000', 'High Output'],
  ['Ladang Mukah', 'Mukah', '800', '2016', '3,200', 'Growing Estate'],
];

const PRODUCTS = [
  ['Sago Flour (Tepung Sago)', 'Fine sago starch for cooking and baking', '1 kg', '4.50', '120'],
  ['Sago Pearls', 'Small round pearls for desserts such as sago gula Melaka', '500 g', '5.00', '85'],
  ['Tebaloi', 'Crispy sago crackers, a popular Mukah snack', '200 g', '8.00', '14'],
  ['Linut Mix', 'Ready-to-mix sago for making linut, a traditional Melanau dish', '500 g', '6.00', '42'],
];

const VACANCIES = [
  ['Mill Operator', 'Dalat', 'SPM', '31 Jan 2027'],
  ['Packing Assistant', 'Mukah', 'SPM', '15 Feb 2027'],
  ['Estate Supervisor', 'Oya', 'Diploma in Agriculture', '28 Feb 2027'],
  ['Delivery Driver', 'Mukah', 'Valid driving licence', '15 Mar 2027'],
];

const FORM_FIELDS = [
  ['About You', 'Full Name', 'Text box', 'Required. Placeholder: As in IC'],
  ['About You', 'IC Number', 'Text box', 'Required. 12 digits only, no dashes (validate in PHP)'],
  ['About You', 'Email', 'Email box', 'Required'],
  ['About You', 'Phone Number', 'Phone box', 'Placeholder: 013-4567890'],
  ['Your Application', 'Date to Start', 'Date picker', 'Required'],
  ['Your Application', 'Position', 'Radio buttons', 'Loop the 4 vacancies from $vacancies. Choose one only'],
  ['Your Application', 'Years of Experience', 'Number box', 'Minimum 0, maximum 40'],
  ['Your Application', 'Skills', 'Checkboxes (skills[])', 'Computer skills, Driving, Machine operation, Customer service'],
  ['Your Application', 'Preferred Shift', 'Dropdown list', 'First option: Select shift, then Morning and Afternoon'],
  ['Your Application', 'Resume', 'File upload', 'PDF files only (accept=".pdf")'],
  ['Other', 'Message to us', 'Large text box', '4 rows (<textarea rows="4">)'],
  ['Other', 'Declaration', 'Single checkbox', 'Required. Text: I confirm the information above is true.'],
  ['Other', 'Buttons', 'Submit, Reset', 'Labels: Apply Now, Clear'],
];

const MILESTONES = [
  { id: 'setup', label: '0. Setup & Data' },
  { id: 'includes', label: '1. Header & Footer' },
  { id: 'home', label: '2. index.php' },
  { id: 'about', label: '3. about-us.php' },
  { id: 'products', label: '4. our-products.php' },
  { id: 'join', label: '5. join-us.php' },
  { id: 'auth', label: '6. login.php & logout.php' },
];

const CHECKLIST_ITEMS = [
  'Project folder is named gutherie-plantation inside htdocs/ — no spaces, no uppercase, and NO pages/ subfolder.',
  'All PHP files use lowercase-with-hyphens (about-us.php, our-products.php, join-us.php, plantation-data.php) and all variables use $snake_case.',
  'includes/header.php starts session_start() on line 1, renders the logo from assets/images/logo.png, and builds the nav bar using a foreach loop.',
  'Active navigation link highlights automatically on every page using an if check against $current_page.',
  'about-us.php loops $missions, $process_steps, and $estates — and calculates each estate’s output tier using if / elseif / else.',
  'our-products.php loops $products with number_format($price, 2) and reveals Staff 15% discount + stock badges only when $_SESSION["staff_name"] is set.',
  'join-us.php loops $vacancies into both the table and radio buttons, validates the 12-digit IC on POST, and echoes a safe receipt using htmlspecialchars().',
  'login.php accepts staff / abc123, stores $_SESSION["staff_name"], echoes the greeting across every page, and logout.php destroys the session cleanly.',
];

export default function GutheriePlantationPage() {
  const [activeTab, setActiveTab] = useState('setup');
  const [checked, setChecked] = useState(() => ({}));

  function toggleCheck(idx) {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }

  const completedChecks = CHECKLIST_ITEMS.filter((_, idx) => checked[idx]).length;

  return (
    <article className="lesson-page gp-lab">
      <div>
        <Link to="/topic/2" className="gp-back-link">
          ← Back to Topic 2: Server-Side Development with PHP
        </Link>
        <div className="eyebrow" style={{ marginTop: '14px' }}>
          <span />
          TOPIC 2.0 · PHP BOOTCAMP LAB
        </div>
        <h1>Gutherie Plantation PHP Website</h1>
        <p className="lead">
          Take a static 4-page HTML brief for a Mukah, Sarawak sago plantation company and engineer it the way working PHP developers actually build multi-page apps — clean root filenames, reusable components, data-driven arrays, control flow, form processing, and a live <code>$_SESSION</code> staff login.
        </p>
        <div className="gp-hero-meta">
          <span className="gp-pill brand">Procedural PHP (XAMPP)</span>
          <span className="gp-pill good">No pages/ folder</span>
          <span className="gp-pill">Arrays &amp; foreach</span>
          <span className="gp-pill">if / elseif / else</span>
          <span className="gp-pill">includes/ partials</span>
          <span className="gp-pill">$_POST &amp; $_SESSION</span>
        </div>
      </div>

      <NarratorVoice name="Bootcamp Lead Dev" emoji="💻">
        <p>
          In web design class, you might have seen exercises that tuck HTML files inside a <code>pages/</code> folder and copy-paste the same header four times. In a real PHP codebase, that habit breaks immediately: one typo in the navigation means editing five files, and relative paths shatter across folders. Today you are refactoring <strong>Gutherie Plantation Sdn. Bhd.</strong> into a clean, modular PHP project you can run at <code>http://localhost/gutherie-plantation/</code>.
        </p>
      </NarratorVoice>

      {/* Three interactive visuals */}
      <FolderStructureComparator />
      <NamingRulesPoster />
      <ComponentSessionDiagram />

      {/* Bootcamp Build Milestones + Content Sheet */}
      <section className="gp-card" aria-labelledby="gp-milestones-heading">
        <h2 id="gp-milestones-heading">4. Bootcamp Build Milestones &amp; Content Sheet</h2>
        <p className="gp-card-lead">
          Build in order from Milestone 0 to Milestone 6. Use the exact company copy and datasets below, and check every milestone in your browser at <code>http://localhost/gutherie-plantation/</code> before moving to the next one.
        </p>

        <div className="gp-tablist" role="tablist" aria-label="Bootcamp build milestones">
          {MILESTONES.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              className="gp-chip-btn"
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 0: SETUP & DATA */}
        {activeTab === 'setup' && (
          <div id="panel-setup" role="tabpanel" aria-labelledby="tab-setup" className="gp-milestone-panel">
            <div className="gp-concept-tags">
              <span className="gp-concept-tag">Folder conventions</span>
              <span className="gp-concept-tag">Indexed &amp; Multidimensional Arrays</span>
              <span className="gp-concept-tag">data/plantation-data.php</span>
            </div>

            <p>
              Start Apache in XAMPP, then create <code>htdocs/gutherie-plantation/</code> with the exact lowercase-with-hyphens structure shown in Section 1. Place your company logo and estate photo inside <code>assets/images/</code> (<code>logo.png</code> and <code>sago-palm.jpg</code>). Optional CSS goes in <code>assets/css/style.css</code>.
            </p>

            <Callout type="do-this">
              <p style={{ fontWeight: 700, marginBottom: '6px' }}>Create data/plantation-data.php first</p>
              <p style={{ marginBottom: '8px' }}>
                Store your site’s repeated lists and tables as PHP arrays in one single file so every page stays clean and easy to maintain:
              </p>
              <ul>
                <li><code>$nav_items</code> — associative array of navigation links (<code>['file' =&gt; 'index.php', 'label' =&gt; 'Home']</code>, plus About Us, Products, Join Us).</li>
                <li><code>$why_sago</code>, <code>$missions</code>, <code>$process_steps</code> — indexed arrays of strings for the Home and About bullet/numbered lists.</li>
                <li><code>$estates</code> — multidimensional array with keys <code>name</code>, <code>location</code>, <code>area_ha</code>, <code>year_planted</code>, <code>output_tonnes</code>.</li>
                <li><code>$products</code> — multidimensional array with keys <code>name</code>, <code>description</code>, <code>pack_size</code>, <code>price</code>, <code>stock</code>.</li>
                <li><code>$vacancies</code> — multidimensional array with keys <code>position</code>, <code>location</code>, <code>qualification</code>, <code>closing_date</code>.</li>
              </ul>
            </Callout>

            <div className="gp-copy-box">
              <h4>Domain Glossary (Mukah Sago Plantation)</h4>
              <div className="gp-glossary-grid">
                {GLOSSARY.map((item) => (
                  <div key={item.term} className="gp-glossary-item">
                    <strong>{item.term}</strong>
                    <span>{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <p style={{ fontSize: '14px', margin: 0 }}>
              Need a refresher? Review <Link to="/topic/1/file-and-folder-naming">File &amp; Folder Naming Conventions</Link> and <Link to="/topic/2/arrays">Arrays — Numeric, Associative &amp; Multidimensional</Link>.
            </p>
          </div>
        )}

        {/* TAB 1: INCLUDES */}
        {activeTab === 'includes' && (
          <div id="panel-includes" role="tabpanel" aria-labelledby="tab-includes" className="gp-milestone-panel">
            <div className="gp-concept-tags">
              <span className="gp-concept-tag">require_once __DIR__</span>
              <span className="gp-concept-tag">session_start()</span>
              <span className="gp-concept-tag">foreach navigation</span>
              <span className="gp-concept-tag">if/else active link &amp; session</span>
            </div>

            <div className="gp-copy-box">
              <h4>Shared All-Pages Copy</h4>
              <p style={{ marginBottom: '6px' }}><strong>Company name:</strong> Gutherie Plantation Sdn. Bhd.</p>
              <p style={{ marginBottom: '6px' }}><strong>Navigation links:</strong> Home | About Us | Products | Join Us</p>
              <p style={{ margin: 0 }}><strong>Footer:</strong> © 2027 Gutherie Plantation Sdn. Bhd. | Mukah, Sarawak | info@gutherieplantation.example</p>
            </div>

            <Callout type="do-this">
              <p style={{ fontWeight: 700, marginBottom: '6px' }}>Build includes/header.php and includes/footer.php</p>
              <ul>
                <li>Put <code>session_start();</code> on the very first PHP line of <code>includes/header.php</code> before any HTML output.</li>
                <li>Print the dynamic <code>&lt;title&gt;</code> using <code>$page_title</code> set by whichever page included the header.</li>
                <li>Display <code>&lt;img src="assets/images/logo.png" alt="Gutherie Plantation logo"&gt;</code> and the company name.</li>
                <li>Loop through <code>$nav_items</code> with <code>foreach</code>. Inside the loop, use <code>if ($current_page === $item['file'])</code> to add an <code>active</code> class or <code>aria-current="page"</code>.</li>
                <li>Check <code>if (isset($_SESSION['staff_name']))</code>: when true, <code>echo</code> a greeting such as <em>Welcome, Encik Farhan</em> plus a link to <code>logout.php</code>; otherwise render a <em>Staff Login</em> link to <code>login.php</code>.</li>
              </ul>
            </Callout>

            <Callout type="warning">
              <p style={{ fontWeight: 700, marginBottom: '4px' }}>Bootcamp Rule: Never hardcode relative includes without __DIR__</p>
              <p style={{ margin: 0 }}>
                Use <code>require_once __DIR__ . '/includes/header.php';</code> from every root page so PHP resolves the exact folder reliably.
              </p>
            </Callout>

            <p style={{ fontSize: '14px', margin: 0 }}>
              Need a refresher? Review <Link to="/topic/2/modular-coding-and-reusability">Modular Coding &amp; Reusability</Link>.
            </p>
          </div>
        )}

        {/* TAB 2: HOME */}
        {activeTab === 'home' && (
          <div id="panel-home" role="tabpanel" aria-labelledby="tab-home" className="gp-milestone-panel">
            <div className="gp-concept-tags">
              <span className="gp-concept-tag">Entry point index.php</span>
              <span className="gp-concept-tag">foreach ($why_sago)</span>
              <span className="gp-concept-tag">Semantic &lt;figure&gt; &amp; alt text</span>
              <span className="gp-concept-tag">Optional $_SESSION banner</span>
            </div>

            <div className="gp-copy-box">
              <h4>Content Sheet · index.php</h4>
              <p><strong>Heading 1:</strong> Welcome to Gutherie Plantation</p>
              <p>
                <strong>Picture:</strong> <code>assets/images/sago-palm.jpg</code> ·{' '}
                <strong>Alt text:</strong> Sago palms growing in a Mukah plantation ·{' '}
                <strong>Caption:</strong> Sago palms at our Mukah estate
              </p>
              <p>
                <strong>Paragraph:</strong> Gutherie Plantation is a sago plantation company based in Mukah, Sarawak. We grow sago palms and turn them into sago starch and tasty local products. Sago has been part of the Melanau way of life for generations, and we are proud to bring it from our estates to your table.
              </p>
              <p style={{ marginBottom: '6px' }}><strong>Heading 2:</strong> Why Sago? (render via <code>foreach ($why_sago as $reason)</code>)</p>
              <ul style={{ marginBottom: 0 }}>
                <li>Grows well in the wet, swampy land of Sarawak.</li>
                <li>A staple food loved by local communities.</li>
                <li>Used to make flour, pearls, snacks and more.</li>
              </ul>
            </div>

            <Callout type="tip">
              <p style={{ fontWeight: 700, marginBottom: '4px' }}>PHP Task on index.php</p>
              <p style={{ margin: 0 }}>
                Set <code>$page_title = 'Home';</code> and <code>$current_page = 'index.php';</code> before requiring <code>data/plantation-data.php</code> and <code>includes/header.php</code>. Add an <code>if (isset($_SESSION['staff_name']))</code> block right under the heading that echoes a quick staff reminder linking to <code>our-products.php</code>.
              </p>
            </Callout>
          </div>
        )}

        {/* TAB 3: ABOUT US */}
        {activeTab === 'about' && (
          <div id="panel-about" role="tabpanel" aria-labelledby="tab-about" className="gp-milestone-panel">
            <div className="gp-concept-tags">
              <span className="gp-concept-tag">3× foreach loops</span>
              <span className="gp-concept-tag">if / elseif / else tier badge</span>
              <span className="gp-concept-tag">Running totals ($total_output)</span>
            </div>

            <div className="gp-copy-box">
              <h4>Content Sheet · about-us.php</h4>
              <p><strong>Heading 1:</strong> About Us</p>
              <p><strong>Heading 2 — Who We Are:</strong> Gutherie Plantation Sdn. Bhd. was founded in 2005 in Mukah, Sarawak. We manage four sago estates and a starch mill, and we work with more than 600 local workers and smallholders.</p>
              <p><strong>Heading 2 — Our Vision:</strong> To be the most trusted sago producer in Sarawak.</p>
              <p style={{ marginBottom: '6px' }}><strong>Heading 2 — Our Mission</strong> (loop <code>$missions</code> into <code>&lt;ul&gt;</code>):</p>
              <ul>
                <li>Grow healthy sago palms in a sustainable way.</li>
                <li>Keep the Melanau sago tradition alive.</li>
                <li>Create jobs and income for local families.</li>
              </ul>
              <p style={{ marginBottom: '6px' }}><strong>Heading 2 — From Palm to Pack</strong> (loop <code>$process_steps</code> into <code>&lt;ol&gt;</code>):</p>
              <ol style={{ marginBottom: 0 }}>
                <li>Plant: young sago suckers are planted in the estate.</li>
                <li>Grow: the palms grow for 8 to 10 years.</li>
                <li>Harvest: mature palms are cut and the trunks are taken to the mill.</li>
                <li>Extract: the starch is washed out of the trunk.</li>
                <li>Dry and pack: the starch is dried and packed for sale.</li>
              </ol>
            </div>

            <div>
              <h3 style={{ marginBottom: '6px' }}>Our Estates Dataset (<code>$estates</code>)</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                Intro sentence: <em>The table below shows the size and yearly starch output of each Gutherie Plantation estate.</em> Add the <strong>Output Tier</strong> column dynamically using <code>if / elseif / else</code> (<code>&gt;= 10000</code> → High Output, <code>&gt;= 5000</code> → Medium Output, else Growing Estate).
              </p>
              <div className="gp-table-wrap">
                <table className="gp-table">
                  <thead>
                    <tr>
                      <th>Estate</th>
                      <th>Location</th>
                      <th>Area (ha)</th>
                      <th>Year Planted</th>
                      <th>Yearly Output (t)</th>
                      <th>Computed Tier (PHP if/elseif)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ESTATES.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={i}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <Callout type="brain-teaser">
              <p style={{ fontWeight: 700, marginBottom: '4px' }}>Staff Bonus Calculation</p>
              <p style={{ margin: 0 }}>
                Inside your <code>foreach ($estates as $estate)</code> loop, accumulate <code>$total_area</code> and <code>$total_output</code>. When <code>isset($_SESSION['staff_name'])</code> is true, print a <code>&lt;tfoot&gt;</code> summary row echoing <strong>5,400 ha</strong> and <strong>31,700 tonnes</strong>!
              </p>
            </Callout>
          </div>
        )}

        {/* TAB 4: OUR PRODUCTS */}
        {activeTab === 'products' && (
          <div id="panel-products" role="tabpanel" aria-labelledby="tab-products" className="gp-milestone-panel">
            <div className="gp-concept-tags">
              <span className="gp-concept-tag">foreach ($products)</span>
              <span className="gp-concept-tag">number_format()</span>
              <span className="gp-concept-tag">Session-gated Staff Pricing &amp; Stock</span>
            </div>

            <p style={{ margin: 0 }}>
              <strong>Heading 1:</strong> Our Products · <strong>Intro:</strong> All our products are made from sago grown on our own estates. See what we offer in the table below.
            </p>

            <div className="gp-table-wrap">
              <table className="gp-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Description</th>
                    <th>Pack Size</th>
                    <th>Price (RM)</th>
                    <th>Warehouse Stock (Staff-only)</th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (
                        <td key={i}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Callout type="do-this">
              <p style={{ fontWeight: 700, marginBottom: '6px' }}>Apply Control Flow + Session Here</p>
              <ul>
                <li>Format every retail price with <code>'RM ' . number_format($product['price'], 2)</code>.</li>
                <li>Check <code>$is_staff = isset($_SESSION['staff_name']);</code> before the table.</li>
                <li>When <code>$is_staff</code> is true, show two extra columns: <strong>Staff Price (15% off)</strong> calculated as <code>$product['price'] * 0.85</code>, and <strong>Stock Status</strong> using <code>if ($product['stock'] &lt; 20)</code> → <em>Low Stock</em> vs <em>In Stock</em>.</li>
                <li>Below the table, keep the PDF’s <strong>Did You Know?</strong> section: <em>Linut is a thick, sticky sago dish eaten with sambal or sauces. It is loved by the Melanau people of Mukah.</em> — plus a <em>Back to Home</em> link pointing to <code>index.php</code>.</li>
              </ul>
            </Callout>

            <p style={{ fontSize: '14px', margin: 0 }}>
              Need a refresher? Review <Link to="/topic/2/control-flow-functions">Control Flow &amp; Loops</Link>.
            </p>
          </div>
        )}

        {/* TAB 5: JOIN US */}
        {activeTab === 'join' && (
          <div id="panel-join" role="tabpanel" aria-labelledby="tab-join" className="gp-milestone-panel">
            <div className="gp-concept-tags">
              <span className="gp-concept-tag">foreach ($vacancies)</span>
              <span className="gp-concept-tag">$_POST form handling</span>
              <span className="gp-concept-tag">12-digit IC validation</span>
              <span className="gp-concept-tag">htmlspecialchars()</span>
            </div>

            <p style={{ margin: 0 }}>
              <strong>Heading 1:</strong> Join Us · <strong>Intro:</strong> Come and work with Gutherie Plantation. See the vacancies below, then send your application using the form.
            </p>

            <div>
              <h3 style={{ marginBottom: '6px' }}>Current Vacancies (<code>$vacancies</code>)</h3>
              <div className="gp-table-wrap">
                <table className="gp-table">
                  <thead>
                    <tr>
                      <th>Position</th>
                      <th>Location</th>
                      <th>Qualification</th>
                      <th>Closing Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {VACANCIES.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={i}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 style={{ marginBottom: '6px' }}>Apply Now Form Specification (<code>action="join-us.php" method="post"</code>)</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                Group controls inside two <code>&lt;fieldset&gt;</code> boxes with <code>&lt;legend&gt;</code> titles: <strong>About You</strong> and <strong>Your Application</strong>. Link every <code>&lt;label for="..."&gt;</code> to its control’s <code>id</code>.
              </p>
              <div className="gp-table-wrap">
                <table className="gp-table">
                  <thead>
                    <tr>
                      <th>Group</th>
                      <th>Label</th>
                      <th>Control</th>
                      <th>Rules &amp; PHP Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FORM_FIELDS.map((row) => (
                      <tr key={row[1]}>
                        {row.map((cell, i) => (
                          <td key={i}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <Callout type="do-this">
              <p style={{ fontWeight: 700, marginBottom: '6px' }}>Upgrade the form from static HTML to real PHP processing</p>
              <ul>
                <li>Generate the 4 Position radio buttons by looping <code>$vacancies</code> instead of hardcoding them.</li>
                <li>When <code>$_SERVER['REQUEST_METHOD'] === 'POST'</code>, validate required fields into an <code>$errors</code> array — including checking that IC Number is exactly 12 digits (<code>preg_match('/^\d&#123;12&#125;$/', $ic_number)</code>).</li>
                <li>If <code>$errors</code> is not empty, loop and print the errors above the form.</li>
                <li>If valid, echo a confirmation receipt card showing the applicant’s name, position, shift, and selected <code>skills[]</code> — always wrapping user input in <code>htmlspecialchars($value, ENT_QUOTES, 'UTF-8')</code>.</li>
              </ul>
            </Callout>

            <p style={{ fontSize: '14px', margin: 0 }}>
              Need a refresher? Review <Link to="/topic/2/forms-and-superglobals">Forms &amp; Superglobals</Link> and <Link to="/topic/2/secure-coding">Secure Coding Practices</Link>.
            </p>
          </div>
        )}

        {/* TAB 6: LOGIN & LOGOUT */}
        {activeTab === 'auth' && (
          <div id="panel-auth" role="tabpanel" aria-labelledby="tab-auth" className="gp-milestone-panel">
            <div className="gp-concept-tags">
              <span className="gp-concept-tag">Hardcoded credentials (abc123)</span>
              <span className="gp-concept-tag">$_SESSION['staff_name']</span>
              <span className="gp-concept-tag">header('Location: index.php')</span>
              <span className="gp-concept-tag">session_destroy()</span>
            </div>

            <Callout type="do-this">
              <p style={{ fontWeight: 700, marginBottom: '6px' }}>Build login.php with hardcoded credentials</p>
              <p style={{ marginBottom: '8px' }}>
                Before we connect MySQL in Topic 3, use hardcoded credentials so you can focus 100% on how <code>$_SESSION</code> persists across pages:
              </p>
              <ul>
                <li>Accept <code>username</code> and <code>password</code> via <code>POST</code>.</li>
                <li>Check <code>if ($username === 'staff' &amp;&amp; $password === 'abc123')</code>.</li>
                <li>On success: set <code>$_SESSION['staff_name'] = 'Encik Farhan';</code> and <code>$_SESSION['staff_role'] = 'Estate Coordinator';</code>, then redirect with <code>header('Location: index.php'); exit;</code>.</li>
                <li>On failure: echo a clear inline error message (e.g. <em>Invalid username or password.</em>) and keep the form visible.</li>
              </ul>
            </Callout>

            <Callout type="tip">
              <p style={{ fontWeight: 700, marginBottom: '6px' }}>Build logout.php (5 lines of PHP)</p>
              <p style={{ margin: 0 }}>
                Call <code>session_start();</code>, reset <code>$_SESSION = [];</code>, call <code>session_destroy();</code>, and redirect back to <code>index.php</code> with <code>header('Location: index.php'); exit;</code>.
              </p>
            </Callout>

            <Callout type="warning">
              <p style={{ fontWeight: 700, marginBottom: '4px' }}>Test the Session Across Every Page!</p>
              <p style={{ margin: 0 }}>
                Log in with <code>staff</code> / <code>abc123</code>, then click through Home → About Us → Products → Join Us. Verify that <code>includes/header.php</code> echoes <strong>Welcome, Encik Farhan</strong> on every page without losing your session, and verify that clicking <strong>Logout</strong> immediately hides the staff pricing and estate summary row.
              </p>
            </Callout>

            <p style={{ fontSize: '14px', margin: 0 }}>
              Need a refresher? Review <Link to="/topic/2/sessions-and-cookies">Sessions &amp; Cookies</Link>.
            </p>
          </div>
        )}
      </section>

      {/* Bootcamp Self-Check Rubric */}
      <section className="gp-card" aria-labelledby="gp-checklist-heading">
        <div className="gp-gate-header">
          <div>
            <h2 id="gp-checklist-heading" style={{ marginBottom: '4px' }}>
              5. Pre-Submission Bootcamp Checklist
            </h2>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '14px' }}>
              Test every item in XAMPP before zipping <code>gutherie-plantation</code> for submission.
            </p>
          </div>
          <span className="gp-gate-score" aria-live="polite">
            {completedChecks} / {CHECKLIST_ITEMS.length} verified
          </span>
        </div>

        <ul className="gp-checklist">
          {CHECKLIST_ITEMS.map((text, idx) => (
            <li key={idx} className={checked[idx] ? 'done' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={!!checked[idx]}
                  onChange={() => toggleCheck(idx)}
                />
                <span>{text}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
