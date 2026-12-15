(function () {
  'use strict';

  const WHATSAPP_NUMBER = '918618682239';

  /* ========================================================================
     Package Data (All 7 Tour Categories from Yadgiri)
     ======================================================================== */
  const PACKAGES = {
    family: {
      category: 'Family Tour Packages',
      title: 'Hampi, Mysuru & Coorg Family Special',
      route: 'Yadgiri (585201 / 585202) → Hampi → Mysuru → Coorg',
      duration: '4 Days / 3 Nights',
      price: '₹6,499/person',
      selectValue: 'Family Tour Packages (Hampi / Mysuru / Coorg)',
      days: [
        {
          title: 'Day 1: Yadgiri Departure & Hampi UNESCO Heritage',
          detail: 'Early morning doorstep pickup from Yadgiri (585 201 / 585 202) in AC Innova or Tempo Traveller. En-route breakfast, followed by Virupaksha Temple, Vittala Stone Chariot, Lotus Mahal, and sunset at Hemakuta Hill. Overnight stay in Hampi family hotel.'
        },
        {
          title: 'Day 2: Drive to Mysuru & Illuminated Palace Evening',
          detail: 'After breakfast, scenic drive to Mysuru. Check-in to your 3-star family resort, visit Chamundi Hills, Mysuru Zoo, and evening illumination at Mysore Palace & Brindavan Gardens. Dinner & overnight stay.'
        },
        {
          title: 'Day 3: Coorg Coffee Hills, Abbey Falls & Golden Temple',
          detail: 'Morning excursion to Bylakuppe Golden Temple, Dubare Elephant Camp, Abbey Falls, and Raja’s Seat sunset viewpoint with candid family photography & videography session.'
        },
        {
          title: 'Day 4: Talakaveri / Mandalpatti & Return to Yadgiri',
          detail: 'Relaxed breakfast, coffee & spice shopping, and comfortable highway return to Yadgiri with hygienic meal stops and digital photo/reel delivery.'
        }
      ],
      inclusions: [
        'AC Sedan / SUV / Pushback Tempo Traveller with fuel & tolls',
        '3 Nights verified 3-star family hotel & resort accommodation',
        'Daily breakfast, lunch & dinner (Veg & Non-Veg options)',
        'Driver bata, state permit & parking charges',
        'Complimentary candid family photography & highlight travel reel'
      ],
      exclusions: [
        'Monument entry & camera tickets (paid at actuals)',
        'Personal shopping, laundry, or tips',
        'Any extra adventure ride not listed in itinerary'
      ],
      cancellation: '100% free rescheduling up to 10 days before departure. 75% refund for cancellations 7+ days prior; 50% refund between 3–6 days; non-refundable within 48 hours of departure.'
    },

    friends: {
      category: 'Friends Tour Packages',
      title: 'Goa Beach & Dudhsagar Squad Escape',
      route: 'Yadgiri → Dudhsagar / Old Goa → North & South Goa',
      duration: '3 Days / 2 Nights',
      price: '₹5,499/person',
      selectValue: 'Friends Tour Packages (Goa / Dandeli)',
      days: [
        {
          title: 'Day 1: Overnight Departure from Yadgiri & North Goa Arrival',
          detail: 'Evening pickup from Yadgiri in music-equipped AC Tempo Traveller. Morning arrival in North Goa, poolside resort check-in, breakfast, and afternoon beach-hopping at Calangute, Baga & Anjuna with sunset fort views at Chapora.'
        },
        {
          title: 'Day 2: Water Sports, Old Goa & South Goa Sunset Cruise',
          detail: 'Morning water-sports window (parasailing, jet ski, banana ride guidance), heritage stop at Basilica of Bom Jesus, and relaxing golden-hour hangout at Colva / Palolem with group reel shooting.'
        },
        {
          title: 'Day 3: Spice Plantation / Dudhsagar & Return to Yadgiri',
          detail: 'Breakfast & check-out, optional Dudhsagar jeep safari or spice plantation visit, souvenir shopping in Panjim, and overnight return back to Yadgiri.'
        }
      ],
      inclusions: [
        'AC Pushback Tempo Traveller with Bluetooth sound system & mood lights',
        '2 Nights swimming-pool resort stay on twin/triple sharing',
        'Breakfast & dinner included for all tour days',
        'Toll, border tax, parking & experienced highway driver',
        'Dedicated group photography & Instagram-ready travel reels'
      ],
      exclusions: [
        'Water sports & Dudhsagar jeep safari tickets',
        'Personal beverages & club entry fees',
        'Scooter rentals inside Goa (assisted on request)'
      ],
      cancellation: 'Free date shift up to 10 days prior. 70% refund 7+ days before departure; 40% refund 3–6 days prior; no refund within 48 hours.'
    },

    couple: {
      category: 'Couple Tour Packages',
      title: 'Coorg & Chikmagalur Romantic Misty Getaway',
      route: 'Yadgiri → Chikmagalur Mullayanagiri → Coorg Estate',
      duration: '3 Days / 2 Nights',
      price: '₹8,999/person',
      selectValue: 'Couple Tour Packages (Coorg / Chikmagalur)',
      days: [
        {
          title: 'Day 1: Private AC Cab from Yadgiri & Chikmagalur Arrival',
          detail: 'Chauffeur-driven AC Dzire/Etios pickup from Yadgiri. Scenic arrival into Chikmagalur coffee estates, check-in to a private boutique cottage, misty evening walk & warm bonfire dinner.'
        },
        {
          title: 'Day 2: Mullayanagiri Sunrise, Hebbe Falls & Coorg Drive',
          detail: 'Watch golden sunrise above the clouds at Mullayanagiri Peak, visit Baba Budangiri, and drive to Coorg for a romantic candlelight dinner setup and estate cottage stay.'
        },
        {
          title: 'Day 3: Couple Photoshoot, Raja’s Seat & Return',
          detail: 'Morning coffee-estate couple photoshoot & short film shoot, visit Abbey Falls & Madikeri Fort, and comfortable drive back to Yadgiri.'
        }
      ],
      inclusions: [
        'Dedicated private AC Sedan with courteous chauffeur',
        '2 Nights romantic boutique estate cottage / resort stay',
        'Daily breakfast + 1 curated candlelight dinner',
        'Complimentary 45-minute couple photography & cinematic reel',
        'All tolls, fuel, taxes & driver allowance'
      ],
      exclusions: [
        '4x4 Jeep ride charges at Mullayanagiri / Mandalpatti',
        'Lunch & personal spa/massage sessions',
        'Entry tickets at waterfalls or parks'
      ],
      cancellation: 'Free rescheduling up to 7 days before travel. 75% refund 7+ days prior; 50% refund 3–6 days prior; within 48 hours hotel retention charges apply.'
    },

    adventure: {
      category: 'Adventure Tour Packages',
      title: 'Dandeli White-Water Rafting & Gokarna Trek',
      route: 'Yadgiri → Dandeli Jungle Camp → Gokarna Beaches',
      duration: '3 Days / 2 Nights',
      price: '₹5,999/person',
      selectValue: 'Adventure Tour Packages (Dandeli / Gokarna)',
      days: [
        {
          title: 'Day 1: Yadgiri to Dandeli Forest Camp & River Activities',
          detail: 'Overnight travel from Yadgiri, morning check-in at Dandeli riverside camp. Enjoy kayaking, zorbing, natural jacuzzi bath, zip-lining, and evening campfire with music.'
        },
        {
          title: 'Day 2: Kali River Rafting & Gokarna Coastal Trail',
          detail: 'Morning Grade 2–3 white-water rafting on the Kali River, followed by transfer to Gokarna. Guided cliff trek covering Paradise, Half Moon & Om Beach at sunset.'
        },
        {
          title: 'Day 3: Vibhooti Falls, Mirjan Fort & Return to Yadgiri',
          detail: 'Visit Mahabaleshwar Temple, hike to Vibhooti Waterfalls, explore Mirjan Fort, and head back comfortably to Yadgiri with full action video footage.'
        }
      ],
      inclusions: [
        'AC Tempo Traveller / Bus transport from Yadgiri',
        '1 Night Dandeli jungle tent + 1 Night Gokarna beach camp/stay',
        'All camp meals (Breakfast, Lunch & Dinner) + campfire',
        'Kayaking, zorbing & guided Gokarna beach trek',
        'Action camera photography & adventure highlight video'
      ],
      exclusions: [
        'Long-stretch white-water rafting fee (varies by dam water release)',
        'Scuba diving at Netrani Island (available as add-on)',
        'Personal gear or waterproof pouches'
      ],
      cancellation: '75% refund up to 7 days before departure; 50% refund 3–6 days before; non-refundable within 48 hours due to forest camp bookings.'
    },

    school: {
      category: 'School & College Tour Packages',
      title: 'Karnataka Heritage & Educational Study Tour',
      route: 'Yadgiri → Badami • Pattadakal • Aihole • Hampi / Mysuru',
      duration: '3 Days / 2 Nights',
      price: '₹2,999/person',
      selectValue: 'School & College Tour Packages',
      days: [
        {
          title: 'Day 1: Yadgiri Campus Pickup & Badami Cave Temples',
          detail: 'Punctual morning departure from school/college campus in Yadgiri via GPS-tracked luxury AC/Non-AC coach. Guided historical walk at Badami Cave Temples, Agastya Lake, Aihole & Pattadakal UNESCO monuments.'
        },
        {
          title: 'Day 2: Hampi Heritage Circuit & Science/Dam Visit',
          detail: 'Full-day educational exploration of Hampi monuments, Archaeological Museum, and Tungabhadra Dam gardens. Evening supervised DJ & cultural night at the hotel.'
        },
        {
          title: 'Day 3: Interactive Quiz, Group Film & Return to Yadgiri',
          detail: 'Morning heritage visit, group photo & farewell reel shoot, lunch stop, and safe drop-off at campus in Yadgiri by evening.'
        }
      ],
      inclusions: [
        '35 / 50-Seater GPS-enabled Luxury Coach with First-Aid Kit',
        'Dedicated Shree Journeys Tour Captain & student safety marshal',
        'Separate safe dorms/rooms for boys, girls & faculty',
        'Hygienic student-friendly Breakfast, Lunch, Evening Snacks & Dinner',
        '1 Complimentary faculty per 15 students + official tour video & group album'
      ],
      exclusions: [
        'Personal pocket expenses',
        'Special museum / planetarium tickets unless opted in quote'
      ],
      cancellation: 'Flexible institutional rescheduling allowed up to 14 days prior. Headcount adjustments accepted up to 5 days before departure.'
    },

    temple: {
      category: 'Temple Tour Packages',
      title: 'Tirupati, Mantralayam & Srisailam Sacred Yatra',
      route: 'Yadgiri → Mantralayam → Tirupati Balaji → Srisailam',
      duration: '3 Days / 2 Nights',
      price: '₹4,499/person',
      selectValue: 'Temple Tour Packages (Tirupati / Mantralayam / Srisailam)',
      days: [
        {
          title: 'Day 1: Yadgiri Departure & Sri Raghavendra Swamy Mutt',
          detail: 'Morning AC vehicle pickup from Yadgiri 585 201 / 585 202. Peaceful darshan at Mantralayam Sri Raghavendra Swamy Mutt and Panchamukhi Anjaneya Temple, followed by overnight travel/stay toward Tirupati.'
        },
        {
          title: 'Day 2: Tirumala Sri Venkateswara Darshan & Padmavathi Temple',
          detail: 'Fresh-up at clean Tirupati lodge, assisted darshan scheduling at Tirumala Balaji Temple, Tiruchanur Padmavathi Ammavari Temple, and pure satvik vegetarian meals.'
        },
        {
          title: 'Day 3: Srisailam Mallikarjuna Jyotirlinga & Return to Yadgiri',
          detail: 'Morning drive via Srisailam route (or Kanipakam/Srikalahasti option), Mallikarjuna Swamy & Bhramaramba Devi darshan, and comfortable evening return to Yadgiri.'
        }
      ],
      inclusions: [
        'Elder-friendly AC Sedan / Innova / Tempo Traveller',
        'Clean family rooms near temple premises for fresh-up & night stay',
        '100% Pure Vegetarian satvik meals & bottled drinking water',
        'Darshan slot booking guidance & local coordinator help',
        'Family group portraits outside temple complexes'
      ],
      exclusions: [
        'TTD Special Entry ₹300 Darshan ticket (booked at actuals with ID proof)',
        'Pooja sevas, laddoo prasadam extras & personal offerings'
      ],
      cancellation: 'TTD darshan tickets are non-refundable per temple board rules; vehicle & hotel portion refundable 75% up to 7 days prior.'
    },

    picnic: {
      category: '1-Day Picnic Packages',
      title: 'Yadgiri Weekend Waterfall, Fort & Dam Picnic',
      route: 'Yadgiri → Chhaya Bhagavati → Narayanpur Dam / Bidar',
      duration: '1 Day (Same-Day Return)',
      price: '₹999/person',
      selectValue: '1-Day Picnic Packages',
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

  let activePackageKey = 'family';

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
      const match = category === 'all' || card.dataset.category === category;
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
