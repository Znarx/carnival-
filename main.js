/* ============================================================
   CARNIVAL WORLD — ISOMETRIC MAP  |  main.js
   ============================================================ */

/* ============================================================
   LESSON PLAN DATA
   Each attraction maps to a lesson plan section.
   Tabs are rendered dynamically from this data.
   ============================================================ */
const LESSON_DATA = {

  /* ── FERRIS WHEEL → OBJECTIVES + SUBJECT MATTER ── */
  ferris: {
    icon: '🎡', name: 'Ferris Wheel', sub: 'Objectives & Subject Matter',
    theme: 'theme-ferris',
    tabs: [
      {
        id: 'obj', icon: '🎯', label: 'Objectives',
        html: `
          <div class="clock-widget">
            <div class="clock-svg-wrap">
              <svg viewBox="0 0 100 100" id="modal-clock-svg">
                <circle cx="50" cy="50" r="46" fill="#fff" stroke="#f9c74f" stroke-width="4"/>
                <text x="50" y="20" text-anchor="middle" font-size="8" fill="#2d0050" font-family="Fredoka One,cursive">12</text>
                <text x="82" y="54" text-anchor="middle" font-size="8" fill="#2d0050" font-family="Fredoka One,cursive">3</text>
                <text x="50" y="90" text-anchor="middle" font-size="8" fill="#2d0050" font-family="Fredoka One,cursive">6</text>
                <text x="18" y="54" text-anchor="middle" font-size="8" fill="#2d0050" font-family="Fredoka One,cursive">9</text>
                <line id="mc-hour" x1="50" y1="50" x2="50" y2="26" stroke="#2d0050" stroke-width="4" stroke-linecap="round"/>
                <line id="mc-min"  x1="50" y1="50" x2="50" y2="18" stroke="#2d0050" stroke-width="3" stroke-linecap="round"/>
                <line id="mc-sec"  x1="50" y1="50" x2="50" y2="14" stroke="#e8192c" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="3" fill="#2d0050"/>
              </svg>
            </div>
            <div class="clock-digital" id="modal-clock-time">--:--:-- --</div>
            <div class="clock-label">🕐 Live Clock — Telling Time!</div>
          </div>
          <div class="obj-list">
            <div class="obj-item">
              <div class="obj-num n1">1</div>
              <div class="obj-text">Tell the correct time to the hour using <strong>digital and analog clocks</strong> accurately.</div>
            </div>
            <div class="obj-item">
              <div class="obj-num n2">2</div>
              <div class="obj-text">Write the correct <strong>digital time</strong> based on the analog clock shown.</div>
            </div>
            <div class="obj-item">
              <div class="obj-num n3">3</div>
              <div class="obj-text">Explain the importance of <strong>telling time</strong> in their daily routine.</div>
            </div>
          </div>`
      },
      {
        id: 'subject', icon: '📚', label: 'Subject Matter',
        html: `
          <div class="info-grid" style="margin-bottom:10px">
            <div class="info-cell">
              <div class="info-label">Subject</div>
              <div class="info-val">📐 Mathematics</div>
            </div>
            <div class="info-cell">
              <div class="info-label">Topic</div>
              <div class="info-val">🕐 Telling Time</div>
            </div>
            <div class="info-cell">
              <div class="info-label">Competency</div>
              <div class="info-val">M2ME-IVa</div>
            </div>
            <div class="info-cell">
              <div class="info-label">Curriculum</div>
              <div class="info-val">MATATAG 2023</div>
            </div>
          </div>
          <div class="cc">
            <p><strong>Previous Topic:</strong> Visualizes and finds the missing value in a number sentence involving multiplication or division using 2, 3, 4, 5 and 10. (M2AL-IIIj11)</p>
          </div>
          <div class="psec-title"><span class="bar"></span>Value Integration</div>
          <div class="chips">
            <div class="chip">⏰ Time Awareness</div>
            <div class="chip">✅ Punctuality</div>
            <div class="chip">💪 Responsibility</div>
            <div class="chip">🌟 Enthusiasm</div>
          </div>`
      },
      {
        id: 'materials', icon: '🛠️', label: 'Materials',
        html: `
          <div class="cc">
            <ul>
              <li>💻 Laptop</li>
              <li>🔊 Bluetooth Speaker</li>
              <li>🎬 Audio / Video Recordings</li>
              <li>📽️ Projector</li>
              <li>📊 PowerPoint Presentation</li>
              <li>📋 Writing Tablet (per group)</li>
            </ul>
          </div>
          <div class="cc">
            <p><strong>References:</strong></p>
            <ul>
              <li>DepEd MATATAG Curriculum Guide — Mathematics Grades 1, 4 & 7</li>
              <li>LOTTY FRIENDS — Telling Time Game | Dance (YouTube)</li>
              <li>Super Simple Songs — Hello Song for Kids (YouTube)</li>
              <li>Joo Roo TV — Angel Of God Prayer for Kids (YouTube)</li>
            </ul>
          </div>`
      }
    ]
  },

  /* ── BIG TOP CIRCUS → PRELIMINARY ACTIVITY ── */
  circus: {
    icon: '🎪', name: 'Big Top Circus', sub: 'Preliminary Activity',
    theme: 'theme-circus',
    tabs: [
      {
        id: 'prayer', icon: '🙏', label: 'Prayer',
        videoFirst: true,
        html: `
          <div class="video-frame">
            <video controls style="width:100%;height:100%;object-fit:contain;background:#000;">
              <source src="angel.mp4" type="video/mp4">
            </video>
          </div>
          <div class="video-label">📹 Angel Of God Prayer | Kids Prayer</div>
          <div class="cc prayer">
            <p>The teacher will begin with a short opening prayer using this <strong>video presentation</strong> of <em>"Angel of God."</em></p>
            <ul>
              <li>Students bow their heads and pray together</li>
              <li>Teacher leads the class in reverence before the lesson begins</li>
            </ul>
          </div>`
      },
      {
        id: 'greet', icon: '👋', label: 'Greetings',
        videoFirst: true,
        html: `
          <div class="video-frame">
<video controls style="width:100%;height:100%;object-fit:contain;background:#000;">
              <source src="hello.mp4" type="video/mp4">
            </video>
                      </div>
          <div class="video-label">📹 Super Simple Songs — Hello Song for Kids</div>
          <div class="lyrics-box">
            <div class="song-title">🎵 Hello Song Lyrics</div>
            Hello, hello, hello, how are you?<br>
            Hello, hello, hello, how are you?<br><br>
            I'm good. I'm great! I'm wonderful!<br>
            I'm good. I'm great! I'm wonderful!<br><br>
            Hello, hello, hello, how are you?<br>
            I'm tired. I'm hungry. I'm not so good.<br><br>
            Hello, hello, hello, how are you?
          </div>`
      },
      {
        id: 'attendance', icon: '📋', label: 'Attendance',
        html: `
          <div class="cc">
            <p>The teacher will call each student's name from the class roster.</p>
            <ul>
              <li>Students answer <strong>"Present!"</strong> when their name is called</li>
              <li>Absent students are noted for follow-up</li>
            </ul>
          </div>
          <div class="psec-title"><span class="bar"></span>Classroom Rules</div>
          <div class="rules-grid">
            <div class="rule-card"><div class="rule-icon">👀</div><div class="rule-text">Looking Eyes</div></div>
            <div class="rule-card"><div class="rule-icon">👂</div><div class="rule-text">Listening Ears</div></div>
            <div class="rule-card"><div class="rule-icon">✋</div><div class="rule-text">Ready Hands</div></div>
            <div class="rule-card"><div class="rule-icon">❤️</div><div class="rule-text">Happy Heart</div></div>
          </div>`
      },
      {
        id: 'drill', icon: '🕺', label: 'Drill',
        videoFirst: true,
        html: `
          <div class="video-frame">
            <iframe src="https://www.youtube.com/embed/1j0ZlZ1X6b0" title="Telling Time Game | Dance with Lotty Friends" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
          <div class="video-label">📹 LOTTY FRIENDS — Telling Time Game | Dance with Lotty Friends</div>
          <div class="cc drill">
            <p>Students <strong>sing and dance along</strong> with the video to energize the class and introduce the topic of telling time in a fun, engaging way!</p>
          </div>`
      }
    ]
  },

  /* ── FUN HOUSE → MOTIVATION ── */
  funhouse: {
    icon: '🎪', name: 'Fun House', sub: 'Motivation',
    theme: 'theme-funhouse',
    tabs: [
      {
        id: 'motivate', icon: '💬', label: 'Motivation',
        html: `
          <div class="cc motivate">
            <p>The teacher will ask questions about the learners' <strong>daily routines</strong>. Students will answer orally based on their personal experiences.</p>
          </div>
          <div class="psec-title"><span class="bar"></span>Guide Questions</div>
          <div class="q-card" style="background:linear-gradient(135deg,#ff9500,#ffb347)">
            <div class="q-num" style="background:rgba(255,255,255,.3)">1</div>
            <div class="q-text">What time do you wake up in the morning?</div>
          </div>
          <div class="q-card" style="background:linear-gradient(135deg,#ff9500,#ffb347)">
            <div class="q-num" style="background:rgba(255,255,255,.3)">2</div>
            <div class="q-text">What time do you eat breakfast before school?</div>
          </div>
          <div class="q-card" style="background:linear-gradient(135deg,#ff9500,#ffb347)">
            <div class="q-num" style="background:rgba(255,255,255,.3)">3</div>
            <div class="q-text">What time do you go to sleep at night?</div>
          </div>
          <div class="q-card" style="background:linear-gradient(135deg,#ff9500,#ffb347)">
            <div class="q-num" style="background:rgba(255,255,255,.3)">4</div>
            <div class="q-text">Why do you think it is important to know the time?</div>
          </div>
          <div class="cc motivate" style="margin-top:10px">
            <p>Students share their answers orally. The teacher uses their responses to connect daily life to the importance of telling time accurately.</p>
          </div>`
      }
    ]
  },

  /* ── CAROUSEL → ACTIVITY ── */
  carousel: {
    icon: '🎠', name: 'Carousel', sub: 'Activity — What Time Is It?',
    theme: 'theme-carousel',
    tabs: [
      {
        id: 'prep', icon: '🗂️', label: 'Preparation',
        html: `
          <div class="psec-title"><span class="bar"></span>Activity Title</div>
          <div class="cc activity">
            <p><strong>🕐 "What Time Is It? Clock Reading"</strong></p>
            <p style="margin-top:6px">Students work in groups to identify and write times shown on analog and digital clocks.</p>
          </div>
          <div class="psec-title"><span class="bar"></span>Materials Needed</div>
          <div class="cc activity">
            <ul>
              <li>📋 5 writing tablets (1 per group)</li>
              <li>📽️ Projector or TV screen</li>
              <li>🖼️ Slides showing analog and digital clocks</li>
              <li>🌄 Digital images of daily activities (AM/PM routines)</li>
              <li>⭐ Star stickers for correct answers</li>
            </ul>
          </div>
          <div class="psec-title"><span class="bar"></span>Grouping</div>
          <div class="cc">
            <p>Students are divided into <strong>5 groups</strong>. Each group works together as a team.</p>
          </div>`
      },
      {
        id: 'rules', icon: '📜', label: 'Rules',
        html: `
          <div class="cc rules">
            <ul>
              <li>Watch the clock carefully when it appears on screen (analog or digital)</li>
              <li>Only <strong>one student</strong> writes the answer on the tablet at a time — take turns!</li>
              <li><strong>Raise the tablet</strong> once your group is ready</li>
              <li>Respect the answers of other groups</li>
            </ul>
          </div>`
      },
      {
        id: 'instructions', icon: '📝', label: 'Instructions',
        html: `
          <div class="cc activity">
            <ol>
              <li>The teacher will flash a <strong>digital or analog clock</strong> on the screen</li>
              <li>Each group writes the correct time in <strong>digital form or in words</strong> on their tablet</li>
              <li>The teacher also shows a picture of a <strong>daily activity</strong> (going to school, eating lunch) — each group writes the appropriate time</li>
              <li>After completing the task, groups <strong>raise their tablets</strong></li>
              <li>The teacher checks answers once all groups are finished</li>
              <li>Students <strong>explain their answers</strong> (e.g., "We go to bed at 8:00 PM because it is nighttime.")</li>
            </ol>
          </div>
          <div class="cc" style="border-left:4px solid #f9c74f;background:#fffcee">
            <p>⭐ <strong>Reward:</strong> Students receive a <strong>five-star sticker</strong> for each correct answer!</p>
          </div>`
      }
    ]
  },

  /* ── ENCHANTED CASTLE → ANALYSIS + ABSTRACTION ── */
  castle: {
    icon: '🏰', name: 'Enchanted Castle', sub: 'Analysis & Abstraction',
    theme: 'theme-castle',
    tabs: [
      {
        id: 'analysis', icon: '🔍', label: 'Analysis',
        html: `
          <div class="cc analysis" style="margin-bottom:10px">
            <p>After the activity, the teacher will guide students to process what they learned by answering the following questions:</p>
          </div>
          <div class="q-card">
            <div class="q-num">1</div>
            <div class="q-text">Which is easier to read — an <strong>analog clock</strong> or a <strong>digital clock</strong>? Why?</div>
          </div>
          <div class="q-card">
            <div class="q-num">2</div>
            <div class="q-text">How do you read the time shown on a clock?</div>
          </div>
          <div class="q-card">
            <div class="q-num">3</div>
            <div class="q-text">Why is it important to know the correct time in our daily activities?</div>
          </div>`
      },
      {
        id: 'abstraction', icon: '💡', label: 'Abstraction',
        html: `
          <div class="psec-title"><span class="bar"></span>Key Concepts</div>
          <div class="concept-item">
            <div class="concept-dot"></div>
            <div class="concept-text">A clock shows the time. We can read time using an <strong>analog clock</strong> (with hands) or a <strong>digital clock</strong> (with numbers).</div>
          </div>
          <div class="concept-item">
            <div class="concept-dot" style="background:#6c5ce7"></div>
            <div class="concept-text">The <strong>short hand</strong> tells the <em>hour</em>, and the <strong>long hand</strong> tells the <em>minutes</em>.</div>
          </div>
          <div class="concept-item">
            <div class="concept-dot" style="background:#00b894"></div>
            <div class="concept-text"><strong>A.M.</strong> means <em>morning activities</em>, while <strong>P.M.</strong> means <em>afternoon or evening activities</em>.</div>
          </div>
          <div class="concept-item">
            <div class="concept-dot" style="background:#f9c74f"></div>
            <div class="concept-text">Knowing how to tell and write time helps us be on time for school, meals, bedtime, and other daily activities.</div>
          </div>`
      }
    ]
  },

  /* ── HAUNTED TENT → APPLICATION ── */
  haunted: {
    icon: '🏕️', name: 'Haunted Tent', sub: 'Application',
    theme: 'theme-haunted',
    tabs: [
      {
        id: 'mechanics', icon: '⚙️', label: 'Mechanics',
        html: `
          <div class="cc apply">
            <ul>
              <li>Students are divided into <strong>5 groups</strong></li>
              <li>Each group receives:
                <ul style="margin-top:4px">
                  <li>1 analog clock (with movable hands or printed clock face)</li>
                  <li>1 writing tablet for writing digital time</li>
                </ul>
              </li>
              <li>The teacher displays pictures of <strong>daily activities</strong> and asks: <em>"What time do you do this activity?"</em></li>
              <li>Each group discusses and decides the correct time</li>
              <li>Students <strong>set the analog clock</strong> to show the correct time</li>
              <li>Another member <strong>writes the digital time</strong> on the writing tablet</li>
              <li>Roles <strong>rotate</strong> so all members can practice both skills</li>
            </ul>
          </div>`
      },
      {
        id: 'apprules', icon: '📜', label: 'Rules',
        html: `
          <div class="cc apply">
            <ul>
              <li>Work together and make sure <strong>everyone gets a turn</strong></li>
              <li>Use <strong>both analog and digital clocks</strong> to show the correct time</li>
              <li><strong>Discuss first</strong> before answering as a group</li>
              <li>Ask for help if needed</li>
              <li>Pay attention to the <strong>activity shown on screen</strong></li>
            </ul>
          </div>
          <div class="cc" style="border-left:4px solid #6a1aaa;background:#f5eeff">
            <p>🎯 <strong>Goal:</strong> Every student should be able to set an analog clock AND write the digital time by the end of the activity.</p>
          </div>`
      }
    ]
  }
};

