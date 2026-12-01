(() => {
  'use strict';

  const byId = (id) => document.getElementById(id);
  const intro = byId('intro');
  const readerIntro = intro.textContent;
  const letterTitle = byId('letter-title');
  const defaultGreeting = letterTitle.textContent;
  const calendar = byId('calendar');
  const todayButton = byId('today-button');
  const doors = byId('doors');
  const dialog = byId('letter');
  const editor = byId('editor');
  const draft = byId('draft');
  const editStatus = byId('edit-status');
  const config = window.MXC_CONFIG || {};
  let key = '';
  let calendarData = null;
  let selectedDay = null;
  let revision = null;
  let initialText = '';
  let shortcutDay = null;
  let saving = false;
  let readRequest = 0;
  let refreshTimer;
  let lastOpener = null;

  function feedback(title, copy, retry = false) {
    byId('feedback-title').textContent = title;
    byId('feedback-copy').textContent = copy;
    byId('retry').hidden = !retry;
    byId('feedback').hidden = false;
  }

  async function rpc(name, input) {
    if (!config.supabaseUrl || !config.supabaseAnonKey) throw new Error('Configuration missing');
    const response = await fetch(`${config.supabaseUrl}/rest/v1/rpc/${name}`, {
      method: 'POST', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer',
      headers: { apikey: config.supabaseAnonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ access_key: key, ...input })
    });
    if (!response.ok) {
      const details = await response.json().catch(() => ({}));
      throw Object.assign(new Error('Request unsuccessful'), { code: details.code, status: response.status });
    }
    return response.json();
  }

  const dayDate = (day) => `2026-12-${String(day).padStart(2, '0')}`;
  const getLetter = (day) => calendarData.letters.find((letter) => letter.day === day);
  const canEdit = () => calendarData?.role === 'editor';

  // Motif, pocket fabric, numeral thread, and number position follow the sewn calendar.
  const pockets = [
    ['Spruce sampler', 'red', 'green', 'bottom', 'center'],
    ['Long Christmas stocking', 'olive', 'red', 'top', 'end'],
    ['Reindeer face', 'red', 'gold', 'top', 'center'],
    ['Red mitten', 'olive', 'red', 'bottom', 'center'],
    ['Christmas tree with a gold garland', 'red', 'green', 'top', 'start'],
    ['Robin in a Santa hat', 'olive', 'gold', 'top', 'end'],
    ['Golden bell with a green bow', 'red', 'green', 'bottom', 'center'],
    ['Father Christmas', 'olive', 'red', 'top', 'center'],
    ['Blue snowflake', 'red', 'gold', 'bottom', 'start'],
    ['Wrapped striped sweet', 'olive', 'red', 'bottom', 'end'],
    ['Tartan present', 'red', 'gold', 'bottom', 'center'],
    ['Little red stocking', 'olive', 'red', 'bottom', 'start'],
    ['Reindeer sampler', 'red', 'green', 'top', 'center'],
    ['Snowman in a red scarf', 'olive', 'gold', 'top', 'end'],
    ['Gingerbread man', 'red', 'green', 'bottom', 'center'],
    ['Red star', 'olive', 'red', 'top', 'center'],
    ['Nordic reindeer', 'red', 'gold', 'top', 'end'],
    ['Golden bauble', 'olive', 'gold', 'top', 'center'],
    ['Snowflake mitten sampler', 'red', 'green', 'bottom', 'center'],
    ['Sage Christmas tree', 'olive', 'red', 'top', 'center'],
    ['Red snowflake sampler', 'red', 'gold', 'bottom', 'center'],
    ['Bell with holly', 'olive', 'green', 'bottom', 'end'],
    ['Wreath with a red bow', 'olive', 'red', 'bottom', 'center'],
    ['Christmas Eve reindeer', 'red', 'gold', 'bottom', 'center']
  ];

  const artPath = (day) => `art/day-${String(day).padStart(2, '0')}.webp`;

  function makeDoor(day) {
    const [motif, fabric, thread, edge, align] = pockets[day - 1];
    const button = document.createElement('button');
    button.className = 'door';
    button.type = 'button';
    Object.assign(button.dataset, { day, fabric, thread, edge, align });

    const image = document.createElement('img');
    image.className = 'pocket-art';
    image.src = artPath(day);
    image.alt = '';
    image.width = image.height = 320;
    image.decoding = 'async';
    image.loading = day <= 5 ? 'eager' : 'lazy';

    const number = document.createElement('span');
    number.className = 'door-number';
    number.textContent = day;
    const state = document.createElement('span');
    state.className = 'door-state';
    button.append(image, number, state);
    button.title = motif;
    button.addEventListener('click', () => openLetter(day, button));
    doors.append(button);
    return button;
  }

  function renderCalendar() {
    const { letters, today } = calendarData;
    const isEditor = canEdit();
    const released = letters.filter((letter) => dayDate(letter.day) <= today && typeof letter.message === 'string');
    const latest = released.at(-1);
    shortcutDay = latest?.day ?? (isEditor ? 1 : null);
    todayButton.hidden = !shortcutDay;
    const isToday = latest && dayDate(latest.day) === today;
    todayButton.textContent = isEditor ? (isToday ? 'Preview today’s letter' : 'Preview a letter') : (isToday ? 'Open today’s letter' : 'Open the latest letter');
    intro.textContent = isEditor ? 'Matt, this is your private writing desk. Choose any pocket to preview or edit the letter inside.' : readerIntro;
    byId('calendar-title').textContent = isEditor ? 'Your writing desk' : 'Your letters';
    byId('calendar-status').textContent = isEditor
      ? `${released.length} of 24 available to Cara`
      : released.length === 0 ? 'The first letter opens on 1 December.' : `${released.length} of 24 letters ready to open`;
    for (const { day, message } of letters) {
      const date = dayDate(day);
      const button = doors.querySelector(`[data-day="${day}"]`) || makeDoor(day);
      const available = typeof message === 'string';
      const state = date === today && available ? 'today' : available && date <= today ? 'ready' : isEditor ? 'draft' : 'locked';
      const label = { today: 'Today', ready: 'Open', draft: 'Scheduled', locked: 'Sealed' }[state];
      button.disabled = !available && !isEditor;
      button.dataset.state = state;
      button.querySelector('.door-state').textContent = label;
      button.setAttribute('aria-label', `${day} December, ${pockets[day - 1][0]}, ${label}`);
    }
    calendar.hidden = false;
  }

  function scheduleRefresh() {
    clearTimeout(refreshTimer);
    if (!calendarData?.next_unlock || document.hidden) return;
    // Recheck periodically as well, so an incorrectly set device clock cannot keep a door locked.
    const untilNext = Date.parse(calendarData.next_unlock) - Date.now() + 1000;
    const interval = untilNext > 0 ? Math.min(untilNext, 15 * 60 * 1000) : 60 * 1000;
    refreshTimer = setTimeout(() => refreshCalendar(), interval);
  }

  async function refreshCalendar() {
    if (!key) return false;
    const request = ++readRequest;
    try {
      const data = await rpc('advent_calendar_read', {});
      if (request !== readRequest) return false;
      if (!data || !['reader', 'editor'].includes(data.role) || !Array.isArray(data.letters) || data.letters.length !== 24) throw new Error('Calendar unavailable');
      const firstRead = calendarData === null;
      calendarData = data;
      byId('feedback').hidden = true;
      renderCalendar();
      if (dialog.open && editor.hidden && !saving) showMessage();
      if (firstRead) openLinkedDay();
      scheduleRefresh();
      return true;
    } catch (error) {
      if (request !== readRequest) return false;
      if (error.code === '42501' || error.status === 401 || error.status === 403) {
        resetView();
        feedback('This envelope needs its link.', 'Open the complete private calendar link Matt shared with you.');
      } else {
        feedback('The letters couldn’t load.', 'Please check your connection and try again.', true);
        clearTimeout(refreshTimer);
        if (!document.hidden) refreshTimer = setTimeout(() => refreshCalendar(), 60000);
      }
      return false;
    }
  }

  function showMessage() {
    const letter = getLetter(selectedDay);
    const message = letter.message || '';
    const greeting = /^([^\r\n]{1,79},)[ \t]*\r?\n(?:[ \t]*\r?\n)+/.exec(message);
    letterTitle.textContent = greeting ? greeting[1] : defaultGreeting;
    byId('letter-body').textContent = (greeting ? message.slice(greeting[0].length) : message) || 'This envelope is waiting for a message.';
    byId('edit-toggle').hidden = !canEdit();
  }

  function openLinkedDay() {
    const rawDay = new URLSearchParams(location.search).get('day');
    if (!/^(?:0?[1-9]|1\d|2[0-4])$/.test(rawDay ?? '')) return;
    const day = Number(rawDay);
    const door = doors.querySelector(`[data-day="${day}"]`);
    if (!door) return;
    if (door.disabled) {
      feedback('This envelope is still sealed.', `Your letter opens on ${day} December at midnight in Spain.`);
      return;
    }
    openLetter(day, door);
  }

  function openLetter(day, opener) {
    const letter = getLetter(day);
    if (!letter || (typeof letter.message !== 'string' && !canEdit())) return;
    lastOpener = opener;
    selectedDay = day;
    byId('letter-date').textContent = `${day} December 2026`;
    byId('letter-art').src = artPath(day);
    editStatus.textContent = '';
    editor.hidden = true;
    showMessage();
    dialog.showModal();
    byId('letter-title').focus();
  }

  function beginEdit() {
    const letter = getLetter(selectedDay);
    revision = letter.revision;
    initialText = letter.message || '';
    draft.value = initialText;
    draft.setCustomValidity('');
    editor.hidden = false;
    byId('edit-toggle').hidden = true;
    byId('reload').hidden = true;
    editStatus.textContent = '';
    draft.focus();
  }

  function confirmDiscard() {
    return editor.hidden || draft.value === initialText || window.confirm('Discard your unsaved changes to this letter?');
  }

  function dismiss() {
    if (!saving && confirmDiscard()) dialog.close();
  }

  function resetView() {
    clearTimeout(refreshTimer);
    readRequest++;
    if (dialog.open) dialog.close();
    selectedDay = null;
    calendarData = null;
    saving = false;
    byId('save').disabled = false;
    draft.readOnly = false;
    letterTitle.textContent = defaultGreeting;
    byId('letter-body').textContent = '';
    draft.value = '';
    initialText = '';
    intro.textContent = readerIntro;
    doors.replaceChildren();
    shortcutDay = null;
    lastOpener = null;
    calendar.hidden = true;
    todayButton.hidden = true;
  }

  function loadLink() {
    resetView();
    key = location.hash.slice(1);
    if (!key) {
      feedback('A letter needs an address.', 'Open the complete private link Matt shared to see the calendar.');
      return;
    }
    feedback('Opening your calendar…', '');
    refreshCalendar();
  }

  editor.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (saving || !canEdit()) return;
    const message = draft.value.trim();
    if (!message) {
      draft.setCustomValidity('Write a message before saving.');
      draft.reportValidity();
      return;
    }
    const requestKey = key;
    const day = selectedDay;
    saving = true;
    byId('save').disabled = true;
    draft.readOnly = true;
    editStatus.textContent = 'Saving…';
    try {
      const updated = await rpc('advent_calendar_write', { letter_day: day, letter_text: message, expected_revision: revision });
      if (requestKey !== key || !calendarData) return;
      // An earlier refresh can contain the version from before this save.
      readRequest++;
      Object.assign(getLetter(day), updated);
      editor.hidden = true;
      initialText = updated.message;
      showMessage();
      renderCalendar();
      scheduleRefresh();
      editStatus.textContent = 'Letter saved.';
      byId('edit-toggle').focus();
    } catch (error) {
      if (requestKey !== key || !calendarData) return;
      if (error.code === '40001') {
        byId('reload').hidden = false;
        editStatus.textContent = 'This letter changed elsewhere. Copy any words you want to keep, then load the latest version.';
      } else {
        editStatus.textContent = 'Your edit couldn’t be saved. Your words are still here. Please try again.';
      }
    } finally {
      if (requestKey === key) {
        saving = false;
        byId('save').disabled = false;
        draft.readOnly = false;
      }
    }
  });
  draft.addEventListener('input', () => draft.setCustomValidity(''));
  byId('reload').addEventListener('click', async () => {
    if (saving || !confirmDiscard()) return;
    const day = selectedDay;
    if (await refreshCalendar()) {
      if (dialog.open && selectedDay === day && !editor.hidden) beginEdit();
    } else if (dialog.open) editStatus.textContent = 'The latest version couldn’t load. Please try again.';
  });
  byId('cancel-edit').addEventListener('click', () => {
    if (saving || !confirmDiscard()) return;
    editor.hidden = true;
    editStatus.textContent = '';
    showMessage();
    byId('edit-toggle').focus();
  });
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); dismiss(); });
  dialog.addEventListener('close', () => { if (!dialog.open) lastOpener?.focus(); });
  byId('close').addEventListener('click', dismiss);
  byId('edit-toggle').addEventListener('click', beginEdit);
  todayButton.addEventListener('click', () => { if (shortcutDay) openLetter(shortcutDay, todayButton); });
  byId('retry').addEventListener('click', () => refreshCalendar());
  window.addEventListener('hashchange', loadLink);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearTimeout(refreshTimer);
    else if (key) refreshCalendar();
  });
  window.addEventListener('pageshow', (event) => { if (event.persisted && key) refreshCalendar(); });
  loadLink();
})();
