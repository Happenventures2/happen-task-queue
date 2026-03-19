/* ══════════════════════════════════════════════
   QUEUE MODULE
   Filtering, rendering, task actions, animations
   
   Depends on: data.js (SAMPLE_TASKS), auth.js ($)
   ══════════════════════════════════════════════ */

let tasks = [];
let filtered = [];
let idx = 0;
let doneCount = 0;
let activeFilter = 'all';


/* ── INIT ─────────────────────────────────── */

function initQueue() {
  tasks = [...SAMPLE_TASKS];
  doneCount = 0;
  activeFilter = 'all';
  applyFilter();
  renderFilters();
}


/* ── FILTERS ──────────────────────────────── */

function renderFilters() {
  const filters = [
    { key: 'all',   label: 'All' },
    { key: 'email', label: 'Emails' },
    { key: 'call',  label: 'Calls' },
    { key: 'fix',   label: 'Data Fix' },
    { key: 'high',  label: 'Urgent' }
  ];

  const bar = $('filtersBar');
  bar.innerHTML = '';

  filters.forEach(f => {
    const el = document.createElement('button');
    el.className = 'filter-pill' + (activeFilter === f.key ? ' active' : '');

    const count = f.key === 'all'
      ? tasks.length
      : f.key === 'high'
        ? tasks.filter(t => t.priority === 'high').length
        : tasks.filter(t => t.type === f.key).length;

    el.textContent = f.label + (f.key !== 'all' ? ' · ' + count : '');
    el.onclick = () => {
      activeFilter = f.key;
      idx = 0;
      applyFilter();
      renderFilters();
    };
    bar.appendChild(el);
  });
}

function applyFilter() {
  if (activeFilter === 'all') {
    filtered = [...tasks];
  } else if (activeFilter === 'high') {
    filtered = tasks.filter(t => t.priority === 'high');
  } else {
    filtered = tasks.filter(t => t.type === activeFilter);
  }
  idx = 0;
  renderTask();
  updateProgress();
}

function updateProgress() {
  const total = doneCount + filtered.length;
  const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);
  $('pBar').style.width = pct + '%';
  $('qLeft').textContent = filtered.length + ' left';
  $('qDone').textContent = doneCount + ' done';
}


/* ── RENDER TASK CARD ─────────────────────── */