/* ============================================================
   SIGN ANCHORS (SVG viewBox positions)
   ============================================================ */
const SIGN_ANCHORS = {
  ferris:   { anchorX: 640,  anchorY: 310 },
  circus:   { anchorX: 800,  anchorY: 525 },
  funhouse: { anchorX: 290,  anchorY: 460 },
  haunted:  { anchorX: 270,  anchorY: 588 },
  castle:   { anchorX: 1100, anchorY: 460 },
  carousel: { anchorX: 1300, anchorY: 456 },
};

/* ============================================================
   BUILD SIGN ELEMENTS
   ============================================================ */
function buildSigns() {
  const container = document.getElementById('signLayer');
  Object.entries(SIGN_ANCHORS).forEach(([key]) => {
    const d = LESSON_DATA[key];
    const wrapper = document.createElement('div');
    wrapper.className = 'attr-sign';
    wrapper.id = `sign-${key}`;
    wrapper.dataset.svgX = SIGN_ANCHORS[key].anchorX;
    wrapper.dataset.svgY = SIGN_ANCHORS[key].anchorY;
    wrapper.innerHTML = `
      <div class="sign-board">
        <div class="sign-plank ${key}">
          <span class="sign-emoji">${d.icon}</span>
          <span class="sign-name">${d.name}</span>
        </div>
        <div class="sign-posts">
          <div class="sign-post"></div>
          <div class="sign-post"></div>
        </div>
      </div>`;
    container.appendChild(wrapper);
  });
}

