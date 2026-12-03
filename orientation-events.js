(() => {
  // Update the listings from organizer pages. Dates and expiry are in Pacific Time.
  const checked = 'December 2, 2026';
  const listings = [
    {
      title: 'Meet & Greet', county: 'Solano', venue: 'Vallejo Career Center · 1440 Marin Street',
      type: 'Meet & greet', date: '2026-12-03', when: '9–11 a.m. PT',
      note: 'Free walk-in session. Arrive early.',
      url: 'https://solanoemployment.org/events-calendar/meet-greet-vallejo/', feed: 'solano'
    },
    {
      title: 'WIOA Information Session', county: 'Contra Costa',
      venue: 'Concord AJCC · 4071 Port Chicago Highway, Conference Room A',
      type: 'In-person orientation', date: '2026-12-08', when: '10–11 a.m. PT',
      note: 'Use the organizer’s page to register.',
      url: 'https://www.eastbayworks.com/events/onsite-wioa-info-session-625-124-429-157/'
    },
    {
      title: 'Meet & Greet', county: 'Solano', venue: 'Fairfield Career Center · 500 Chadbourne Road, Suite A',
      type: 'Meet & greet', date: '2026-12-16', when: '1–3 p.m. PT',
      note: 'Free walk-in session. Arrive early.',
      url: 'https://solanoemployment.org/events-calendar/meet-greet-fairfield/', feed: 'solano'
    },
    {
      title: 'WIOA Orientation', county: 'Alameda', venue: 'Oakland Career Center West & Downtown · online',
      type: 'Recurring orientation', when: 'Wednesdays at 2 p.m. PT',
      url: 'https://www.eastbayworks.com/events/opic-wioa-orientation-wednesday-at-2pm-via-zoom/'
    },
    {
      title: 'WIOA Orientation and Enrollment', county: 'Alameda',
      venue: 'Oakland Career Center · 1720 Broadway Avenue, third floor',
      type: 'Recurring orientation', when: 'Third Tuesday of the month at 1 p.m. PT',
      note: 'Sign in 30 minutes early.',
      url: 'https://oaklandpic.org/the-wioa-connection/'
    },
    {
      title: 'WIOA Orientation', county: 'Los Angeles', venue: 'Antelope Valley AJCC · 1420 W. Avenue I, Lancaster',
      type: 'Recurring orientation', when: 'Mondays at 9 a.m. and 2 p.m. PT, except holidays',
      url: 'https://avworklocal.com/events/list/', feed: 'antelope-valley'
    },
    {
      title: 'Workforce Connection Orientation', county: 'Fresno', venue: 'Workforce Connection',
      type: 'Self-paced orientation', when: 'Available online',
      note: 'The organizer also offers orientation at its offices.',
      url: 'https://www.workforce-connection.com/participant-roadmap/'
    },
    {
      title: 'WIOA Orientation for Veterans', county: 'Santa Cruz', venue: 'Workforce Santa Cruz County',
      type: 'Self-paced orientation', when: 'Available online',
      url: 'https://workforcescc.com/job-seekers/veterans/'
    },
    {
      title: 'Solano Meet & Greet Schedule', county: 'Solano', venue: 'Fairfield and Vallejo career centers',
      type: 'Organizer calendar', when: 'Open the Meet & Greet section for newly posted sessions.',
      url: 'https://solanoemployment.org/workshops-resources/'
    },
    {
      title: 'East Bay Orientation Calendar', county: 'Contra Costa', venue: 'East Bay Works',
      type: 'Organizer calendar', when: 'Check the calendar for newly posted information sessions.',
      url: 'https://www.eastbayworks.com/mec-category/orientation/'
    },
    {
      title: 'Job Link Orientations and Training Info Sessions', county: 'Sonoma',
      venue: 'Sonoma County Job Link', type: 'Organizer calendar',
      when: 'Check the organizer for English and Spanish sessions and registration instructions.',
      url: 'https://joblink.sonomacounty.gov/workshops/'
    },
    {
      title: 'South LA and East LA AJCC Orientations', county: 'Los Angeles',
      venue: 'Archdiocesan Youth Employment Services', type: 'Organizer calendar',
      when: 'Check the organizer for upcoming South LA and East LA/West San Gabriel Valley orientation times.',
      url: 'https://ayela.org/calendar', feed: 'archdiocesan-youth'
    },
    {
      title: 'Vernon-Central/LATTC WorkSource Orientation', county: 'Los Angeles',
      venue: 'Vernon-Central/LATTC WorkSource Center', type: 'Organizer calendar',
      when: 'Check the adult workforce program page for orientation details and contact information.',
      url: 'https://coalitionrcd.org/programs/workforce-development-for-adults/', feed: 'vernon-central'
    }
  ];

  const filter = document.querySelector('#event-county');
  const mapFilter = document.querySelector('#countySelect');
  const mapNav = document.querySelector('#show-map');
  const eventsNav = document.querySelector('#show-events');
  const eventView = document.querySelector('#orientations');
  const eventList = document.querySelector('#event-list');
  const eventStatus = document.querySelector('#event-status');
  const feedStatus = document.querySelector('#event-feed-status');
  const mapPanels = document.querySelectorAll('.sidebar, .map-wrap');
  const mapLink = document.querySelector('#event-map-link');
  let useEventCountyOnMap = false;
  const feeds = [
    {id: 'solano', label: 'Solano', county: 'Solano', host: 'solanoemployment.org'},
    {id: 'antelope-valley', label: 'Antelope Valley', county: 'Los Angeles', host: 'avworklocal.com'},
    {id: 'vernon-central', label: 'Vernon-Central/LATTC WorkSource', county: 'Los Angeles',
      host: 'coalitionrcd.org', venue: 'Vernon-Central/LATTC WorkSource Center, 400 W. Washington Blvd.'},
    {id: 'archdiocesan-youth', label: 'Archdiocesan Youth Employment Services', county: 'Los Angeles',
      host: 'ayela.org', organizerPage: 'https://ayela.org/calendar',
      venue: 'See the organizer for location and registration'},
    {id: 'golden-sierra', label: 'Golden Sierra', county: 'Placer', host: 'goldensierra.com'},
    {id: 'sacramento-works', label: 'Sacramento Works', county: 'Sacramento', host: 'seta.net'},
    {id: 'fresno', label: 'Fresno Workforce Connection', county: 'Fresno', host: 'workforce-connection.com'},
    {id: 'san-bernardino', label: 'San Bernardino Workforce Development', county: 'San Bernardino',
      host: 'workforce.sbcounty.gov', format: 'json'},
    {id: 'madera', label: 'Madera Workforce Assistance Center', county: 'Madera',
      host: 'maderaworkforce.org', format: 'json'}
  ];
  const feedResults = new Map();
  let lastFeedAttempt = 0;
  const refreshInterval = 15 * 60 * 1000;

  for (const name of COUNTIES.features.map(f => f.properties.name.replace(/ County$/, '')).sort()) {
    filter.append(new Option(name, name));
  }

  function pacificDateKey() {
    const parts = new Intl.DateTimeFormat('en', {
      timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const fields = Object.fromEntries(parts.map(part => [part.type, part.value]));
    return [fields.year, fields.month, fields.day].join('-');
  }

  function textElement(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function feedTime(value) {
    if (!/^\d{8}T\d{6}$/.test(value || '')) return '';
    const hour = Number(value.slice(9, 11));
    return (hour % 12 || 12) + ':' + value.slice(11, 13) + (hour < 12 ? ' a.m.' : ' p.m.');
  }

  function sessionType(title) {
    if (/\b(?:job fair|hiring event|job talk|board meeting|interview skills|resume workshop|employer workshop|test event|dual enrollment|new employee|staff orientation|volunteer orientation)\b/i.test(title)) return '';
    if (/\bmeet\s*(?:&|and|[-–])\s*greet\b/i.test(title)) return 'Meet & greet';
    if (/\b(?:orientations?|orientaci[oó]n)\b/i.test(title)) return 'Orientation';
    const info = /\b(?:info(?:rmation)?(?:al)?|welcome) sessions?\b|sesi[oó]n informativa/i.test(title);
    return info && /\b(?:WIOA|WDB|AJCC|workforce|job link|training|career center|job center|worksource)\b/i.test(title)
      ? 'Info session' : '';
  }

  function eventUrl(value, feed) {
    try {
      const url = new URL(value || feed.organizerPage);
      if (url.protocol === 'https:' && url.hostname.replace(/^www\./, '') === feed.host) return url.href;
    } catch { /* No public organizer URL was supplied. */ }
    return '';
  }

  function entry(feed, details) {
    const {title, start, end} = details;
    const type = sessionType(title);
    const url = eventUrl(details.url, feed);
    const time = feedTime(start);
    if (!type || !url || !time) return null;
    const date = start.slice(0, 8).replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3');
    const endTime = feedTime(end);
    let when = time + (endTime ? ' – ' + endTime : '') + ' PT';
    if (feed.id === 'antelope-valley') when = 'Check the organizer for session start times.';
    const repeatDay = /^FREQ=WEEKLY;BYDAY=(MO|TU|WE|TH|FR|SA|SU)$/.exec(details.repeat || '')?.[1];
    const days = {MO:'Mondays', TU:'Tuesdays', WE:'Wednesdays', TH:'Thursdays', FR:'Fridays', SA:'Saturdays', SU:'Sundays'};
    return {
      title, county: feed.county, venue: feed.venue || details.venue || feed.label,
      type: repeatDay ? 'Recurring ' + type.toLowerCase() : type,
      date: repeatDay ? '' : date, when: repeatDay ? days[repeatDay] + ' · ' + when : when,
      url, live: true
    };
  }

  function readFeed(calendar, feed) {
    if (!/^BEGIN:VCALENDAR\b/i.test(calendar.trim()) || !/END:VCALENDAR\s*$/i.test(calendar)) {
      throw new Error('The source did not return an iCalendar feed.');
    }
    const entries = new Map();
    const unfolded = calendar.replace(/\r?\n[ \t]/g, '');
    for (const match of unfolded.matchAll(/BEGIN:VEVENT\r?\n([\s\S]*?)\r?\nEND:VEVENT/g)) {
      const fields = new Map();
      for (const line of match[1].split(/\r?\n/)) {
        const colon = line.indexOf(':');
        if (colon > 0) fields.set(line.slice(0, colon), line.slice(colon + 1));
      }
      const unescape = value => (value || '').replace(/\\([,;\\])/g, '$1').replace(/\\n/gi, ' ');
      if (fields.get('STATUS') === 'CANCELLED') continue;
      const item = entry(feed, {
        title: unescape(fields.get('SUMMARY')), url: fields.get('URL'),
        start: fields.get('DTSTART;TZID=America/Los_Angeles'), end: fields.get('DTEND;TZID=America/Los_Angeles'),
        venue: unescape(fields.get('LOCATION')), repeat: fields.get('RRULE')
      });
      if (item) entries.set(JSON.stringify([item.title, item.date, item.when, item.url]), item);
    }
    return [...entries.values()];
  }

  function readEventsJson(payload, feed) {
    if (!Array.isArray(payload.events)) throw new Error('The source did not return a calendar.');
    const compactTime = value => String(value || '').replace(/[-:]/g, '').replace(' ', 'T');
    const decode = value => String(value || '').replace(/&amp;|&#0?38;/g, '&').replace(/&#821[12];/g, '–');
    return payload.events
      .filter(event => event.status === 'publish' && !event.all_day && /^(America\/Los_Angeles|UTC-[78])$/.test(event.timezone))
      .map(event => entry(feed, {
        title: decode(event.title), url: event.url, start: compactTime(event.start_date),
        end: compactTime(event.end_date), venue: decode(event.venue?.venue)
      })).filter(Boolean);
  }

  async function refreshFeeds() {
    if (Date.now() - lastFeedAttempt < refreshInterval || !/^https?:$/.test(location.protocol)) return;
    lastFeedAttempt = Date.now();
    feedStatus.textContent = 'Checking organizer calendars…';
    await Promise.all(feeds.map(async feed => {
      try {
        const response = await fetch('./feeds/' + feed.id + '.' + (feed.format || 'ics'), {signal: AbortSignal.timeout(6000)});
        if (!response.ok) throw new Error('Calendar unavailable');
        const entries = feed.format === 'json'
          ? readEventsJson(await response.json(), feed) : readFeed(await response.text(), feed);
        feedResults.set(feed.id, {entries, current: true});
      } catch {
        const previous = feedResults.get(feed.id);
        feedResults.set(feed.id, {entries: previous?.entries || [], current: false});
      }
    }));
    const current = feeds.filter(feed => feedResults.get(feed.id)?.current).map(feed => feed.label);
    const unavailable = feeds.filter(feed => !feedResults.get(feed.id)?.current).map(feed => feed.label);
    feedStatus.textContent = [
      current.length ? 'Organizer feeds loaded: ' + current.join(', ') + '.' : '',
      unavailable.length ? 'Organizer calendar unavailable for ' + unavailable.join(', ') + '. Check the organizer links for updates.' : ''
    ].filter(Boolean).join(' ');
    renderEvents();
  }

  function eventCard(item, today) {
    const article = document.createElement('article');
    article.className = 'event-card';
    const needsRefresh = !item.live && item.type === 'Recurring orientation' && today >= '2027-03-02';
    const schedule = needsRefresh ? 'Check the organizer for the current schedule.' : item.when;
    article.append(textElement('span', item.type, 'pill'), textElement('h3', item.title));
    if (item.date) {
      const day = new Date(item.date + 'T12:00:00Z').toLocaleDateString('en-US', {
        timeZone: 'America/Los_Angeles', weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
      });
      const date = textElement('time', day + ' · ' + schedule);
      date.dateTime = item.date;
      const line = document.createElement('p');
      line.append(date);
      article.append(line);
    } else {
      article.append(textElement('p', schedule));
    }
    article.append(textElement('p', item.county + ' County · ' + item.venue, 'event-meta'));
    if (item.note && !needsRefresh) article.append(textElement('p', item.note, 'event-meta'));
    const link = textElement('a', 'View organizer’s page');
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener';
    article.append(link, textElement('p', item.live ? 'Organizer calendar feed' : 'Source checked ' + checked, 'event-meta'));
    return article;
  }

  function renderEvents() {
    const today = pacificDateKey();
    const fromFeeds = [...feedResults.values()].flatMap(result =>
      result.entries.map(item => result.current ? item : {...item, note: 'Calendar update unavailable. Confirm this listing with the organizer.'})
    );
    const snapshot = listings.filter(item => {
      const result = feedResults.get(item.feed);
      return !result?.current && !result?.entries.length;
    });
    const visible = [...snapshot, ...fromFeeds].filter(item =>
      (!filter.value || item.county === filter.value) && (!item.date || item.date >= today)
    ).sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));
    eventList.replaceChildren(...visible.map(item => eventCard(item, today)));
    eventStatus.textContent = visible.length
      ? visible.length + (visible.length === 1 ? ' listing' : ' listings')
      : 'No upcoming sessions are listed here' + (filter.value ? ' for ' + filter.value + ' County.' : '.');
  }

  function showView() {
    const showEvents = location.hash === '#orientations';
    eventView.hidden = !showEvents;
    mapPanels.forEach(panel => { panel.hidden = showEvents; });
    (showEvents ? mapNav : eventsNav).removeAttribute('aria-current');
    (showEvents ? eventsNav : mapNav).setAttribute('aria-current', 'page');

    if (showEvents) {
      renderEvents();
      refreshFeeds();
      return;
    }

    window.dispatchEvent(new Event('resize'));
    if (useEventCountyOnMap && mapFilter.options.length > 1) {
      document.querySelector('#search').value = '';
      mapFilter.value = filter.value ? filter.value + ' County' : '';
      mapFilter.dispatchEvent(new Event('change'));
    }
    useEventCountyOnMap = false;
  }

  filter.addEventListener('change', renderEvents);
  eventsNav.addEventListener('click', () => {
    if (location.hash !== '#orientations' && mapFilter.value) {
      filter.value = mapFilter.value.replace(/ County$/, '');
    }
  });
  mapLink.addEventListener('click', () => { useEventCountyOnMap = true; });
  window.addEventListener('hashchange', showView);
  window.addEventListener('pageshow', showView);
  window.addEventListener('focus', () => { if (!eventView.hidden) refreshFeeds(); });
  window.setInterval(() => {
    if (!eventView.hidden && document.visibilityState === 'visible') refreshFeeds();
  }, refreshInterval);
  showView();
})();
