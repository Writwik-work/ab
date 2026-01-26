
(function () {
  'use strict';

  const TEST_CLASS = 'decarba-trust-icons-test';
  const HERO_SELECTOR =
    '#shopify-section-template--25824411419009__black_friday_hero_i686rb';

  const CLICK_URL = 'https://decarba.com/pages/order-and-delivery-policy';

  // 🔹 SVG ICONS
  const SVG_FAST_DISPATCH = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <g clip-path="url(#clip0_fast)">
        <path d="M13.874 0.896025C14.0441 0.772171 14.271 0.748958 14.4654 0.841038L22.8839 4.82812L22.9489 4.86417C23.2352 5.04671 23.3038 5.44116 23.0949 5.70973L23.0462 5.76472L21.2415 7.5685L23.0462 9.37319L23.0949 9.42904C23.3033 9.69719 23.2359 10.0919 22.9489 10.2747L22.8839 10.3107L21.0008 11.2013V18.2028C21.0008 18.3918 20.9094 18.5679 20.7583 18.6761L20.6898 18.7175C20.5262 18.8037 18.3395 19.9545 16.2349 21.0622C15.1826 21.6161 14.1509 22.1594 13.4026 22.5532C13.0286 22.7501 12.7249 22.9097 12.5255 23.0147C12.4258 23.0671 12.3519 23.1063 12.3082 23.1292C12.291 23.1383 12.2779 23.1441 12.2704 23.1481L12.2713 23.149L12.2622 23.1535H12.2613L12.2604 23.1526C12.0869 23.2379 11.8967 23.2322 11.7385 23.1518L3.31182 18.7175C3.12081 18.617 3.00083 18.4187 3.00083 18.2028V11.2013L1.11771 10.3107C0.754971 10.1388 0.670948 9.65768 0.955456 9.37319L2.75924 7.5685L0.955456 5.76472C0.671922 5.48071 0.754468 5.00028 1.11771 4.82812L9.5363 0.841038L9.62197 0.808586C9.82366 0.749382 10.045 0.802619 10.197 0.95462L12.0008 2.7584L13.8046 0.95462L13.874 0.896025Z" fill="black" stroke="black" stroke-width="0.276923"/>
      </g>
      <defs>
        <clipPath id="clip0_fast">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>`;

  const SVG_TRACKED_DELIVERY = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12.0013 21.5999C12.0013 21.5999 19.5144 14.9216 19.5144 9.91294C19.5144 5.76361 16.1507 2.3999 12.0013 2.3999C7.85199 2.3999 4.48828 5.76361 4.48828 9.91294C4.48828 14.9216 12.0013 21.5999 12.0013 21.5999Z" stroke="black" stroke-width="2"/>
      <path d="M14.4016 9.60005C14.4016 10.9255 13.3271 12.0001 12.0016 12.0001C10.6761 12.0001 9.60163 10.9255 9.60163 9.60005C9.60163 8.27457 10.6761 7.20005 12.0016 7.20005C13.3271 7.20005 14.4016 8.27457 14.4016 9.60005Z" stroke="black" stroke-width="2"/>
    </svg>`;

  const SVG_14_DAYS = `
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
      <g clip-path="url(#clip0_14d)">
        <path d="M7.71985 22.7949C9.10764 22.7949 10.2327 21.6699 10.2327 20.2821C10.2327 18.8943 9.10764 17.7693 7.71985 17.7693C6.33206 17.7693 5.20703 18.8943 5.20703 20.2821C5.20703 21.6699 6.33206 22.7949 7.71985 22.7949Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M20.2824 22.7949C21.6701 22.7949 22.7952 21.6699 22.7952 20.2821C22.7952 18.8943 21.6701 17.7693 20.2824 17.7693C18.8946 17.7693 17.7695 18.8943 17.7695 20.2821C17.7695 21.6699 18.8946 22.7949 20.2824 22.7949Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M11.4863 10.231L8.97346 12.7438M5.20423 20.2822H2.69141V6.46173C2.69141 6.12851 2.82378 5.80894 3.0594 5.57332C3.29502 5.33769 3.6146 5.20532 3.94782 5.20532H15.2555V12.7438H8.97346L11.4863 15.2566L5.20423 20.2822Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M10.2305 20.2822H17.7689" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M15.2539 6.46143H21.536L25.3052 12.7435V20.2819H22.7924" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <defs>
        <clipPath id="clip0_14d">
          <rect width="28" height="28" fill="white"/>
        </clipPath>
      </defs>
    </svg>`;

  if (document.body.classList.contains(TEST_CLASS)) return;
  document.body.classList.add(TEST_CLASS);

  const waitForElement = (selector) => {
    return new Promise((resolve) => {
      if (document.querySelector(selector)) return resolve();
      const obs = new MutationObserver(() => {
        if (document.querySelector(selector)) {
          obs.disconnect();
          resolve();
        }
      });
      obs.observe(document.documentElement, { childList: true, subtree: true });
    });
  };

  const loadTest = () => {
    const hero = document.querySelector(HERO_SELECTOR);
    if (!hero) return;

    const html = `
      <section class="trust-icons-clone">
        <div class="trust-icons-clone__track">

          <a href="${CLICK_URL}" class="trust-icons-clone__item" aria-label="Fast Dispatch">
            <div class="trust-icons-clone__icon">
              ${SVG_FAST_DISPATCH}
            </div>
            <p class="title">Fast Dispatch</p>
            <p class="desc">Orders out within 48 hours</p>
          </a>

          <a href="${CLICK_URL}" class="trust-icons-clone__item" aria-label="Tracked Delivery">
            <div class="trust-icons-clone__icon">
              ${SVG_TRACKED_DELIVERY}
            </div>
            <p class="title">Tracked Delivery</p>
            <p class="desc">Tracking sent by email</p>
          </a>

          <a href="${CLICK_URL}" class="trust-icons-clone__item" aria-label="14-Day Returns">
            <div class="trust-icons-clone__icon">
              ${SVG_14_DAYS}
            </div>
            <p class="title">14-Day Returns</p>
            <p class="desc">
              Start a return via <span class="trust-icons-clone__underline">info@decarba.com</span>
            </p>
          </a>

        </div>

        <div class="trust-icons-clone__cues" aria-hidden="true">
          <span class="trust-icons-clone__cue trust-icons-clone__cue--active"></span>
          <span class="trust-icons-clone__cue"></span>
          <span class="trust-icons-clone__cue"></span>
        </div>
      </section>
    `;

    hero.insertAdjacentHTML('afterend', html);
    // ---------- Mobile slider + cues logic ----------
    const track = document.querySelector('.trust-icons-clone__track');
    const items = track ? Array.from(track.children) : [];
    const cues = Array.from(
      document.querySelectorAll('.trust-icons-clone__cue')
    );

    if (!track || items.length === 0 || cues.length === 0) return;

    let currentIndex = 0;
    let autoTimer = null;

    const isMobile = () => window.innerWidth <= 768;

    const updateCues = () => {
      cues.forEach((cue, idx) => {
        cue.classList.toggle('trust-icons-clone__cue--active', idx === currentIndex);
      });
    };

    const scrollToIndex = (index, smooth = true) => {
      const total = items.length;
      if (!isMobile() || total === 0) return;

      currentIndex = ((index % total) + total) % total;
      const targetItem = items[currentIndex];

      if (targetItem && typeof targetItem.scrollIntoView === 'function') {
        targetItem.scrollIntoView({
          behavior: smooth ? 'smooth' : 'auto',
          inline: 'start',
          block: 'nearest',
        });
      }

      updateCues();
    };

    const startAutoScroll = () => {
      if (!isMobile()) {
        if (autoTimer) {
          clearInterval(autoTimer);
          autoTimer = null;
        }
        return;
      }
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(() => {
        scrollToIndex(currentIndex + 1);
      }, 3000);
    };

    // Sync when user manually scrolls on mobile
    track.addEventListener('scroll', () => {
      if (!isMobile()) return;
      const width = track.clientWidth || 1;
      const newIdx = Math.round(track.scrollLeft / width);
      if (newIdx !== currentIndex) {
        currentIndex = Math.max(0, Math.min(items.length - 1, newIdx));
        updateCues();
      }
    });

    // Cue click → jump to that slide
    cues.forEach((cue, idx) => {
      cue.addEventListener('click', () => {
        scrollToIndex(idx);
        startAutoScroll();
      });
    });

    window.addEventListener('resize', () => {
      updateCues();
      startAutoScroll();
    });

    // Initial state
    updateCues();
    startAutoScroll();
  };

  waitForElement(HERO_SELECTOR).then(loadTest);
})();