/* ============================================================
   POSITION SIGNS
   ============================================================ */
function positionSigns() {
  const svg  = document.getElementById('mapSvg');
  const wrap = document.getElementById('mapWrap');
  const vb   = svg.viewBox.baseVal;
  const rect = wrap.getBoundingClientRect();
  const scaleX = rect.width  / vb.width;
  const scaleY = rect.height / vb.height;
  document.querySelectorAll('.attr-sign').forEach(sign => {
    const screenX = rect.left + parseFloat(sign.dataset.svgX) * scaleX;
    const screenY = rect.top  + parseFloat(sign.dataset.svgY) * scaleY;
    sign.style.left = `${screenX}px`;
    sign.style.top  = `${screenY}px`;
  });
}

/* ============================================================
   ANIMATIONS
   ============================================================ */

/* Ferris Wheel Spin */
let fwAngle = 0;
(function spinFW() {
  fwAngle += 0.35;
  const s = document.getElementById('fw-spokes');
  if (s) s.setAttribute('transform', `rotate(${fwAngle},640,200)`);
  requestAnimationFrame(spinFW);
})();

/* Carousel Spin */
let carAngle = 0;
(function spinCar() {
  carAngle += 0.5;
  const c = document.getElementById('carousel-spin');
  if (c) c.setAttribute('transform', `rotate(${carAngle},1300,390)`);
  requestAnimationFrame(spinCar);
})();

