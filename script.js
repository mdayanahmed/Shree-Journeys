(function () {
  'use strict';

  const WHATSAPP_NUMBER = '918618682239';

  /* ========================================================================
     Package Data (Real Tours Planned & Offered by Shree Journeys)
     ======================================================================== */
  const PACKAGES = {
    karnatakaGhats: {
      category: 'Family & Group Tour',
      title: 'Karnataka Coast & Western Ghats Tour',
      route: 'Yadgiri → Dandeli → Murudeshwara → Udupi / Malpe → Dharmasthala → Kukke Subramanya → Sakleshpur → Hassan → Yadgiri',
      duration: '6 Days / 5 Nights',
      price: 'Custom Quote (Group Based)',
      selectValue: 'Karnataka Coast & Western Ghats Tour (6D/5N)',
      days: [
        {
          title: 'Day 1: Yadgiri (9:30 PM Departure) to Dandeli | River Adventure',
          detail: 'Night departure from Yadgiri at 9:30 PM. Arrive in Dandeli in the morning, freshen up and enjoy breakfast. Optional water activities (individual payment): Kali River rafting, kayaking, zip line & roller/camp rides. Lunch in Dandeli with time to shower and rest.'
        },
        {
          title: 'Day 2: Dandeli to Murudeshwara | Coastal Evening',
          detail: 'Depart Dandeli after lunch and travel towards Murudeshwara. Check in and relax, take a coastal evening walk, and admire the illuminated temple complex and towering Shiva statue from outside viewpoints. Dinner & overnight stay in Murudeshwara.'
        },
        {
          title: 'Day 3: Murudeshwara to Udupi | Temple & Malpe Beach',
          detail: 'Morning darshan at Murudeshwara Temple and breakfast, then proceed to Udupi. Afternoon at Malpe Beach & Sea Walk with optional water sports (jet ski, parasailing, banana boat, speed boat, kayaking — individually paid). Dinner & overnight stay in Udupi.'
        },
        {
          title: 'Day 4: Udupi → Dharmasthala → Kukke Subramanya',
          detail: 'Morning darshan at Udupi Sri Krishna Temple and breakfast. Proceed to Sri Manjunatha Temple in Dharmasthala (Anna Prasada subject to temple schedule). Evening travel to Kukke Subramanya for dinner and overnight stay.'
        },
        {
          title: 'Day 5: Kukke Subramanya to Sakleshpur | Western Ghats Sightseeing',
          detail: 'Morning darshan at Kukke Subramanya Temple and breakfast. Scenic drive through the Western Ghats to Sakleshpur, visiting Bettada Bhairaveshwara Temple and Star Fort (Manjarabad Fort). Dinner & stay in Sakleshpur (or as confirmed).'
        },
        {
          title: 'Day 6: Sakleshpur to Hassan | Return to Yadgiri',
          detail: 'Continue morning sightseeing around Sakleshpur and ghats photography stops. Travel to Hassan for food/dinner break and rest, then depart Hassan for the return journey to Yadgiri.'
        }
      ],
      inclusions: [
        'AC / Non-AC Vehicle tailored to group size with driver, tolls & permits',
        '5 Nights accommodation across Dandeli/Murudeshwara, Udupi, Kukke & Sakleshpur',
        'Breakfast, lunch & dinner arrangement as confirmed per group plan',
        'Temple darshan scheduling support & local ghats sightseeing stops',
        'Optional photography & travel videography add-on'
      ],
      exclusions: [
        'Dandeli rafting, kayaking, zip line & Malpe Beach water sports (individual payment)',
        'Personal shopping, special temple seva tickets & beverages'
      ],
      cancellation: 'Confirm room arrangements and meals before departure. Free rescheduling up to 10 days prior; 75% refund 7+ days before departure; 50% refund 3–6 days prior.'
    },

    coastalKarnataka: {
      category: 'Friends & Adventure Tour',
      title: 'Coastal Karnataka: Dandeli, Gokarna, Honnavar & Murudeshwar',
      route: 'Yadgiri (354 km) → Dandeli (133 km) → Gokarna (52 km) → Honnavar (26 km) → Murudeshwar (106 km) → Sirsi (414 km) → Yadgiri (~1,085 km)',
      duration: '3 Days / 2 Nights (~1,085 km)',
      price: 'Custom Quote (9+ Pax)',
      selectValue: 'Coastal Karnataka: Dandeli, Gokarna & Murudeshwar (3D/2N)',
      days: [
        {
          title: 'Day 1: Yadgiri (9:30 PM Departure) → Dandeli → Gokarna Beach Resort',
          detail: 'Depart Yadgiri at 9:30 PM (approx. 354 km). Reach Dandeli at 6:00 AM, freshen up & breakfast. Morning water activities (individual payment) & nearby sightseeing. After lunch, depart for Gokarna (approx. 133 km), reach by 7:00 PM, check in at Beach Resort with 24/7 private beach access & dinner.'
        },
        {
          title: 'Day 2: Gokarna → Honnavar Mangrove Boardwalk → Murudeshwar',
          detail: '5:00 AM wake-up for Gokarna temple visit & breakfast, followed by 1 hour at the beach. 10:00 AM depart for Honnavar (52 km); reach by 12:00 PM for Mangrove Boardwalk, boating (individual payment) & lunch. 5:00 PM depart for Murudeshwar (26 km), check in ~6:00 PM for temple & beach views, night shopping & dinner.'
        },
        {
          title: 'Day 3: Murudeshwar Temple → Sirsi → Return to Yadgiri',
          detail: '6:00 AM visit Murudeshwar Temple followed by breakfast. 9:00 AM depart for Yadgiri via Sirsi (Murudeshwar → Sirsi ~106 km; Sirsi → Yadgiri ~414 km) with suitable en-route sightseeing. Expected arrival at Yadgiri ~10:00 PM.'
        }
      ],
      inclusions: [
        'Round-trip transport from Yadgiri covering ~1,085 km circuit with driver & tolls',
        '1 Night Gokarna Beach Resort (24/7 private beach access) + 1 Night Murudeshwar stay',
        'Breakfast, lunch & dinner schedule across all 3 days',
        'Trip coordinator support and photography & videography memories'
      ],
      exclusions: [
        'Dandeli water activities and Honnavar boating (payable individually)',
        'Personal shopping and extra snacks'
      ],
      cancellation: 'Timings are estimates subject to traffic, weather & temple queues. 75% refund 7+ days prior; 50% refund 3–6 days prior; non-refundable within 48 hours.'
    },

    honeymoonGokarna: {
      category: 'Honeymoon Package — Yadgir',
      title: 'Gokarna Private Beach & Yana Honeymoon Package',
      route: 'Yadgir → Gokarna Private Beach Luxury Stay → Yana Caves → Vibhuti Waterfalls → Sirsi → Yadgir (1,200 km)',
      duration: '3 Nights / 2 Days',
      price: '₹24,999/couple',
      selectValue: 'Gokarna Private Beach & Yana Honeymoon (₹24,999)',
      days: [
        {
          title: 'Night 1: Yadgir to Gokarna (Overnight Private Vehicle)',
          detail: 'Comfortable departure from Yadgir in a dedicated private AC vehicle for an overnight journey towards coastal Gokarna (round-trip 1,200 km).'
        },
        {
          title: 'Day 1: Gokarna Private Beach Luxury Stay, Photoshoot & Fire Camp',
          detail: 'Arrive at Gokarna and check in to an exclusive couple-friendly Private Beach Luxury Stay with direct beach access. Enjoy beachside leisure, couple photography & videography, and an evening fire camp by the beach. Breakfast, Lunch, Dinner, Tea/Coffee & Snacks included.'
        },
        {
          title: 'Day 2: Yana Caves Temple, Vibhuti Waterfalls & Sirsi Temple',
          detail: 'After check-out, visit iconic Yana Caves Temple for scenic darshan, followed by Vibhuti Waterfalls (entry tickets included) and Sirsi Temple darshan. Breakfast, Lunch, Dinner, Tea/Coffee & Snacks included.'
        },
        {
          title: 'Night 3: Sirsi to Yadgir (Return Overnight Journey)',
          detail: 'Evening departure from Sirsi for your comfortable overnight return journey back to Yadgir.'
        }
      ],
      inclusions: [
        'Private Vehicle from Yadgir (Total 1,200 km), Tolls, Driver Batta & Parking charges',
        'Private Beach Luxury Stay at Gokarna with Evening Fire Camp',
        '2 Breakfasts, 2 Lunches, 2 Dinners, plus Tea / Coffee & Snacks',
        'Vibhuti Waterfalls entry tickets & Beach enjoyments',
        'Complimentary Couple Photography & Videography'
      ],
      exclusions: [
        'Personal shopping or extra room service orders',
        'Optional water sports if opted privately'
      ],
      cancellation: 'Free date rescheduling up to 7 days prior. 75% refund 7+ days before departure; 50% refund 3–6 days prior.'
    },

    staffSakleshpur: {
      category: 'Staff & Weekend Hill Tour',
      title: 'Sakleshpur, Manjarabad Fort & Bisle Ghat Tour',
      route: 'Yadgir → Hassan → Manjarabad Fort → Magajahalli Abbe Falls → Pandavara Betta → Bisle Ghat → Shettihalli Church → Yadgir',
      duration: '2 Days / 1 Night (1,300–1,500 km)',
      price: '₹9,445/person',
      selectValue: 'Sakleshpur, Manjarabad Fort & Bisle Ghat (2D/1N)',
      days: [
        {
          title: 'Day 1: Yadgir → Hassan → Manjarabad Fort → Abbe Falls → Pandavara Betta',
          detail: 'Overnight drive from Yadgir reaching Hassan at 6:00 AM. Sightseeing at Manjarabad Star Fort, Magajahalli Abbe Falls, and evening drive to Pandavara Betta. Breakfast, Lunch & Dinner included; overnight stay at Pandavara Betta.'
        },
        {
          title: 'Day 2: Pandavara Betta → Bisle Ghat View Point → Shettihalli Church → Yadgir',
          detail: 'Morning scenic drive and sightseeing at Bisle Ghat View Point, followed by historic Shettihalli Floating Church before starting the return journey to Yadgir. Breakfast, Lunch & Dinner included.'
        }
      ],
      inclusions: [
        'All-Inclusive Package (Reference: ₹85,000 total / ₹9,445 per head for 9 staff members)',
        'Vehicle, Driver Batta, Toll Charges & Parking Charges',
        'Entry Tickets & Water Bottles',
        '1 Night Accommodation at Pandavara Betta',
        '2 Breakfasts, 2 Lunches, 2 Dinners + Photography & Videography'
      ],
      exclusions: [
        'Personal purchases or off-itinerary detours'
      ],
      cancellation: '75% refund up to 7 days prior; 50% refund 3–6 days before departure; non-refundable within 48 hours.'
    },

    collegeCoastal: {
      category: 'School & College Educational Tour',
      title: 'Mysore, Coastal Karnataka & Yana Educational Tour',
      route: 'Yadgir → Mysore → Kukke → Dharmasthala → Udupi / Malpe → Murudeshwara → Honnavar → Gokarna → Vibhuti Falls → Yana Caves → Sirsi → Yadgir',
      duration: '4 Days / 4 Nights (1,400–1,800 km)',
      price: '₹6,000/person',
      selectValue: 'School & College Educational Tour (Mysore & Coast)',
      days: [
        {
          title: 'Departure (9:00 PM): Yadgir to Mysore Overnight Bus',
          detail: '9:00 PM departure from college/school campus in Yadgir via dedicated luxury bus for an overnight journey to Mysore (planned for 48 members: students & staff).'
        },
        {
          title: 'Day 1: Mysore Sightseeing → Kukke Subramanya (Overnight Stay 1)',
          detail: 'Full Mysore sightseeing covering Chamundi Betta, Mysore Zoo & Mysore Palace (entry tickets included). Proceed to Kukke for temple visit and local sightseeing. Overnight stay at Kukke.'
        },
        {
          title: 'Day 2: Kukke → Dharmasthala → Udupi & Malpe Beach (Overnight Stay 2)',
          detail: 'Visit Dharmasthala Temple and local sights, then proceed to Udupi for Sri Krishna Temple visit, local sightseeing, Malpe Beach & beach activities. Overnight stay in Udupi.'
        },
        {
          title: 'Day 3: Udupi → Murudeshwara → Honnavar → Gokarna (Overnight Stay 3)',
          detail: 'Murudeshwara temple & beach visit, followed by Honnavar Mangrove Boardwalk Bridge, Eco-friendly Beach & Boating. Evening proceed to Gokarna for temple visit and overnight stay.'
        },
        {
          title: 'Day 4: Gokarna → Vibhuti Waterfalls → Yana Caves → Sirsi → Yadgir',
          detail: 'Morning visit to Vibhuti Waterfalls (entry included) and Yana Caves, then drive via Sirsi for the return journey to Yadgir.'
        }
      ],
      inclusions: [
        'Dedicated Tour Bus (1,400–1,800 km), Driver Batta, Toll & Parking charges',
        '3 Overnight Stays (Kukke, Udupi & Gokarna)',
        '4 Breakfasts, 4 Lunches & 4 Dinners',
        'Mysore Palace & Zoo, Honnavar Boardwalk & Vibhuti Waterfalls entry tickets',
        'Official Tour Photography & Videography'
      ],
      exclusions: [
        'Personal student pocket expenses & optional water rides'
      ],
      cancellation: 'Flexible educational institution rescheduling up to 14 days prior; student headcount updates accepted up to 5 days prior.'
    },

    devotionalUjjain: {
      category: 'Devotional Tour Plan',
      title: 'Ujjain, Shirdi, Nashik & Shani Shignapur Devotional Tour',
      route: 'Kalaburagi / Yadgiri → Solapur → Tulajapur → Shani Shignapur (Stay) → Shirdi → Nashik → Trimbakeshwar → Ujjain (Stay) → Akola (Stay) → Return',
      duration: '4 Days / 4 Nights (2,200–2,600 km)',
      price: '₹11,999/person',
      selectValue: 'Ujjain, Shirdi, Nashik & Shani Shignapur Devotional Tour',
      days: [
        {
          title: 'Day 1: Origin → Solapur → Tulajapur → Shani Shignapur (Overnight Stay 1)',
          detail: 'Round-trip departure by 48-Seater Bus covering Solapur & Tulajapur Tulja Bhavani darshan en route, arriving at Shani Shignapur for darshan and Overnight Stay 1.'
        },
        {
          title: 'Day 2: Shani Shignapur → Shirdi → Nashik → Trimbakeshwar → Ujjain',
          detail: 'Morning darshan at Shirdi Sai Baba Temple, followed by Nashik and Trimbakeshwar Jyotirlinga darshan, then onward overnight drive towards Ujjain.'
        },
        {
          title: 'Day 3: Ujjain Mahakaleshwar Darshan (Overnight Stay 2)',
          detail: 'Sacred darshan & temple sightseeing in Ujjain with fresh hot meals prepared by our dedicated tour cooks, and Overnight Stay 2 in Ujjain.'
        },
        {
          title: 'Day 4: Ujjain → Akola (Overnight Stay 3) → Return Arrival',
          detail: 'Return journey via Akola (Overnight Stay 3) and arrival back home. (Total 8 destinations across 2,200–2,600 km; reference package ₹5,27,956 for 44 members).'
        }
      ],
      inclusions: [
        '48-Seater Bus, All Tolls, Maharashtra Bus Permit & Parking Charges',
        '3 Overnight Stays (Shani Shignapur, Ujjain & Akola)',
        '4 Breakfasts, 4 Lunches, 4 Dinners & Tea / Coffee',
        'Dedicated Staff: 2 Drivers, 2 Cooks, 1 Guide / Caretaker & 1 Photographer & Videographer',
        'Emergency Medicine Kit on board'
      ],
      exclusions: [
        'Special VIP temple darshan passes or personal pooja offerings'
      ],
      cancellation: '75% refund 10+ days prior (excluding permit charges); 50% refund 4–9 days prior.'
    },

    picnic: {
      category: '1-Day Picnic Packages',
      title: 'Yadgiri Weekend Waterfall, Fort & Dam Picnic',
      route: 'Yadgiri → Chhaya Bhagavati → Narayanpur Dam / Bidar',
      duration: '1 Day (Same-Day Return)',
      price: '₹999/person',
      selectValue: '1-Day Picnic Packages (Yadgiri / Narayanpur)',
      days: [
        {
          title: 'Morning (6:30 AM – 12:30 PM): Pickup, Breakfast & Scenic Sightseeing',
          detail: 'Doorstep pickup across Yadgiri (585 201 & 585 202), fresh hot South Indian breakfast, and scenic drive to Chhaya Bhagavati Waterfall / Narayanpur Dam (or Bidar Fort circuit).'
        },
        {
          title: 'Afternoon (12:30 PM – 4:30 PM): Picnic Lunch, Games & Photography',
          detail: 'Delicious group lunch, fun ice-breaker games, music session, and candid photography & vertical reels shot by our team.'
        },
        {
          title: 'Evening (4:30 PM – 8:30 PM): Sunset View, Snacks & Drop-off',
          detail: 'Hot tea & evening snacks at sunset viewpoint, followed by comfortable return drop-off at your doorstep in Yadgiri.'
        }
      ],
      inclusions: [
        'AC Cab / Tempo Traveller / Bus round-trip from Yadgiri',
        'Breakfast, Group Lunch & Evening Tea/Snacks',
        'Group games kit, portable speaker & tour coordinator',
        'Candid picnic photography & same-week highlight reel'
      ],
      exclusions: [
        'Boating or park entry tickets where applicable',
        'Personal shopping or extra snacks'
      ],
      cancellation: '100% free reschedule up to 48 hours before picnic date. 50% refund on cancellations 24–48 hours prior.'
    }
  };

  /* ========================================================================
     Legal / Policy Content
     ======================================================================== */
  const LEGAL_CONTENT = {
    privacy: {
      title: 'Privacy Policy',
      html: `
        <p><strong>Shree Journeys</strong> (Yadgiri 585 201 &amp; 585 202, Karnataka, India) respects your privacy. Any name, WhatsApp phone number, travel dates, or ID proof details shared for trip planning, vehicle rentals, bus/train tickets, or insurance quotes are used solely to coordinate your requested travel or insurance service.</p>
        <p>We never sell or rent customer contact information to third parties. Information shared via our 2-Step Quote Form is formatted locally in your browser and transmitted directly to our official WhatsApp desk (<strong>+91 8618682239</strong>) only when you choose to send it.</p>
        <p>For data updates or removal requests, contact us on WhatsApp or call <strong>+91 8618682239</strong>.</p>
      `
    },
    terms: {
      title: 'Terms & Conditions',
      html: `
        <p>1. <strong>Booking Confirmation:</strong> Tour packages, vehicle rentals, and hotel bookings are confirmed upon advance payment as specified in your customized WhatsApp quotation.</p>
        <p>2. <strong>ID Requirements:</strong> All passengers must carry valid government photo ID (Aadhaar / Voter ID / Passport / Driving License) for hotel check-in, railway travel, and temple darshan.</p>
        <p>3. <strong>Itinerary Flexibility:</strong> While Shree Journeys strives to follow every scheduled stop, timings may be adjusted due to traffic, weather, or local temple/park regulations for traveler safety.</p>
        <p>4. <strong>Insurance Desk:</strong> Vehicle, Health, and Life insurance quotes are facilitated transparently based on vehicle/applicant details provided by the customer.</p>
      `
    },
    cancellation: {
      title: 'Cancellation & Refund Policy',
      html: `
        <p>We keep cancellations fair and transparent for Yadgiri travelers:</p>
        <ul style="list-style:disc;padding-left:1.25rem;margin-bottom:1rem;">
          <li><strong>10+ Days Before Departure:</strong> Free date rescheduling or 85% refund (excluding non-refundable train/flight/TTD darshan tickets).</li>
          <li><strong>7–9 Days Before Departure:</strong> 75% refund of package/vehicle booking advance.</li>
          <li><strong>3–6 Days Before Departure:</strong> 50% refund subject to hotel/camp retention rules.</li>
          <li><strong>Within 48 Hours of Departure:</strong> Advance is non-refundable, though we assist with partial credits wherever hotels permit.</li>
        </ul>
        <p>Refunds are processed within 5–7 working days via UPI or bank transfer.</p>
      `
    }
  };

  /* ========================================================================
     DOM References
     ======================================================================== */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const packageCards = document.querySelectorAll('.package-card');

  const itineraryModal = document.getElementById('itineraryModal');
  const quoteModal = document.getElementById('quoteModal');
  const legalModal = document.getElementById('legalModal');

  const heroTripFinder = document.getElementById('heroTripFinder');
  const quoteForm = document.getElementById('quoteForm');
  const quoteStep1 = document.getElementById('quoteStep1');
  const quoteStep2 = document.getElementById('quoteStep2');
  const quoteSuccess = document.getElementById('quoteSuccess');
  const stepPill1 = document.getElementById('stepPill1');
  const stepPill2 = document.getElementById('stepPill2');
  const step1Error = document.getElementById('step1Error');
  const step2Error = document.getElementById('step2Error');

  let activePackageKey = 'karnatakaGhats';

  /* ========================================================================
     Utilities
     ======================================================================== */
  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modalEl.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    [itineraryModal, quoteModal, legalModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.style.overflow = '';
  }

  function setActiveFilter(category) {
    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.filter === category;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    packageCards.forEach((card) => {
      const cats = (card.dataset.category || '').split(/\s+/);
      const match = category === 'all' || cats.includes(category);
      card.classList.toggle('is-hidden', !match);
    });
  }

  /* ========================================================================
     Mobile Navigation
     ======================================================================== */
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ========================================================================
     Package Category Filtering & Footer Jump Links
     ======================================================================== */
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveFilter(btn.dataset.filter);
    });
  });

  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetCat = link.dataset.filterJump;
      if (targetCat) setActiveFilter(targetCat);
    });
  });

  /* ========================================================================
     Itinerary Modal
     ======================================================================== */
  function renderItineraryModal(pkgKey) {
    const pkg = PACKAGES[pkgKey];
    if (!pkg) return;
    activePackageKey = pkgKey;

    document.getElementById('itineraryCategory').textContent = pkg.category;
    document.getElementById('itineraryModalTitle').textContent = pkg.title;
    document.getElementById('itineraryMeta').textContent = `${pkg.duration} • ${pkg.route}`;
    document.getElementById('itineraryPrice').textContent = pkg.price;

    const daysContainer = document.getElementById('itineraryDays');
    daysContainer.innerHTML = '';

    pkg.days.forEach((day, idx) => {
      const item = document.createElement('div');
      item.className = 'acc-item';

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'acc-trigger';
      trigger.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
      trigger.innerHTML = `<span>${day.title}</span><span aria-hidden="true">${idx === 0 ? '−' : '+'}</span>`;

      const panel = document.createElement('div');
      panel.className = 'acc-panel';
      panel.hidden = idx !== 0;
      panel.textContent = day.detail;

      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!expanded));
        panel.hidden = expanded;
        trigger.lastElementChild.textContent = expanded ? '+' : '−';
      });

      item.appendChild(trigger);
      item.appendChild(panel);
      daysContainer.appendChild(item);
    });

    const incList = document.getElementById('itineraryInclusions');
    incList.innerHTML = pkg.inclusions.map((i) => `<li>✓ ${i}</li>`).join('');

    const excList = document.getElementById('itineraryExclusions');
    excList.innerHTML = pkg.exclusions.map((e) => `<li>✕ ${e}</li>`).join('');

    document.getElementById('itineraryCancellation').textContent = pkg.cancellation;

    const waBtn = document.getElementById('itineraryWaDirect');
    waBtn.href = buildWhatsAppUrl(
      `Hi Shree Journeys, I viewed the itinerary for "${pkg.title}" (${pkg.duration}, ${pkg.price}) from Yadgiri. Please share available dates and final quote.`
    );

    openModal(itineraryModal);
  }

  document.querySelectorAll('[data-open-itinerary]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderItineraryModal(btn.dataset.openItinerary);
    });
  });

  const itineraryToQuoteBtn = document.getElementById('itineraryToQuoteBtn');
  if (itineraryToQuoteBtn) {
    itineraryToQuoteBtn.addEventListener('click', () => {
      const pkg = PACKAGES[activePackageKey];
      closeAllModals();
      openQuoteModal({ service: pkg ? pkg.selectValue : undefined, startStep: 1 });
    });
  }

  /* ========================================================================
     2-Step Quote Form Modal & Hero Trip Finder
     ======================================================================== */
  function setQuoteStep(stepNum) {
    quoteStep1.hidden = stepNum !== 1;
    quoteStep2.hidden = stepNum !== 2;
    quoteSuccess.hidden = stepNum !== 3;

    stepPill1.classList.toggle('active', stepNum === 1);
    stepPill2.classList.toggle('active', stepNum === 2);

    step1Error.hidden = true;
    step2Error.hidden = true;

    if (stepNum === 2) {
      const svc = document.getElementById('quoteService').value;
      const dates = document.getElementById('quoteDates').value.trim();
      const group = document.getElementById('quoteGroupSize').value;
      document.getElementById('quoteSummaryPreview').textContent = `${svc} • ${dates} • ${group}`;
    }
  }

  function openQuoteModal(options = {}) {
    if (options.service) {
      const serviceSelect = document.getElementById('quoteService');
      const hasOpt = Array.from(serviceSelect.options).some((o) => o.value === options.service);
      if (hasOpt) serviceSelect.value = options.service;
    }
    if (options.dates) {
      document.getElementById('quoteDates').value = options.dates;
    }
    if (options.groupSize) {
      const groupSelect = document.getElementById('quoteGroupSize');
      const hasGroup = Array.from(groupSelect.options).some((o) => o.value === options.groupSize);
      if (hasGroup) groupSelect.value = options.groupSize;
    }

    setQuoteStep(options.startStep || 1);
    openModal(quoteModal);
  }

  document.querySelectorAll('[data-open-quote]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const preset = trigger.dataset.presetService;
      openQuoteModal({ service: preset, startStep: 1 });
    });
  });

  if (heroTripFinder) {
    heroTripFinder.addEventListener('submit', (e) => {
      e.preventDefault();
      const service = document.getElementById('finderService').value;
      const month = document.getElementById('finderMonth').value;
      const groupSize = document.getElementById('finderGroup').value;

      openQuoteModal({
        service,
        dates: month,
        groupSize,
        startStep: 2
      });
    });
  }

  document.getElementById('toStep2Btn').addEventListener('click', () => {
    const dates = document.getElementById('quoteDates').value.trim();
    if (!dates) {
      step1Error.textContent = 'Please enter your preferred travel dates or month.';
      step1Error.hidden = false;
      document.getElementById('quoteDates').focus();
      return;
    }
    setQuoteStep(2);
    document.getElementById('quoteName').focus();
  });

  document.getElementById('backToStep1Btn').addEventListener('click', () => {
    setQuoteStep(1);
  });

  document.getElementById('resetQuoteBtn').addEventListener('click', () => {
    quoteForm.reset();
    setQuoteStep(1);
  });

  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('quoteName').value.trim();
    const rawPhone = document.getElementById('quotePhone').value.replace(/\D/g, '');
    const cleanPhone = rawPhone.length > 10 && rawPhone.startsWith('91') ? rawPhone.slice(2) : rawPhone;

    if (name.length < 2) {
      step2Error.textContent = 'Please enter your full name.';
      step2Error.hidden = false;
      document.getElementById('quoteName').focus();
      return;
    }

    if (cleanPhone.length !== 10) {
      step2Error.textContent = 'Please enter a valid 10-digit WhatsApp mobile number.';
      step2Error.hidden = false;
      document.getElementById('quotePhone').focus();
      return;
    }

    const service = document.getElementById('quoteService').value;
    const dates = document.getElementById('quoteDates').value.trim();
    const groupSize = document.getElementById('quoteGroupSize').value;
    const notes = document.getElementById('quoteNotes').value.trim();
    const pin = document.getElementById('quotePin').value;

    const lines = [
      '*New Trip Inquiry — Shree Journeys*',
      `• *Service/Package:* ${service}`,
      `• *Travel Dates:* ${dates}`,
      `• *Group Size:* ${groupSize}`,
      `• *Pickup Area:* ${pin}`,
      `• *Name:* ${name}`,
      `• *WhatsApp:* +91 ${cleanPhone}`
    ];

    if (notes) {
      lines.push(`• *Notes:* ${notes}`);
    }

    const waUrl = buildWhatsAppUrl(lines.join('\n'));
    document.getElementById('manualWaLink').href = waUrl;
    setQuoteStep(3);

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  /* ========================================================================
     Legal / Policy Modal
     ======================================================================== */
  document.querySelectorAll('[data-open-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.openLegal;
      const content = LEGAL_CONTENT[key];
      if (!content) return;
      document.getElementById('legalModalTitle').textContent = content.title;
      document.getElementById('legalModalBody').innerHTML = content.html;
      openModal(legalModal);
    });
  });

  /* ========================================================================
     Global Modal Close Handlers
     ======================================================================== */
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [itineraryModal, quoteModal, legalModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      if (mainNav && mainNav.classList.contains('is-open')) {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  /* Set Footer Year */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
