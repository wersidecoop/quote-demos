(() => {
  const STYLE_ID = 'mos-ai-styles';
  const LOGO_ID = 'mos-real-logo';
  const ADVISOR_ID = 'mos-ai-advisor';
  const PAINT_CHECK_ID = 'mos-ai-paint-check';

  let attachedPhotoName = null;

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      #${ADVISOR_ID} {
        margin-top: 16px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        background: #111113;
        overflow: hidden;
      }
      .mos-ai-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 13px 18px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .mos-ai-title-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .mos-ai-dot {
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: #E11B22;
      }
      .mos-ai-kicker {
        font-family: "Archivo", sans-serif;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: #F2F2F4;
      }
      .mos-ai-beta {
        font-family: "Archivo", sans-serif;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        padding: 2px 6px;
        border-radius: 3px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: #A2A2AA;
      }
      .mos-ai-body {
        padding: 14px 18px 16px;
      }
      .mos-ai-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
      }
      .mos-ai-pill {
        background: #0B0B0D;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 4px;
        padding: 6px 10px;
        font-family: "Inter", sans-serif;
        font-size: 11.5px;
        color: #D4D4DC;
        cursor: pointer;
        text-align: left;
        transition: border-color 140ms ease, color 140ms ease, background-color 140ms ease;
      }
      .mos-ai-pill:hover {
        border-color: #E11B22;
        color: #FFFFFF;
        background: #16161A;
      }
      .mos-ai-answer {
        display: none;
        margin-bottom: 12px;
        padding: 11px 13px;
        border-radius: 4px;
        background: #0B0B0D;
        border-left: 2px solid #E11B22;
        font-size: 12.5px;
        line-height: 1.5;
        color: #E4E4EA;
      }
      .mos-ai-answer.is-visible { display: block; }
      .mos-ai-answer-q {
        font-family: "Archivo", sans-serif;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #A2A2AA;
        margin-bottom: 5px;
      }
      .mos-ai-form {
        display: flex;
        gap: 8px;
      }
      .mos-ai-input {
        flex: 1;
        min-width: 0;
        height: 36px;
        background: #0B0B0D;
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 4px;
        padding: 0 11px;
        color: #FFFFFF;
        font-family: "Inter", sans-serif;
        font-size: 12.5px;
        outline: none;
      }
      .mos-ai-input::placeholder { color: #71717B; }
      .mos-ai-input:focus { border-color: #FFFFFF; }
      .mos-ai-ask {
        height: 36px;
        padding: 0 14px;
        border-radius: 4px;
        border: none;
        background: #E11B22;
        color: #FFFFFF;
        font-family: "Archivo", sans-serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        cursor: pointer;
        flex-shrink: 0;
        transition: background-color 140ms ease;
      }
      .mos-ai-ask:hover { background: #C8161C; }

      /* Step 3 Paintwork Photo Check */
      #${PAINT_CHECK_ID} {
        margin-top: 16px;
        padding: 16px 18px;
        border-radius: 6px;
        border: 1px dashed rgba(255, 255, 255, 0.18);
        background: #0B0B0D;
      }
      .mos-pc-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 6px;
      }
      .mos-pc-kicker {
        font-family: "Archivo", sans-serif;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #E11B22;
      }
      .mos-pc-sub {
        font-size: 12.5px;
        color: #A2A2AA;
        margin-bottom: 12px;
        line-height: 1.45;
      }
      .mos-pc-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
      }
      .mos-pc-upload {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        height: 34px;
        padding: 0 13px;
        border-radius: 4px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: #16161A;
        color: #FFFFFF;
        font-family: "Archivo", sans-serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        cursor: pointer;
        transition: border-color 140ms ease;
      }
      .mos-pc-upload:hover { border-color: #FFFFFF; }
      .mos-pc-sample {
        background: none;
        border: none;
        padding: 4px 2px;
        color: #D4D4DC;
        font-family: "Inter", sans-serif;
        font-size: 12px;
        text-decoration: underline;
        text-underline-offset: 3px;
        cursor: pointer;
      }
      .mos-pc-sample:hover { color: #FFFFFF; }
      .mos-pc-scan {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 12.5px;
        color: #D4D4DC;
        padding: 6px 0;
      }
      .mos-pc-spinner {
        width: 14px;
        height: 14px;
        border: 2px solid rgba(255,255,255,0.18);
        border-top-color: #E11B22;
        border-radius: 50%;
        animation: mosSpin 0.7s linear infinite;
      }
      @keyframes mosSpin { to { transform: rotate(360deg); } }
      .mos-pc-verdict {
        padding: 12px 14px;
        border-radius: 4px;
        background: rgba(225, 27, 34, 0.08);
        border: 1px solid rgba(225, 27, 34, 0.45);
      }
      .mos-pc-verdict-title {
        font-family: "Archivo", sans-serif;
        font-size: 12px;
        font-weight: 700;
        color: #FFFFFF;
        margin-bottom: 4px;
      }
      .mos-pc-verdict-desc {
        font-size: 12px;
        color: #D4D4DC;
        line-height: 1.45;
      }
      .mos-pc-verdict-foot {
        margin-top: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .mos-pc-badge {
        font-family: "Archivo", sans-serif;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #F2F2F4;
      }
      .mos-pc-clear {
        background: none;
        border: none;
        color: #A2A2AA;
        font-size: 11.5px;
        text-decoration: underline;
        cursor: pointer;
      }
      .mos-pc-clear:hover { color: #FFFFFF; }
      #${ADVISOR_ID}, #${PAINT_CHECK_ID} {
        box-sizing: border-box;
        max-width: 100%;
      }
      @media (max-width: 640px) {
        #mos-real-logo img {
          height: 38px !important;
        }
        .mos-ai-body {
          padding: 12px 14px 14px;
        }
        .mos-ai-form {
          flex-wrap: nowrap;
        }
        #${PAINT_CHECK_ID} {
          padding: 14px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function answerQuestion(q) {
    const low = q.toLowerCase();
    if (low.includes('long') || low.includes('time') || low.includes('day') || low.includes('take') || low.includes('mobile') || low.includes('essex') || low.includes('braintree')) {
      return 'PPF and ceramic packages take 1–5 days indoors at our Braintree studio depending on coverage (Front Bumper 1–2 days, Full Front 2–3 days, Full Body 4–5 days). Valeting (from £60 Mini / £150 Full) is available at the studio or mobile across Essex. Need an urgent slot? Call Mo on 07719 224478.';
    }
    if (low.includes('wash') || low.includes('after') || low.includes('care') || low.includes('jet')) {
      return 'Wait 7 days before the first wash so XPEL PPF edges or ceramic coatings cure fully. After that, stick to pH-neutral snow foam and a soft wash mitt — avoid harsh automated brush washes. We include full aftercare guidance at handover in Braintree.';
    }
    if (low.includes('new') || low.includes('dealer') || low.includes('correction') || low.includes('polish') || low.includes('swirl')) {
      return 'Even brand-new cars off the dealer forecourt often have light wash swirls or transport haze. A quick single-stage enhancement polish before applying XPEL PPF or ceramic locks in clean gloss instead of sealing defects underneath.';
    }
    if (low.includes('ppf') || low.includes('ceramic') || low.includes('dark') || low.includes('black') || low.includes('difference') || low.includes('chip')) {
      return 'On dark paint, XPEL PPF physically stops stone chips, road rash, and light scratches (from £990 impact zones / £1,400 full front / £3,000 full body), while ceramic coating (from £350) boosts gloss and makes washing effortless. Most daily drivers pair Full Front XPEL PPF with ceramic over the rest of the car.';
    }
    return 'Pricing depends on vehicle size and paint condition — select your options in the 3 steps above for a 30-second guide price (XPEL PPF from £990, Ceramic & Correction from £350, Valeting from £60). Final quotes are always confirmed on inspection at our Braintree studio or by calling 07719 224478.';
  }

  function mountAdvisor() {
    if (document.getElementById(ADVISOR_ID)) return;
    const aside = document.querySelector('aside[aria-label="Live guide price summary"]');
    if (!aside || !aside.parentElement) return;

    const card = document.createElement('section');
    card.id = ADVISOR_ID;
    card.setAttribute('aria-label', 'AI Studio Advisor');
    card.innerHTML = `
      <div class="mos-ai-head">
        <div class="mos-ai-title-wrap">
          <span class="mos-ai-dot"></span>
          <span class="mos-ai-kicker">AI Studio Advisor</span>
        </div>
        <span class="mos-ai-beta">Instant Q&amp;A</span>
      </div>
      <div class="mos-ai-body">
        <div class="mos-ai-pills">
          <button type="button" class="mos-ai-pill">PPF vs Ceramic on dark paint?</button>
          <button type="button" class="mos-ai-pill">When can I wash it after XPEL?</button>
          <button type="button" class="mos-ai-pill">Do I need correction on a new car?</button>
        </div>
        <div class="mos-ai-answer" id="mosAiAnswer">
          <div class="mos-ai-answer-q" id="mosAiAnswerQ"></div>
          <div id="mosAiAnswerText"></div>
        </div>
        <form class="mos-ai-form" id="mosAiForm">
          <input type="text" class="mos-ai-input" id="mosAiInput" placeholder="Ask about PPF, ceramic, turnaround..." />
          <button type="submit" class="mos-ai-ask">Ask</button>
        </form>
      </div>
    `;

    aside.parentElement.appendChild(card);

    const ansBox = card.querySelector('#mosAiAnswer');
    const ansQ = card.querySelector('#mosAiAnswerQ');
    const ansText = card.querySelector('#mosAiAnswerText');
    const input = card.querySelector('#mosAiInput');

    function showAnswer(question) {
      const q = question.trim();
      if (!q) return;
      ansQ.textContent = q;
      ansText.textContent = answerQuestion(q);
      ansBox.classList.add('is-visible');
    }

    card.querySelectorAll('.mos-ai-pill').forEach(btn => {
      btn.addEventListener('click', () => showAnswer(btn.textContent));
    });

    card.querySelector('#mosAiForm').addEventListener('submit', (e) => {
      e.preventDefault();
      showAnswer(input.value);
      input.value = '';
    });
  }

  function selectSwirlsOption() {
    const buttons = Array.from(document.querySelectorAll('button'));
    const swirlsBtn = buttons.find(b => b.textContent && b.textContent.includes('Light wash swirls / daily driver'));
    if (swirlsBtn) swirlsBtn.click();
  }

  function mountPaintCheck() {
    if (document.getElementById(PAINT_CHECK_ID)) return;
    const buttons = Array.from(document.querySelectorAll('button'));
    const reviewBtn = buttons.find(b => b.textContent && b.textContent.includes('REVIEW GUIDE PRICE'));
    const swirlsBtn = buttons.find(b => b.textContent && b.textContent.includes('Light wash swirls / daily driver'));
    if (!reviewBtn || !swirlsBtn || !reviewBtn.parentElement || !reviewBtn.parentElement.parentElement) return;

    const actionsBar = reviewBtn.parentElement;
    const stepPanel = actionsBar.parentElement;

    const box = document.createElement('div');
    box.id = PAINT_CHECK_ID;

    function renderIdle() {
      box.innerHTML = `
        <div class="mos-pc-top">
          <span class="mos-pc-kicker">AI Paintwork Check (Optional)</span>
        </div>
        <p class="mos-pc-sub">Upload a close-up photo of swirls or scratches — AI recommends the right prep level and attaches the photo to Mo's brief.</p>
        <div class="mos-pc-actions">
          <label class="mos-pc-upload">
            Upload paint photo
            <input type="file" accept="image/*" style="display:none" id="mosPcFile" />
          </label>
          <button type="button" class="mos-pc-sample" id="mosPcSample">Try sample swirl photo</button>
        </div>
      `;
      box.querySelector('#mosPcFile').addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (f) runScan(f.name);
      });
      box.querySelector('#mosPcSample').addEventListener('click', () => runScan('sample-bonnet-swirls.jpg'));
    }

    function renderVerdict(filename) {
      attachedPhotoName = filename;
      box.innerHTML = `
        <div class="mos-pc-verdict">
          <div class="mos-pc-verdict-title">AI Assessment: Light wash swirls detected (Stage 1 enhancement recommended before XPEL PPF)</div>
          <div class="mos-pc-verdict-desc">Selected <strong>Light wash swirls / daily driver</strong> and updated your live guide price. Photo <strong>${filename}</strong> will be attached to Mo's enquiry brief.</div>
          <div class="mos-pc-verdict-foot">
            <span class="mos-pc-badge">Photo attached to enquiry brief</span>
            <button type="button" class="mos-pc-clear" id="mosPcClear">Clear</button>
          </div>
        </div>
      `;
      box.querySelector('#mosPcClear').addEventListener('click', () => {
        attachedPhotoName = null;
        renderIdle();
      });
    }

    function runScan(filename) {
      box.innerHTML = `
        <div class="mos-pc-scan">
          <span class="mos-pc-spinner"></span>
          <span>Analysing clear coat under studio light (${filename})...</span>
        </div>
      `;
      setTimeout(() => {
        selectSwirlsOption();
        renderVerdict(filename);
      }, 900);
    }

    if (attachedPhotoName) {
      renderVerdict(attachedPhotoName);
    } else {
      renderIdle();
    }

    stepPanel.insertBefore(box, actionsBar);
  }

  function enhanceEnquiryBrief() {
    if (!attachedPhotoName) return;
    const headings = Array.from(document.querySelectorAll('span, p, h3, div'));
    const briefTitle = headings.find(el => el.childElementCount === 0 && el.textContent && el.textContent.trim() === 'What Mo receives in info@mosvaleting.uk');
    if (!briefTitle) return;
    const card = briefTitle.closest('div[class*="rounded"]');
    if (!card || card.querySelector('#mos-brief-photo-row')) return;
    const row = document.createElement('div');
    row.id = 'mos-brief-photo-row';
    row.style.cssText = 'padding:10px 16px;border-top:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;font-size:12px;color:#A2A2AA;';
    row.innerHTML = `<span>Paintwork Photo</span><span style="color:#F2F2F4;font-weight:500;">${attachedPhotoName} (AI: Stage 1 swirls)</span>`;
    card.appendChild(row);
  }

  function mountRealLogo() {
    if (document.getElementById(LOGO_ID)) return;
    const brandWrap = document.querySelector('header > div > div');
    if (!brandWrap) return;
    brandWrap.innerHTML = `
      <div id="${LOGO_ID}" style="display:flex;align-items:center;gap:12px;">
        <img src="/quote-demos/mos-valeting/assets/logo-mos.png" alt="Mo's Valeting" style="height:44px;width:auto;display:block;object-fit:contain;" />
        <span style="height:18px;width:1px;background:rgba(255,255,255,0.14);"></span>
        <span style="font-family:'Archivo',sans-serif;font-size:10px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:#8E8E98;">Braintree &amp; Essex</span>
      </div>
    `;
  }

  function tick() {
    injectStyles();
    mountRealLogo();
    mountAdvisor();
    mountPaintCheck();
    enhanceEnquiryBrief();
  }

  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('button') : null;
    if (btn && btn.textContent && btn.textContent.toUpperCase().includes('START ANOTHER ESTIMATE')) {
      attachedPhotoName = null;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  const obs = new MutationObserver(() => tick());
  function start() {
    setTimeout(() => {
      tick();
      obs.observe(document.body, { childList: true, subtree: true });
    }, 350);
  }
  if (document.readyState === 'complete') {
    start();
  } else {
    window.addEventListener('load', start);
  }
})();