/* Flag Wave */
const FLAG_IDS = ['circus-flag','funhouse-flag','haunted-flag','carousel-flag','cf1','cf2','cf3'];
const flagOrigins = {};
FLAG_IDS.forEach(id => {
  const el = document.getElementById(id);
  if (el) flagOrigins[id] = el.getAttribute('points').split(' ').map(p => p.split(',').map(Number));
});
setInterval(() => {
  const t = Date.now() / 380;
  FLAG_IDS.forEach((id, i) => {
    const el = document.getElementById(id), orig = flagOrigins[id];
    if (!el || !orig) return;
    const wave = Math.sin(t + i * 0.9) * 7;
    el.setAttribute('points', orig.map((p, j) => j === 1 ? [p[0]+wave, p[1]] : p).map(p => p.join(',')).join(' '));
  });
}, 30);

/* Balloon Float */
let bt = 0;
(function floatB() {
  bt += 0.018;
  ['bl1','bl2','bl3','bl4','bl5'].forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('transform', `translate(0,${Math.sin(bt + i * 0.7) * 7})`);
  });
  requestAnimationFrame(floatB);
})();

/* ============================================================
   LIVE CLOCK (updates the modal clock widget)
   ============================================================ */
function updateModalClock() {
  const now = new Date();
  const h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12  = h % 12 || 12;
  const pad  = n => String(n).padStart(2, '0');

  const timeEl = document.getElementById('modal-clock-time');
  if (timeEl) timeEl.textContent = `${pad(h12)}:${pad(m)}:${pad(s)} ${ampm}`;

  // Rotate clock hands
  const secDeg  = s * 6;
  const minDeg  = m * 6 + s * 0.1;
  const hourDeg = (h % 12) * 30 + m * 0.5;

  function handPos(deg, len) {
    const rad = (deg - 90) * Math.PI / 180;
    return { x2: 50 + len * Math.cos(rad), y2: 50 + len * Math.sin(rad) };
  }

  const hEl = document.getElementById('mc-hour');
  const mEl = document.getElementById('mc-min');
  const sEl = document.getElementById('mc-sec');
  if (hEl) { const p = handPos(hourDeg, 24); hEl.setAttribute('x2', p.x2); hEl.setAttribute('y2', p.y2); }
  if (mEl) { const p = handPos(minDeg,  32); mEl.setAttribute('x2', p.x2); mEl.setAttribute('y2', p.y2); }
  if (sEl) { const p = handPos(secDeg,  36); sEl.setAttribute('x2', p.x2); sEl.setAttribute('y2', p.y2); }
}
setInterval(updateModalClock, 1000);