function esc(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderTask() {
  const container = $('taskContainer');

  // Empty state
  if (!filtered.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>All clear!</h2>
        <p>No tasks in this queue. Switch filters or check back later.</p>
      </div>`;
    return;
  }

  const t = filtered[idx] || filtered[0];
  if (!t) { container.innerHTML = ''; return; }
  idx = filtered.indexOf(t);

  const isEmail = t.type === 'email';
  const isCall  = t.type === 'call';
  const isFix   = t.type === 'fix';
  const typeLabel = isCall ? 'Call' : isFix ? 'Data Fix' : 'Email';

  // Build link chips
  const links = [];
  if (t.phone) {
    links.push(`<a href="https://phone.aircall.io/?intent=call&phone_number=${encodeURIComponent(t.phone)}" target="_blank" class="chip chip-link">&#128222; Call</a>`);
  }
  if (t.linkedin) {
    links.push(`<a href="${t.linkedin}" target="_blank" class="chip chip-link">in Profile</a>`);
  }
  if (t.deal) {
    links.push(`<a href="${t.deal}" target="_blank" class="chip chip-link">Deal</a>`);
  }
  if (t.contactLink) {
    links.push(`<a href="${t.contactLink}" target="_blank" class="chip chip-link">Contact</a>`);
  }

  // Approve button label
  const approveLabel = isEmail ? 'Approve &amp; Send' : isCall ? 'Mark Called' : 'Mark Done';

  // Field label for body
  const bodyLabel = isCall ? 'Call Notes' : isFix ? 'Action Required' : 'Email Body';

  container.innerHTML = `
    <div class="task-card">
      <div class="task-inner" id="ti">

        <!-- Top: agent chip + priority + type | link chips -->
        <div class="task-top">
          <div class="task-top-left">
            <span class="chip chip-agent">${t.agent}</span>
            ${t.priority === 'high' ? '<span class="chip chip-high">Urgent</span>' : ''}
            <span class="chip chip-link" style="cursor:default;opacity:.7">${typeLabel}</span>
          </div>
          <div class="task-top-right">${links.join('')}</div>
        </div>

        <!-- Why this task exists -->
        <div class="task-why">
          <div class="why-bar"><b>Why:</b> ${t.reason}</div>
        </div>

        <!-- Contact + editable fields -->
        <div class="task-body">
          <div class="task-name">${t.contact}</div>
          <div class="task-company">${t.company}</div>

          ${isEmail ? `
            <div class="fg">
              <div class="fl">Subject</div>
              <input class="fe" value="${esc(t.subject)}">
            </div>
          ` : ''}

          <div class="fg">
            <div class="fl">${bodyLabel}</div>
            <textarea class="fe">${esc(t.body)}</textarea>
          </div>
        </div>

        <!-- Actions -->
        <div class="task-actions">
          <button class="btn btn-approve" onclick="doApprove()">${approveLabel}</button>
          <div class="skip-wrap">
            <button class="btn btn-skip" onclick="toggleSkipDD(event)">Skip &#9662;</button>
            <div class="skip-dd" id="sdd">
              <div class="dd-lbl">Snooze for</div>
              <button onclick="doSkip(1)">1 Day</button>
              <button onclick="doSkip(3)">3 Days</button>
              <button onclick="doSkip(7)">1 Week</button>
            </div>
          </div>
          <button class="btn btn-cancel-task" onclick="doCancel()">Cancel Task</button>
        </div>

      </div>
    </div>`;
}


/* ── TASK ACTIONS ─────────────────────────── */

function doApprove() {
  const t = filtered[idx];
  if (!t) return;
  animateOut('l', () => {
    removeTask(t.id);
    doneCount++;
    showToast('✓ ' + (t.type === 'email' ? 'Sent' : 'Done') + ' — ' + t.contact);
  });
}

function doSkip(days) {
  closeSkipDD();
  const t = filtered[idx];
  if (!t) return;
  animateOut('r', () => {
    removeTask(t.id);
    showToast('⏭ Skipped ' + days + 'd — ' + t.contact);
  });
}

function doCancel() {
  const t = filtered[idx];
  if (!t) return;
  animateOut('l', () => {
    removeTask(t.id);
    doneCount++;
    showToast('✕ Cancelled — ' + t.contact);
  });
}

function removeTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  applyFilter();
  renderFilters();
}


/* ── ANIMATIONS ───────────────────────────── */

function animateOut(direction, callback) {
  const el = $('ti');
  if (!el) { callback(); return; }
  el.classList.add(direction === 'l' ? 'slide-l' : 'slide-r');
  setTimeout(callback, 260);
}


/* ── SKIP DROPDOWN ────────────────────────── */

function toggleSkipDD(e) {
  e.stopPropagation();
  const dd = $('sdd');
  if (dd) dd.classList.toggle('open');
}

function closeSkipDD() {
  const dd = $('sdd');
  if (dd) dd.classList.remove('open');
}

document.addEventListener('click', closeSkipDD);


/* ── TOAST ────────────────────────────────── */

function showToast(message) {
  const t = $('toast');
  t.textContent = message;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}


/* ── KEYBOARD SHORTCUTS ───────────────────── */

document.addEventListener('keydown', e => {
  if (!currentUser) return;
  const tag = document.activeElement.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  switch (e.key.toLowerCase()) {
    case 'a': doApprove(); break;
    case 's': doSkip(1); break;
    case 'd': doSkip(3); break;
    case 'w': doSkip(7); break;
    case 'x': doCancel(); break;
  }
});
