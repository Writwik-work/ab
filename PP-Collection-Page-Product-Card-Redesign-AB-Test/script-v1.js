(() => {
  "use strict";
  const testInfo = {
    className: "pp-cp-test",
    debug: 0,
    testName: "PP - Collection Page Product Card Redesign A/B Test",
    testVersion: "0.0.1",
    pagePath: window.location.pathname,
    pageURL: window.location.href,
    imgBaseURL: "",
  };

  const waitForElement = (selector) => {
    return new Promise((resolve) => {
      if (document.querySelector(selector)) {
        return resolve(document.querySelector(selector));
      } else {
        window.DOMContentLoaded = () => {
          return reject(
            document.querySelector(selector),
            "Target element not found."
          );
        };
      }
      const observer = new MutationObserver(() => {
        if (document.querySelector(selector)) {
          resolve(document.querySelector(selector));
          observer.disconnect();
        }
      });
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
      });
    });
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const debugLog = (...a) =>
    testInfo.debug && console.log(`[${testInfo.testName}]`, ...a);

  const debounceMicro = (fn) => {
    let busy = false;
    return (...args) => {
      if (busy) return;
      busy = true;
      Promise.resolve().then(() => {
        busy = false;
        fn(...args);
      });
    };
  };

  class CardAugmentor {
    constructor(node) {
      this.node = node;
    }

    apply() {
      if (!this.node || this.node.classList.contains("update-card")) return;
      this.node.classList.add("update-card");

      this.moveSummary();
      this.makeMilCase();
      this.decoratePrice();
      this.addRatingNumber();
      this.updateQuantityRow();
      this.addShippingLine();
      this.flagStates();
    }

    moveSummary() {
      const summary = $(".card__heading + .ss", this.node);
      const info = $(".card__content.b .card__information", this.node);
      if (summary && info && !info.contains(summary)) {
        info.insertAdjacentElement("afterbegin", summary);
      }
    }

    makeMilCase() {
      if ($(".mil-case-wrap", this.node)) return;
      const link = $(".card__heading a", this.node);
      if (!link) return;
      const txt = link.textContent || "";
      const mMil = txt.match(/([\d.]+)\s*Mil/i);
      const mCase = txt.match(/(\d+)\s*\/\s*Case/i);
      if (!mMil || !mCase) return;

      const wrap = document.createElement("div");
      wrap.className = "mil-case-wrap";
      wrap.innerHTML = `
        <div class="mil-case-inner">
          <p class="case-text">${mCase[1]} count</p>
          <p class="seperator"></p>
          <p class="mil-text">${mMil[1]} Mil</p>
        </div>`;
      const anchor = $(".card__inner", this.node) || this.node;
      anchor.insertAdjacentElement("afterend", wrap);
    }

    decoratePrice() {
      const box =
        $(".custom-price", this.node) || $(".price__container", this.node);
      if (!box) return;
      if (!$(".price-wrapper", box)) {
        const spans = $$(":scope > span", box);
        if (spans.length) {
          const holder = document.createElement("div");
          holder.className = "price-wrapper";
          box.insertBefore(holder, spans[0]);
          spans.forEach((sp) => holder.appendChild(sp));
        }
      }
      if (!$(".offer-wrap", box)) {
        box.insertAdjacentHTML(
          "beforeend",
          `<div class="offer-wrap"><div class="offer-inner">Limited Time Deal</div></div>`
        );
      }
    }

    addRatingNumber() {
      if ($(".rating", this.node)) return;
      const stars = $(".yotpo-stars", this.node);
      const sr = $(".sr-only", this.node);
      if (!stars || !sr) return;

      let tries = 0;
      const iv = setInterval(() => {
        tries++;
        const m = (sr.textContent || "").match(/[\d.]+/);
        if (m) {
          stars.insertAdjacentHTML(
            "beforebegin",
            `<p class="rating">${m[0]}</p>`
          );
          stars.insertAdjacentHTML(
            "afterend",
            `<p class="review-seperator"></p>`
          );
          clearInterval(iv);
        }
        if (tries > 30) clearInterval(iv);
      }, 300);
    }

    updateQuantityRow() {
      const label = $(".quantity-outer-cp .contert-cp-qu", this.node);
      const icon = $(".quantity-outer-cp .svg-quantity", this.node);
      if (!label || !icon) return;
      label.textContent = "Save more with bulk or subscription";
      icon.innerHTML = `<img src="https://i.ibb.co/k6X9Fq00/info.png" alt="info" class="pp-info-icon">`;
      label.insertAdjacentElement("afterend", icon);
    }

    addShippingLine() {
      if ($(".ship-wrap", this.node)) return;
      const qa = $(".quick-add", this.node);
      if (!qa) return;
      qa.insertAdjacentHTML(
        "afterbegin",
        `<div class="ship-wrap">
          <div class="ship-inner">
            <img src="https://i.ibb.co/bRNGbLPS/truck.png" alt="truck">
            <span>Same Day Shipping</span>
          </div>
        </div>`
      );
    }

    flagStates() {
      const qty = $(".quantity-outer-cp", this.node);
      if (qty && (qty.textContent.trim() || qty.children.length))
        qty.classList.add("not-empty");

      const sum = $(".ss", this.node);
      const ttl = $(".card__heading a", this.node);
      const t = ttl ? ttl.textContent : "";
      if (sum && sum.textContent.trim()) this.node.classList.add("price-only");
      if (/([\d.]+)\s*Mil/i.test(t) && /(\d+)\s*\/\s*Case/i.test(t)) {
        this.node.classList.add("price-only");
      }
    }
  }

  const processAllCards = () => {
    $$(".product-card-wrapper").forEach((n) => new CardAugmentor(n).apply());
  };
  const scheduleProcess = debounceMicro(processAllCards);

  const loadTest = () => {
    const body = document.body;
    if (body.classList.contains(testInfo.className)) return;
    body.classList.add(testInfo.className);

    waitForElement(".product-card-wrapper").then(() => {
      processAllCards();
      const mo = new MutationObserver(() => scheduleProcess());
      mo.observe(document.body, { childList: true, subtree: true });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadTest, { once: true });
  } else {
    loadTest();
  }
})();