/* ============================================================
   TOOLTIP
   ============================================================ */
const tip = document.getElementById('tip');
function showTip(name, x, y) {
  tip.textContent = '✨ ' + name;
  tip.style.left  = (x + 16) + 'px';
  tip.style.top   = (y - 12) + 'px';
  tip.classList.add('show');
}
function hideTip() { tip.classList.remove('show'); }

/* ============================================================
   LESSON MODAL
   ============================================================ */
const overlay = document.getElementById('overlay');
const modal   = document.querySelector('.modal');

function buildModalContent(key) {
  const d = LESSON_DATA[key];
  if (!d) return;

  // Set theme class & icon
  modal.className = `modal ${key}`;
  document.getElementById('mIcon').textContent  = d.icon;
  document.getElementById('mTitle').textContent = d.name;
  document.getElementById('mSub').textContent   = d.sub;
  document.querySelector('.mhead-banner').className = `mhead-banner ${d.theme}`;

  // Build tabs
  const tabBar = document.getElementById('mTabBar');
  const tabBody = document.getElementById('mTabBody');
  tabBar.innerHTML  = '';
  tabBody.innerHTML = '';

  d.tabs.forEach((tab, idx) => {
    // Tab button
    const btn = document.createElement('button');
    btn.className = `mtab${idx === 0 ? ' active' : ''}`;
    btn.dataset.tab = tab.id;
    btn.innerHTML = `<span class="tab-icon">${tab.icon}</span>${tab.label}`;
    btn.addEventListener('click', () => switchTab(key, tab.id));
    tabBar.appendChild(btn);

    // Tab panel
    const panel = document.createElement('div');
    const isVideoFirst = !!tab.videoFirst;
    panel.className = `tab-panel${isVideoFirst ? ' video-first' : ''}${idx === 0 ? ' active' : ''}`;
    panel.id = `panel-${tab.id}`;
    panel.innerHTML = tab.html;
    tabBody.appendChild(panel);
  });

  // Start live clock if ferris (objectives tab)
  if (key === 'ferris') updateModalClock();
}

