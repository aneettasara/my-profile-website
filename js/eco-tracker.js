/* ============================================================
   eco-tracker.js — Dynamic Carbon Tracker
   ============================================================

   BASELINE SOURCE
   ───────────────
   Globally, the average web page produces approximately 0.36 grams CO2 equivalent per pageview. 
   For a website with 10,000 monthly page views, that's 43 kg CO2e per year.
   https://www.websitecarbon.com/ 
   ============================================================ */

(function () {

    /* ── Config ─────────────────────────────────────────────── */
    const SITE_URL = 'pyaneetta.pythonanywhere.com';
    const API = `https://api.websitecarbon.com/site?url=${encodeURIComponent(SITE_URL)}`;

    /* Baseline: websitecarbon.com live page quote:
     * "Globally, the average web page produces approximately
     * 0.36 grams CO2 equivalent per pageview." */
    const MEDIAN_CO2_G = 0.36; // websitecarbon.com: "avg web page produces ~0.36g CO2e per pageview"
    const EST_VISITS_MO = 10000;

    /* Cache API result for 24 h so we don't hammer the API */
    const CACHE_KEY = 'eco_v2';
    const CACHE_TTL = 24 * 60 * 60 * 1000;

    /* ── DOM refs ──────────────────────────────────────────── */
    const $ = id => document.getElementById(id);
    const el = {
        perVisit: $('eco-per-visit'),
        total: $('co2-total'),
        saved: $('co2-saved'),
        energy: $('eco-energy'),
        rating: $('eco-rating'),
        badge: $('eco-green-badge'),
        bar: $('eco-bar'),
        barLabel: $('eco-bar-label'),
        status: $('eco-status'),
    };

    /* ── Format helpers ─────────────────────────────────────── */
    /* Always put a space between the number and its unit */
    function fmt(val, decimals, unit) {
        return val.toFixed(decimals) + '\u202F' + unit; // narrow no-break space
    }

    /* ── Count-up animation ─────────────────────────────────── */
    function countUp(element, target, decimals, unit, delayMs = 0) {
        if (!element) return;
        const duration = 2200;
        setTimeout(() => {
            let t0 = null;
            (function step(ts) {
                if (!t0) t0 = ts;
                const p = Math.min((ts - t0) / duration, 1);
                const e = 1 - Math.pow(1 - p, 3); // cubic ease-out
                element.textContent = fmt(e * target, decimals, unit);
                if (p < 1) requestAnimationFrame(step);
            })(performance.now());
        }, delayMs);
    }

    /* ── Live session ticker (ticks every second after load) ── */
    function startSessionTicker(co2PerVisit) {
        if (!el.total) return;
        /* Start at one full page-visit worth of CO₂ */
        let accumulated = co2PerVisit;
        /* Very small ongoing energy use while tab is open (~0.08%/sec of a visit) */
        const perSecond = co2PerVisit * 0.0008;

        /* Animate initial value */
        countUp(el.total, co2PerVisit, 4, 'g');

        /* Then tick every second */
        setInterval(() => {
            accumulated += perSecond;
            if (el.total) el.total.textContent = fmt(accumulated, 4, 'g');
        }, 1000);
    }

    /* ── Render data into widget ────────────────────────────── */
    function render(data) {
        const co2g = data.statistics.co2.grid.grams; // g per visit (this site)
        const cleanerThan = data.cleanerThan;               // 0.0–1.0
        const energyKwh = data.statistics.energy;          // kWh per visit
        const isGreen = data.green;

        /* Savings: (median − this site) × estimated monthly visits */
        const savedPerVisit = Math.max(MEDIAN_CO2_G - co2g, 0);
        const savedMonthly = savedPerVisit * EST_VISITS_MO; // grams/month

        /* Hide loading status */
        if (el.status) el.status.style.display = 'none';

        /* Per-visit */
        if (el.perVisit) el.perVisit.textContent = fmt(co2g, 4, 'g');

        /* Session total — live ticker */
        startSessionTicker(co2g);

        /* Monthly savings */
        countUp(el.saved, savedMonthly, 0, 'g saved/mo', 300);

        /* Energy — convert kWh → Wh for a human-readable number */
        countUp(el.energy, energyKwh * 1000, 4, 'Wh', 500);

        /* Cleaner-than rating */
        if (el.rating) {
            const pct = Math.round(cleanerThan * 100);
            countUp(el.rating, pct, 0, '%', 400);
        }

        /* Progress bar */
        if (el.bar) {
            setTimeout(() => { el.bar.style.width = Math.round(cleanerThan * 100) + '%'; }, 500);
        }
        if (el.barLabel) {
            el.barLabel.textContent =
                `Cleaner than ${Math.round(cleanerThan * 100)}% of all pages tested by websitecarbon.com`;
        }

        /* Green host badge */
        if (el.badge) {
            el.badge.textContent = isGreen
                ? '🟢 Green-certified hosting'
                : '⚪ Standard hosting — consider switching to a green host';
        }
    }

    /* ── Fallback if API is down ────────────────────────────── */
    function renderFallback() {
        /* Last known values from manual websitecarbon.com test */
        render({
            statistics: { co2: { grid: { grams: 0.033 } }, energy: 0.000050 },
            cleanerThan: 0.79,
            green: false,
        });
        if (el.status) {
            el.status.textContent = 'cached estimate';
            el.status.style.display = 'inline';
            el.status.style.color = 'var(--eco)';
            el.status.style.opacity = '0.6';
        }
    }

    /* ── localStorage cache ─────────────────────────────────── */
    function getCache() {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            if (!raw) return null;
            const { ts, data } = JSON.parse(raw);
            return Date.now() - ts < CACHE_TTL ? data : null;
        } catch { return null; }
    }

    function setCache(data) {
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data })); }
        catch { /* storage full */ }
    }

    /* ── Main ───────────────────────────────────────────────── */
    async function init() {
        if (el.status) {
            el.status.textContent = 'measuring…';
            el.status.style.display = 'inline';
        }

        /* Try cache first */
        const cached = getCache();
        if (cached) {
            if (el.status) el.status.textContent = 'live data (cached 24 h)';
            render(cached);
            return;
        }

        /* Fetch fresh */
        try {
            const res = await fetch(API, { headers: { Accept: 'application/json' } });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            if (!data?.statistics?.co2?.grid?.grams) throw new Error('Unexpected shape');
            setCache(data);
            if (el.status) el.status.textContent = '⚡ live';
            render(data);
        } catch (err) {
            console.warn('[EcoTracker]', err.message);
            renderFallback();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();