function switchTab(key, tabId) {
  document.querySelectorAll('.mtab').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `panel-${tabId}`));
  if (key === 'ferris' && tabId === 'obj') updateModalClock();
}

function openModal(key) {
  buildModalContent(key);
  overlay.classList.add('open');
}

function closeModal() {
  overlay.classList.remove('open');
}

document.getElementById('mClose').addEventListener('click', closeModal);
document.getElementById('closeBtn').addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ============================================================
   ATTRACTION INTERACTIONS
   ============================================================ */
document.querySelectorAll('.attraction').forEach(el => {
  const key  = el.dataset.key;
  const name = LESSON_DATA[key]?.name || el.dataset.name;

  el.addEventListener('mouseenter', e => {
    el.style.filter = 'brightness(1.18) drop-shadow(0 0 16px rgba(255,220,80,.75))';
    showTip(name, e.clientX, e.clientY);
  });
  el.addEventListener('mousemove',  e => showTip(name, e.clientX, e.clientY));
  el.addEventListener('mouseleave', ()  => { el.style.filter = ''; hideTip(); });
  el.addEventListener('mousedown',  ()  => { el.style.transform = 'scale(0.97)'; el.style.transition = 'transform .1s'; });
  el.addEventListener('mouseup',    ()  => { el.style.transform = ''; });
  el.addEventListener('click',      ()  => openModal(key));
});

/* ============================================================
   CAMERA PAN SYSTEM
   ============================================================ */
(function () {
  const wrap  = document.getElementById('mapWrap');
  const scene = document.getElementById('scene');
  const hint  = document.getElementById('panHint');
  let panX = 0, dragging = false, startMouseX = 0, startPanX = 0, didDrag = false;

  function applyTransform() {
    wrap.style.transform = `translate(calc(-50% + ${panX}px), -50%)`;
    positionSigns();
  }
  function getOverflow() { return Math.max(0, wrap.offsetWidth - window.innerWidth) / 2; }
  function setX(x) {
    const ov = getOverflow();
    panX = Math.min(ov, Math.max(-ov, x));
    applyTransform();
  }
  function centre() { panX = 0; applyTransform(); }
  function showHint() {
    if (getOverflow() > 2) {
      hint.classList.add('show');
      clearTimeout(hint._timer);
      hint._timer = setTimeout(() => hint.classList.remove('show'), 2500);
    }
  }

  centre();
  setTimeout(showHint, 500);
  window.addEventListener('resize', () => { centre(); showHint(); });

  scene.addEventListener('mousedown', e => { dragging = true; didDrag = false; startMouseX = e.clientX; startPanX = panX; wrap.classList.add('panning'); });
  window.addEventListener('mousemove', e => { if (!dragging) return; const dx = e.clientX - startMouseX; if (Math.abs(dx) > 4) didDrag = true; setX(startPanX + dx); });
  window.addEventListener('mouseup', () => { dragging = false; wrap.classList.remove('panning'); });

  let touchId = null;
  scene.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0]; touchId = t.identifier; dragging = true; didDrag = false;
    startMouseX = t.clientX; startPanX = panX; wrap.classList.add('panning');
  }, { passive: true });
  scene.addEventListener('touchmove', e => {
    if (!dragging) return;
    for (const t of e.touches) {
      if (t.identifier !== touchId) continue;
      const dx = t.clientX - startMouseX;
      if (Math.abs(dx) > 4) didDrag = true;
      setX(startPanX + dx); break;
    }
  }, { passive: true });
  scene.addEventListener('touchend', e => {
    for (const t of e.changedTouches) if (t.identifier === touchId) { dragging = false; touchId = null; break; }
    wrap.classList.remove('panning');
  }, { passive: true });

  wrap.addEventListener('click', e => { if (didDrag) { e.stopPropagation(); didDrag = false; } }, true);
})();

/* ============================================================
   INIT
   ============================================================ */
buildSigns();
positionSigns();
document.fonts.ready.then(() => positionSigns());