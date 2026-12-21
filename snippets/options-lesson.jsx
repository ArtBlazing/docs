export const OptionsLesson = () => {
  // One self-contained practice session. No wallet, API, clock or saved state.
  // Strike slots are ordered low to high. Each leg is [calls, puts, offset].
  const views = [
    ["Bullish", "📈", "goes up"],
    ["Bearish", "📉", "goes down"],
    ["Volatile", "〽️", "makes a big move either way"],
    ["Neutral", "↔️", "stays near a price or in a range"],
    ["Yield", "🪙", "stays above a put strike. You lock cash and can lose it on a drop."],
  ];
  const book = [
    [0, "Long Call", [[1,0,1]], "You pay for upside. At expiry the rise above the strike must cover the cost."],
    [0, "Bull Call Spread", [[1,0,0],[-1,0,2]], "The higher call helps pay for the lower one and caps the payout."],
    [0, "Bull Put Spread", [[0,1,-2],[0,-1,0]], "Keep the credit above the higher strike. The lower put limits the loss."],
    [1, "Long Put", [[0,1,0]], "You pay for downside. At expiry the fall below the strike must cover the cost."],
    [1, "Bear Put Spread", [[0,-1,-2],[0,1,0]], "The lower put reduces the cost and caps your payout on a fall."],
    [1, "Bear Call Spread", [[-1,0,1],[1,0,3]], "Keep the credit below the first strike. The higher call limits the loss."],
    [2, "Long Straddle", [[1,1,0]], "The move above or below the shared strike must cover both premiums."],
    [2, "Long Strangle", [[0,1,-1],[1,0,1]], "A finish between the two strikes loses both premiums."],
    [2, "Reverse Iron Condor", [[0,-1,-2],[0,1,-1],[1,0,1],[-1,0,2]], "You pay for a large move. The outer strikes cap both payouts."],
    [2, "Short Butterfly", [[-1,0,-2],[2,0,0],[-1,0,2]], "The biggest loss is at the middle strike. Check both tails if you change a wing."],
    [3, "Long Butterfly", [[1,0,-2],[-2,0,0],[1,0,2]], "The payout peaks at the middle strike. Uneven wings can require extra cash."],
    [3, "Iron Condor", [[0,1,-2],[0,-1,-1],[-1,0,1],[1,0,2]], "You keep the credit between the inner strikes. The outer strikes limit the loss."],
    [3, "Iron Butterfly", [[0,1,-2],[-1,-1,0],[1,0,2]], "A finish at the middle strike keeps the full credit. Both wings limit losses."],
    [4, "Sell Puts", [[0,-1,-1]], "You receive a credit and lock cash. A fall to zero can cost the entire lock minus the credit."],
  ];
  const credits = [2,5,9,11,12,13];
  const dates = [[1,"19 Dec"],[7,"25 Dec"],[14,"1 Jan"],[21,"8 Jan"],[98,"26 Mar"],[189,"25 Jun"]];
  // Static lesson inputs, never live quotes. Catalog order matches Telegram's Top sort.
  // Ticker, tab, example price, 24h change %, strike anchor, grid, lot, price decimals.
  const markets = [
    ["BTC", "Crypto", 44073, -0.62, 44000, 2000, 0.0001, 0],
    ["ETH", "Crypto", 1425, -0.12, 1400, 100, 0.01, 0],
    ["SOL", "Crypto", 60.02, 0.28, 60, 5, 0.1, 2],
    ["HYPE", "Crypto", 66.56, -0.29, 65, 5, 0.1, 2],
    ["XRP", "Crypto", 0.7852, -0.51, 0.8, 0.05, 1, 4],
    ["ZEC", "Crypto", 663, -2.07, 650, 50, 0.01, 2],
    ["ADA", "Crypto", 0.1332, -0.06, 0.13, 0.01, 10, 4],
    ["PUMP", "Crypto", 0.002864, -1.22, 0.0028, 0.0002, 100, 6],
    ["LIT", "Crypto", 2.466, -4.9, 2.5, 0.2, 1, 4],
    ["DRV", "Crypto", 0.3374, -3.01, 0.34, 0.02, 10, 4],
    ["VVV", "Crypto", 30.43, 6.56, 30, 2, 0.1, 2],
    ["CC", "Crypto", 0.07699, -1.4, 0.075, 0.005, 10, 5],
    ["NVDA", "Stocks", 139.67, -0.68, 140, 10, 0.1, 2],
    ["TSLA", "Stocks", 391.43, -0.57, 390, 25, 0.01, 2],
    ["GOOGL", "Stocks", 285.89, -0.14, 285, 20, 0.01, 2],
    ["SNDK", "Stocks", 91.52, -0.78, 90, 5, 0.1, 2],
    ["ANT", "Stocks", 150.62, -2.36, 150, 10, 1, 2],
    ["XAUT", "Other", 3637.63, -0.07, 3600, 200, 0.001, 2],
    ["WTI", "Other", 81.05, -0.06, 80, 5, 0.1, 2],
    ["US100", "Other", 27827, -0.23, 28000, 2000, 0.0001, 0],
    ["US500", "Other", 7295, -0.14, 7300, 500, 0.001, 0],
  ];
  const reset = {
    page: "markets", tab: "All", sort: "Top", offset: 0, coin: "BTC", id: 0, date: 1, strikes: null, usd: true, amount: 100, max: false,
    free: 56.38, wallet: 6000, tick: 0, move: 0, percent: 50, sized: false, p: null, sale: null,
    menu: false, note: "", prompt: "", input: "", error: "", adding: false, triggers: {}, side: "tp",
  };
  const [s, set] = useState(reset);
  const [answer, setAnswer] = useState(null);
  const frame = useRef(null);
  const field = useRef(null);
  const focusTop = useRef(false);
  useEffect(() => {
    if (s.page !== "working" && s.page !== "opening") return;
    const timer = setTimeout(() => {
      focusTop.current = true;
      set(state => state.page === s.page ? { ...state, page: s.page === "working" ? "sold" : "opened" } : state);
    }, s.page === "working" ? 1400 : 850);
    return () => clearTimeout(timer);
  }, [s.page]);
  useEffect(() => {
    if (s.prompt && field.current) {
      focusTop.current = true;
      field.current.focus({ preventScroll: true });
      field.current.scrollIntoView({ block: "center", behavior: "instant" });
    } else if (focusTop.current && frame.current) {
      focusTop.current = false;
      const box = frame.current.getBoundingClientRect();
      if (box.top < 105 || box.top > window.innerHeight * 0.32) {
        frame.current.scrollIntoView({ block: "start", behavior: "instant" });
      }
      frame.current.focus({ preventScroll: true });
    }
  }, [s.page, s.prompt, s.adding, s.sale]);
  const change = patch => set({ ...s, note: "", error: "", ...patch });
  const go = (page, patch = {}) => {
    focusTop.current = true;
    setAnswer(null);
    change({ menu: false, prompt: "", input: "", ...patch, page });
  };
  const ask = (prompt, slot = 0) => change({ prompt, slot, input: "" });
  const round = (n, k = 2) => Math.sign(n) * Math.round(Math.abs(n) * 10 ** k + 1e-8) / 10 ** k;
  const number = (n, dp = 2) => n.toLocaleString("en-US", { maximumFractionDigits: dp });
  const dollars = n => "$" + number(Math.abs(n), 6);
  const cash = n => "$" + Math.abs(round(n)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sign = n => (round(n) > 0 ? "+" : round(n) < 0 ? "−" : "") + cash(n);
  const tone = n => round(n) > 0 ? "ot-up" : round(n) < 0 ? "ot-down" : "";
  const { page, coin, id, date, p, sale, free, wallet, percent, adding } = s;
  const eth = coin === "ETH";
  const [, , base, , anchor, grid, step, digits] = markets.find(row => row[0] === coin);
  const pricePoint = n => round(n, digits);
  const strikeAt = i => round(anchor + i * grid, 6);
  const practiceSpot = move => pricePoint(base + (eth ? 15 : coin === "BTC" ? 260 : grid * 0.15) + move * grid);
  const clock = eth || coin === "BTC" ? " · 08:00 UTC" : " · Sample expiry";
  const [days, when] = dates[date];
  const [view, name, legs, intro] = book[id];
  const credit = credits.includes(id);
  const unit = n => number(n, 8) + " " + coin;
  const def = legs.map(leg => strikeAt(leg[2]));
  const ks = s.strikes || def;
  const label = ([c, q]) => ((c || q) > 0 ? "Buy " : "Sell ") + (q && c ? "call + put" : q ? "put" : "call") + (Math.abs(c || q) === 2 ? " ×2" : "");
  const contract = coin + " · " + name;
  const summary = ks.map(dollars).join(" / ") + " · " + when;
  const price = base + [0, 0.12, -0.22, 0.37][s.tick] * grid;
  const replay = eth && id === 0 && date === 1 && ks[0] === 1500 && s.tick === 0;
  // Three moments in the walkthrough. The mark changed between taps.
  // Keep the displayed percentages and estimates from the bot, which uses
  // more precision than the rounded dollar amounts on the card.
  const snapshot = move => {
    if (!p || !p.demo) return null;
    if (move === 0.24) return { worth: 5.69, pct: 26, share: 100, estimate: 5.68 };
    if (move !== 0) return null;
    return s.sized ? { worth: 4.29, pct: -4.6, share: 100, estimate: 4.29 } :
      { worth: 4.28, pct: -4.9, share: 50, estimate: 2.13 };
  };
  const capture = snapshot(s.move);
  const refreshed = p && p.demo && s.move === 0.24;
  const current = practiceSpot(s.move);

  // A smooth synthetic time value gives comparable practice quotes across strikes.
  // Only the guide's specific quote and receipts use the values from the screenshots.
  const unbounded = legs.reduce((sum, leg) => sum + leg[0], 0) > 0;
  const value = (spot, time = 0) => {
    // Above the final strike a capped payoff is flat. Avoid subtracting
    // large, nearly equal leg values for very small strikes.
    const ref = !time && !unbounded ? Math.min(spot, ks[ks.length - 1]) : spot;
    return legs.reduce((total, [c, q], i) => {
      const diff = ref - ks[i];
      if (!time) return total + c * Math.max(diff, 0) + q * Math.max(-diff, 0);
      const spread = Math.sqrt(diff * diff + ref * ks[i] * time * 0.00588 / 7);
      return total + c * (spread + diff) / 2 + q * (spread - diff) / 2;
    }, 0);
  };
  const floor = Math.min(0, ...[0, ...ks].map(k => value(k)));
  const openRate = replay ? 29.9375 : value(price, days);
  const markRate = (move, spot) => {
    const recorded = snapshot(move);
    if (recorded) return recorded.worth / p.size;
    if (replay && move === 0) return 28.6;
    return value(spot, days * 0.88);
  };
  const liveRate = markRate(s.move, current);
  const rate = adding ? liveRate : openRate;
  const presets = credit ? [500,1000,2500,5000] : [50,100,250,500];
  const perUnit = -floor + (id === 13 ? 0 : rate);
  const budget = s.max ? Math.max(0, round(free - 0.01)) : s.amount;
  const size = s.usd || s.max ? round(Math.floor((budget + 1e-9) / (step * perUnit)) * step, 6) : budget;
  const paid = round(rate * size);
  const lock = round(-floor * size);
  const risk = round(lock + paid);
  const limit = id === 13 ? lock : risk;
  const min = Math.max(0.01, Math.ceil(perUnit * step * 100) / 100);
  const invalid = rate * (credit ? -1 : 1) <= 0 || perUnit <= 0;
  const tooSmall = size < step || !paid || risk < 0.01;
  const short = free < round(risk + 0.01);
  const example = replay && !s.max && s.usd && s.amount === 5;
  const wanted = p ? p.size : Math.max(step, size);
  const basis = p ? p.paid : size ? paid : round(rate * step);
  const worth = p ? round(liveRate * p.size) : 0;
  const pnl = p ? round(worth - p.paid + p.realized) : 0;
  const pct = n => (n > 0 ? "+" : n < 0 ? "−" : "") + number(Math.abs(n), 1) + "%";
  const pnlPct = capture ? capture.pct : p ? round(100 * pnl / p.total, 2) : 0;
  const result = spot => value(spot) * wanted - basis;
  const high = Math.max(...[0, ...ks].map(k => result(k)));
  const lows = p ? round(p.lock + p.paid) : risk;
  const edges = [0, ...ks, ks[ks.length - 1] + base * 2];
  const roots = [];
  edges.slice(1).forEach((b, i) => {
    const a = edges[i], fa = result(a), fb = result(b);
    if (fa * fb < 0) roots.push(a + (b - a) * fa / (fa - fb));
    if (fb === 0) roots.push(b);
  });
  const showPrice = n => "$" + number(Math.abs(n), Math.min(9, digits + 3));
  const breakText = roots.length ? roots.map(showPrice).join(" / ") : "—";
  const ends = spot => round(round(value(spot) * wanted) - basis);
  const triggerText = t => !t ? "Off" : t.kind === "pct" ? pct(t.n) : cash(t.n);


  // A preset selects a fraction. The fill has to fit every contract's lot size.
  const lots = n => round(Math.floor(n / step + 1e-8) * step, 6);
  const piece = p ? (percent === 100 ? p.size : lots(p.size * percent / 100)) : 0;
  // The close button truncates a share of the mark. The actual fill may differ.
  const estimate = capture && percent === capture.share ? capture.estimate :
    Math.trunc((worth + Math.sign(worth) * 1e-9) * percent) / 100;
  const feeLabel = credit ? "Received" : "Paid";
  const tip = message => change({ note: message });
  const switchStrategy = next => {
    const isCredit = credits.includes(next);
    go("trade", { id: next, strikes: null, usd: true, amount: isCredit ? 1000 : 100, max: false, adding: false, tick: 0 });
  };
  const practice = exit => {
    const starter = { ...reset, coin: "ETH", amount: 5, strikes: [1500] };
    go(exit ? "position" : "trade", { ...starter,
      ...(exit ? { free: 51.88, p: { size: 0.15, paid: 4.5, lock: 0, total: 4.5, realized: 0, demo: true } } : {}) });
  };
  const clear = () => go("markets", reset);
  const open = () => {
    const demo = !adding && example;
    const cost = demo ? 4.50 : paid;
    const qty = demo ? 0.15 : size;
    const fill = { size: qty, paid: cost, lock, ceiling: limit, preview: size,
      price: demo ? 1426 : adding ? current : pricePoint(price), rate: demo ? 29.97 : rate };
    const position = {
      ...p, demo, size: round((p ? p.size : 0) + qty, 6), paid: round((p ? p.paid : 0) + cost),
      lock: round((p ? p.lock : 0) + lock), total: round((p ? p.total : 0) + cost + lock),
      realized: p ? p.realized : 0,
    };
    go(adding ? "added" : "opening", { p: position, free: round(free - cost - lock), fill, sale: null,
      adding: false, percent: 50, max: false });
  };
  const closePart = (qty, total, spot, reason = "Manual close", move = s.move) => {
    if (!qty) return tip("That share is smaller than one practice lot. Choose a larger percentage or 100%.");
    const fraction = qty / p.size;
    const used = round(p.paid * fraction);
    const released = round(p.lock * fraction);
    const made = round(total - used);
    const realized = round(p.realized + made);
    const remaining = round(p.size - qty, 6);
    const next = remaining ? { ...p, demo: false, size: remaining, paid: round(p.paid - used),
      realized, lock: round(p.lock - released) } : null;
    go(reason === "Manual close" ? "working" : "sold", { p: next, move, free: round(free + released + total), adding: false, percent: 50,
      sale: { reason, qty, used, released, total, spot, made, realized, percent: reason === "Manual close" ? percent : 100, recorded: refreshed && qty === p.size && reason === "Manual close", estimate: reason === "Manual close" ? estimate : null } });
  };
  const sell = () => {
    if (refreshed && percent === 100) return closePart(piece, 4.68, 1461);
    closePart(piece, round(liveRate * piece), current);
  };
  const checkLevel = (side, trigger, mark, percentNow) => {
    if (!trigger) return false;
    const difference = trigger.kind === "pct" ? percentNow - trigger.n : mark - (credit ? -1 : 1) * trigger.n;
    return side === "tp" ? difference >= 0 : difference <= 0;
  };
  const moveTo = move => {
    const spot = practiceSpot(move);
    const mark = round(p.size * markRate(move, spot));
    const performance = snapshot(move)?.pct ?? round(100 * (mark - p.paid + p.realized) / p.total, 2);
    const hit = ["tp","sl"].find(key => checkLevel(key, p[key], mark, performance));
    if (hit) return closePart(p.size, mark, spot, hit === "tp" ? "Take profit" : "Stop loss", move);
    change({ move, note: "New practice quote at " + coin + " " + dollars(spot) + ". Your entry cost stays the same." });
  };
  const moves = p && p.demo ? [0,0.24,1,-1,2,-2] : [0,1,-1,2,-2];
  const refresh = () => {
    if (p) moveTo(moves[(moves.indexOf(s.move) + 1) % moves.length]);
    else change({ tick: (s.tick + 1) % 4, note: "Quote refreshed. Check the size and maximum loss again." });
  };
  const draft = s.triggers;
  const edits = p ? ["tp","sl"].filter(k => triggerText(p[k]) !== triggerText(draft[k])) : [];
  const save = () => {
    for (const key of edits) {
      const t = draft[key];
      if (!t) continue;
      const isProfit = key === "tp";
      if (checkLevel(key, t, worth, pnlPct)) return tip("That level has already been reached. Pick a level beyond the current " + (t.kind === "pct" ? "PnL." : credit ? "close cost." : "worth."));
      const target = t.kind === "pct" ? p.total * t.n / 100 - p.realized : (credit ? -t.n : t.n) - p.paid;
      if ((isProfit && !unbounded && target > high + 0.005) || (!isProfit && target < -lows - 0.005)) {
        return tip("This level is outside the position’s possible results. Check the risk and profit limits.");
      }
    }
    go("position", { p: { ...p, ...draft }, note: "Triggers saved. Use Refresh to try another practice quote." });
  };
  const fund = () => go("transfer", { from: page, sending: true, sum: 0, share: 0 });
  const balance = s.sending ? wallet : free;
  const minimum = !s.sending && !p && s.sum === free ? 1 : 10;
  const transfer = () => {
    const amount = s.sending ? s.sum : -s.sum;
    go("funded", { free: round(free + amount), wallet: round(wallet - amount) });
  };
  const amountChoice = amount => change({ amount, max: false });
  const customStrike = (k, i) => {
    const strikes = ks.map((v, j) => i === j ? k : v);
    return { strikes, note: label(legs[i]) + " at " + dollars(k) + ". Check the updated risk before opening." };
  };
  const allowed = (k, i) => (!i || k > ks[i - 1]) && (i === ks.length - 1 || k < ks[i + 1]);
  const ladder = Array.from({ length: 25 }, (_, i) => strikeAt((i - 12) / 2));
  const nearby = i => ladder.filter(k => allowed(k, i));
  const nearest = (values, n) => values.reduce((a,b) => Math.abs(n-b) < Math.abs(n-a) ? b : a);
  const pickDate = i => ({ date: i, note: dates[i][1] + clock + ". Check each strike and the new price." });
  const setTrigger = (t, key = s.side) => ({ side: key, triggers: { ...draft, [key]: t } });
  const prompts = {
    expiry: ["Send an expiry", "Try 7d or 25 Dec. We match the closest practice date.", "7d"],
    strike: ["Send a strike", "Enter a price. The nearest available practice strike will be selected.", String(ks[0])],
    usd: ["Send an amount in USD", "Enter your budget. Sending the number only updates the quote.", "5"],
    size: ["Send a size in " + coin, "Enter exposure in steps of " + unit(step) + ".", eth ? "0.15" : String(round(step * 10, 6))],
    share: ["How much do you want to close?", "Enter a whole percentage from 1 to 100.", "40"],
    proceeds: ["Send a dollar value to close", "We’ll convert it to a share. Check the percentage before selling.", "2"],
    sum: ["Send a transfer amount", "Use the available balance shown in the form.", "100"],
    fraction: ["Send a percentage", "Choose a share of the available funds, from 1 to 100.", "50"],
    trigger: ["Send a trigger", "Use +40% for take profit or -30% for stop loss. A dollar amount watches " + (credit ? "the cost to close." : "the position’s value."), s.side === "tp" ? "+40%" : "-30%"],
  };
  const send = () => {
    const raw = s.input.trim().replace(/−/g, "-").replace(/^\$/, "");
    const num = Number(raw.replace(/%$/, ""));
    const fail = error => change({ error });
    const done = patch => {
      focusTop.current = true;
      change({ prompt: "", input: "", ...patch });
    };
    if (s.prompt === "expiry") {
      const day = dates.findIndex(item => item[1].toLowerCase() === raw.toLowerCase());
      if (day < 0 && !/^[1-9]\d{0,2}d?$/i.test(raw)) return fail("Use a date like 25 Dec or a duration like 7d.");
      const ds = dates.map(d => d[0]);
      const idx = day >= 0 ? day : ds.indexOf(nearest(ds, parseInt(raw, 10)));
      return done(pickDate(idx));
    }
    if (s.prompt === "trigger") {
      if (!/^[+-]?\d{1,6}(\.\d{1,2})?%?$/.test(raw) || !num) return fail("Use a positive dollar amount or a percentage such as −30%.");
      if (/^[+-]|%$/.test(raw)) {
        const side = raw.startsWith("-") ? "sl" : raw.startsWith("+") ? "tp" : s.side;
        if ((side === "sl" && Math.abs(num) >= 100) || Math.abs(num) > 100000) return fail("A loss must be smaller than 100%. A profit must be at most 100,000%.");
        return done(setTrigger({ kind: "pct", n: Math.abs(num) * (side === "tp" ? 1 : -1) }, side));
      }
      return done(setTrigger({ kind: "usd", n: num }));
    }
    if (s.prompt === "share" || s.prompt === "fraction") {
      if (!/^\d{1,3}%?$/.test(raw) || !num || num > 100) return fail("Choose a whole number from 1 to 100.");
      return done(s.prompt === "share" ? { percent: num, sized: true } : { share: num, sum: round(balance * num / 100) });
    }
    if (!/^(?:\d{1,7}|\d{0,7}\.\d{1,6})$/.test(raw) || num <= 0) return fail("Enter a positive number using a decimal point if needed.");
    if (s.prompt === "strike") {
      const snapped = nearest(nearby(s.slot), num);
      const patch = customStrike(snapped, s.slot);
      if (snapped !== num) patch.note = "The closest practice strike to " + dollars(num) + " is " + dollars(snapped) + ".";
      return done(patch);
    }
    if (s.prompt === "size") {
      if (lots(num) !== num || num * perUnit > 100000) return fail("Use a multiple of " + unit(step) + " within the $100,000 practice limit.");
      return done({ amount: num, max: false });
    }
    if (round(num) !== num) return fail("Use no more than two decimal places for dollars.");
    if (s.prompt === "proceeds") {
      if (num > worth) return fail("The whole position is worth " + cash(worth) + ". Enter that amount or less.");
      return done({ sized: true, percent: Math.min(100, Math.max(1, Math.round(100 * num / worth))), note: "Check the rounded percentage on the sell button." });
    }
    if (s.prompt === "sum") {
      if (num > balance) return fail("Available amount " + cash(balance) + ". Enter less or change the transfer direction.");
      if (num < (!s.sending && !p && num === free ? 1 : 10)) return fail("Enter at least $10 for this transfer.");
      return done({ sum: num, share: 0 });
    }
    if (num > 100000) return fail("Use $100,000 or less in this exercise.");
    return done({ amount: num, max: false, note: "Your " + dollars(num) + " budget is set. Review the quote before tapping " + (adding ? "Add." : "Open.") });
  };


  // Telegram-style controls. Blue always means selected, never the only valid choice.
  const button = (text, fn, active, style = "", key = text) =>
    <button type="button" className={"ot-key " + style} key={key} aria-pressed={active} onClick={fn}>{text}</button>;
  const pair = (left, right) => <div className="ot-row">{left}{right}</div>;
  const line = (k, v, color = "") => <div className="ot-line"><span>{k}</span><b className={color}>{v}</b></div>;
  const dismiss = () => go("chat", { adding: false });
  const footer = back => pair(button("← Back", back), button("✕ Close", dismiss));
  const balanceLine = <div className="ot-funds">💵 Options balance <b>{cash(free)}</b> free · <button type="button" className="ot-link" onClick={fund}>Transfer</button></div>;
  const message = (title, children) => <div className="ot-bubble"><strong>{title}</strong>{children}</div>;
  const hint = text => <div className="ot-hint">{text}</div>;
  const normal = () => go("position", { adding: false, percent: 50, max: false });
  const list = () => go("list", { adding: false, max: false, percent: 50 });
  const newTrade = () => go("markets", { ...reset, coin, free, wallet });
  const notes = s.note && <div role="status" className="ot-note">{s.note}</div>;
  const custom = s.prompt && <div className="ot-reply">
    <strong>{prompts[s.prompt][0]}</strong>
    <div>{prompts[s.prompt][1]}</div>
    <div className="ot-write">
      <input ref={field} type="text" inputMode={["expiry","trigger"].includes(s.prompt) ? "text" : "decimal"}
        placeholder={"e.g. " + prompts[s.prompt][2]} autoComplete="off" maxLength={22}
        aria-label={prompts[s.prompt][0]} value={s.input} aria-invalid={!!s.error}
        onChange={event => change({ input: event.target.value })}
        onKeyDown={event => {
          if (event.key === "Enter") { event.preventDefault(); send(); }
          if (event.key === "Escape") change({ prompt: "" });
        }} />
      {button("Send ➤", send, undefined, "ot-send")}
    </div>
    {s.error && <div role="alert" className="ot-down">{s.error}</div>}
    {button("Cancel", () => change({ prompt: "" }))}
  </div>;

  const chart = (spot, settling = false) => {
    const low = Math.max(0, Math.min(price, ks[0], ...roots) - grid);
    const top = Math.max(price, ks[ks.length - 1], ...roots) + grid;
    const points = [low, ...ks, ...roots, top].filter(n => n >= low && n <= top).sort((a,b) => a-b);
    const hi = Math.max(0, ...points.map(result));
    const lo = Math.min(0, ...points.map(result));
    const x = n => 3 + 94 * (n - low) / (top - low);
    const y = n => 10 + 80 * (hi - n) / (hi - lo || 1);
    const accent = n => n > 0 ? "#37ddab" : "#ff6481";
    return <div className="ot-chart">
      <div className="ot-name"><b>{contract}</b><span>{when}{clock}</span></div>
      <div className="ot-stats">
        <div>Max loss<b className="ot-down">{cash(lows)}</b></div>
        <div>{p && !settling ? (worth < 0 ? "To close" : "Worth now") : "Breakeven"}<b>{p && !settling ? cash(worth) : breakText}</b></div>
        <div>Max profit<b className="ot-up">{unbounded ? "No cap" : cash(high)}</b></div>
      </div>
      <div className="ot-graph" role="img" aria-label={"Profit at expiry for " + contract + ". Breakeven " + breakText + ". At " + dollars(spot) + " the result is " + sign(ends(spot)) + "."}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[3,26.5,50,73.5,97].map(n => <line key={n} x1={n} x2={n} y1="0" y2="100" stroke="#262f39" vectorEffect="non-scaling-stroke" />)}
          <line x1="0" x2="100" y1={y(0)} y2={y(0)} stroke="#8193a6" vectorEffect="non-scaling-stroke" />
          {points.slice(1).map((b, i) => {
            const a = points[i];
            const stroke = accent(result((a+b)/2));
            return <g key={i}>
              <polygon points={[[x(a),y(0)],[x(a),y(result(a))],[x(b),y(result(b))],[x(b),y(0)]].map(v=>v.join(",")).join(" ")} fill={stroke} fillOpacity=".15" />
              <line x1={x(a)} y1={y(result(a))} x2={x(b)} y2={y(result(b))} stroke={stroke} vectorEffect="non-scaling-stroke" strokeWidth="3" strokeLinecap="round" />
            </g>;
          })}
          {spot >= low && spot <= top && <line x1={x(spot)} x2={x(spot)} y1="0" y2="100" stroke="#65b4ff" strokeDasharray="3 3" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />}
        </svg>
        {roots.map((n,i) => <span key={i} style={{ left: x(n)+"%", top: y(0)+"%" }} />)}
        {spot >= low && spot <= top && <span className="ot-point" style={{ left: x(spot)+"%", top: y(result(spot))+"%" }} />}
      </div>
      <div className="ot-axis"><span>{dollars(pricePoint(low))}</span><b>{settling ? "At expiry" : "Now"} {dollars(pricePoint(spot))}</b><span>{dollars(pricePoint(top))}</span></div>
    </div>;
  };

  const sizes = [...new Set(presets.map(usd => {
    const raw = usd / perUnit;
    const magnitude = 10 ** Math.floor(Math.log10(raw));
    return lots(([5,2.5,2,1].find(v => v * magnitude <= raw) || 1) * magnitude);
  }).filter(v => v >= step))];
  const choices = s.usd ? presets : sizes;
  const amountText = s.usd ? dollars : unit;
  const picked = !s.max && !choices.includes(s.amount);
  const amounts = <>
    {!adding && button("⇆  In " + (s.usd ? "USD" : coin), () => change({
      usd: !s.usd, amount: s.usd ? Math.max(step, size) : Math.max(min, limit), max: false,
      note: s.usd ? "Pick a size in " + coin + ". Check the new dollar limit." : "Choose the most you want to commit in USD."
    }))}
    <div className="ot-row">
      {choices.slice(0,3).map(n => button(amountText(n), () => amountChoice(n), !s.max && s.amount === n))}
    </div>
    <div className="ot-row">
      {choices.slice(3).map(n => button(amountText(n), () => amountChoice(n), !s.max && s.amount === n))}
      {button("Max", () => change({ max: true, note: "Max uses the free balance with a small reserve. Check the risk." }), s.max)}
      {button(picked ? amountText(s.amount) : s.usd ? "$x" : "x " + coin, () => ask(s.usd ? "usd" : "size"), picked)}
    </div>
  </>;
  const jumpToChart = () => {
    frame.current.scrollIntoView({ block: "start", behavior: "instant" });
    frame.current.focus({ preventScroll: true });
  };
  const action = invalid ? hint("These strikes change how the trade is funded. Reset the strikes to get a new practice quote.") :
    (short && !tooSmall) || (s.max && tooSmall) || free < min ? <>
      <button type="button" className="ot-key" disabled>Not enough balance</button>
      {hint("You have " + cash(free) + " free. " + (tooSmall ? "Add practice funds for this size." : "This order needs " + cash(round(risk + 0.01)) + " including a small reserve. Choose less or add practice funds."))}
      {button("⇄ Transfer to Options", fund, undefined, "ot-green")}
    </> : tooSmall ? <>
      {hint("That is too small for this quote. Try at least " + (s.usd ? cash(min) : unit(step)) + ".")}
      {button(s.usd ? "Select an amount" : "Select a size", () => ask(s.usd ? "usd" : "size"))}
    </> : <>
      {adding && hint("Add " + unit(size) + " to the same trade. Extra maximum loss " + cash(risk) + ".")}
      {button(adding ? "Add · " + cash(limit) : "Open " + name + " · " + unit(size) + " · " + cash(limit), open, undefined, "ot-green")}
    </>;
  const ticket = page === "trade" && <>
    {!invalid && !tooSmall && chart(price)}
    {message(views[view][0] + " · " + summary, <>
      <div>{intro}</div>
      {!invalid && !tooSmall && <div className="ot-quote">
        {credit ? <>Credit <b>{cash(paid)}</b> · Locked <b>{cash(lock)}</b> · Max loss <b>{cash(risk)}</b></> :
          <>Cost <b>{cash(paid)}</b>{lock > 0 && <> · Locked <b>{cash(lock)}</b></>} · Max loss <b>{cash(risk)}</b></>}
      </div>}
      {balanceLine}
    </>)}
    {pair(button(name + (s.menu ? " ▴" : " ▾"), () => change({ menu: !s.menu }), s.menu),
      button("⟳ Refresh", refresh))}
    {s.menu && book.map(([v,title], i) => v === view && button(title, () => switchStrategy(i), id === i))}
    <div className="ot-label">Expiry</div>
    {[0,3].map(offset => <div className="ot-row" key={offset}>
      {dates.slice(offset,offset+3).map(([d,title], i) => button(title + " (" + d + "d)", () => change(pickDate(i+offset)), date === i+offset))}
    </div>)}
    {button("Custom", () => ask("expiry"))}
    {legs.map((leg,i) => {
      const prices = nearby(i).filter(k => Math.abs((k - anchor) / grid - Math.round((k - anchor) / grid)) < 1e-7 || k === ks[i])
        .sort((a,b) => Math.abs(a - ks[i]) - Math.abs(b - ks[i])).slice(0,3).sort((a,b) => a-b);
      return <div className="ot-slot" key={i} role="group" aria-label={label(leg) + " strike " + (i+1)}>
        <div className="ot-label">{label(leg)}</div>
        <div className="ot-row">
          {prices.map(k => button(dollars(k), () => change(customStrike(k, i)), ks[i] === k))}
          {button("Custom", () => ask("strike", i))}
        </div>
      </div>;
    })}
    {s.strikes && button("Reset strikes", () => change({ strikes: null, note: "Default strikes restored." }))}
    {amounts}
    {picked && <div className="ot-caption">Tap {amountText(s.amount)} again to edit your {s.usd ? "budget" : "size"}.</div>}
    {!invalid && !tooSmall && <button className="ot-recap" type="button" onClick={jumpToChart} aria-label="Review updated payoff chart">
      <span>{name} · {when} · {unit(size)}</span>
      <span>Max loss <b className="ot-down">{cash(risk)}</b> · <b>↑ Chart</b></span>
    </button>}
    {notes}
    {action}
    {footer(() => go("home"))}
    {!invalid && !short && !tooSmall && button("Practice a no-fill order", () => go("miss"), undefined, "ot-extra")}
  </>;


  // Optional checks teach which number to use without gating the next action.
  const quiz = (question, choices, right) => <div className="ot-tools ot-quiz">
    <b>{question}</b>
    <div className="ot-row">
      {choices.map(([text],i) => button(text, () => setAnswer(i), answer === i, answer === i ? (i === right ? "ot-good" : "ot-retry") : ""))}
    </div>
    {answer !== null && <div role="status">{choices[answer][1]}</div>}
  </div>;
  const unitPrice = rate => Math.abs(rate) < 1 ? "$" + number(Math.abs(rate), 9) : cash(rate);
  const fill = s.fill;
  const entry = (page === "opened" || page === "added") && <>
    {message("✅ " + (page === "added" ? "Added to " : "Opened ") + coin + " " + name, <>
      <div>{summary}</div>
      {line(credit ? "Received" : "Spent", cash(fill.paid))}
      {line(page === "added" ? "Added" : "Position", unit(fill.size) + " at " + unitPrice(fill.rate) + " per contract")}
      {page === "added" && line("Position now", unit(p.size))}
      {line(coin + " price", dollars(fill.price))}
      {line("Breakeven at expiry", breakText)}
      {p.lock > 0 && line("Cash locked", cash(p.lock))}
      {line("Free after fill", cash(free))}
    </>)}
    {pair(button("🎴 View position", normal), button("✕ Close", dismiss))}
    {hint(p.demo ? "The button estimated 0.16 ETH for up to $4.79. The price changed. The fill covers 0.15 ETH and cost $4.50. Use those numbers to check your result." :
      page === "added" ? "This receipt is for the extra size. Review your combined position and any saved triggers." :
      "Check the actual fill here. In the bot, a live quote can change before your order fills.")}
    {button("/positions → Options", list)}
    {p.demo && quiz("Which size should you track in Positions?", [
      ["0.16 ETH", "The preview estimated 0.16 ETH. Check the Position line on the receipt."],
      ["0.15 ETH", "Correct. The receipt confirms 0.15 ETH. Use that size for any later sale or settlement."],
      ["1 ETH", "The per-contract price refers to one ETH. The actual size can be a fraction of that."],
    ], 1)}
  </>;
  const pnlLine = p && line("PnL", pct(pnlPct) + " (" + sign(pnl) + ")", tone(pnl));
  const valueLine = p && line(feeLabel + " " + cash(p.paid), (worth < 0 ? "To close now you pay " : "Worth ") + cash(worth));
  const levels = t => <div className="ot-line">
    <span>Take profit <b>{triggerText(t.tp)}</b></span><span>Stop loss <b>{triggerText(t.sl)}</b></span>
  </div>;
  const closeControls = p && <>
    <div className="ot-row">
      {[25,50,75,100].map(n => button(n + "%", () => change({ percent: n, sized: true }), n === percent))}
    </div>
    <div className="ot-row">
      {button("x%", () => ask("share"))}
      {worth > 0 && button("$x", () => ask("proceeds"))}
    </div>
    {!piece ? hint("That part is below one practice lot of " + unit(step) + ". Choose a larger percentage.") :
      button("Close " + percent + "%" + (estimate > 0 ? " · ~" + cash(estimate) : ""), sell, undefined, "ot-red")}
  </>;
  const position = page === "position" && <>
    {chart(current)}
    {message(summary, <>
      {pnlLine}
      <button type="button" className="ot-link" onClick={() => go("pnl", { hide: false, fromReceipt: false })}>📈 Generate PnL</button>
      {valueLine}
      {line("Size still open", unit(p.size))}
      {p.realized !== 0 && line("Already realized", sign(p.realized), tone(p.realized))}
      {p.lock > 0 && line("Locked", cash(p.lock))}
      {p.tp || p.sl ? levels(p) : <div>There are no TP/SL orders on this position.</div>}
      {balanceLine}
    </>)}
    {pair(button(adding ? "↔ Adding" : "↔ Closing", () => change({ adding: !adding, amount: presets[1], max: false, usd: true }), undefined, adding ? "ot-green" : "ot-red"),
      button("⟳ Refresh", refresh))}
    {adding ? <>{amounts}{action}</> : closeControls}
    {button("🎯 TP/SL", () => go("triggers", { triggers: { tp: p.tp, sl: p.sl }, side: "tp" }))}
    {footer(list)}
    {notes}
    {!adding && <>
      {piece > 0 && hint("Close " + unit(piece) + " · Keep " + unit(round(p.size-piece,6)) +
        (piece !== round(p.size * percent / 100,6) ? ". This share rounds down to the practice lot size." : ".") +
        (worth < 0 ? " Estimated cost to close " + cash(estimate) + "." : "") +
        (percent === 100 ? " A full exit leaves no payout at expiry." : " Choose 100% to sell all."))}
      <div className="ot-tools">
        <b>Try a different market</b>
        <div className="ot-row">
          {[-2,-1,0,1,2].map(n => button(n === 0 ? "Start" : (n > 0 ? "+" : "−") + dollars(n * grid), () => moveTo(n), s.move === n))}
        </div>
        {button("What if I hold to expiry?", () => go("expiry", { settle: p.demo ? 1520 : current }))}
        {button("Practice a no-fill close", () => go("miss"), undefined, "ot-extra")}
      </div>
    </>}
  </>;
  const tp = s.side === "tp";
  const stage = draft[s.side];
  const triggers = page === "triggers" && <>
    {message("🎯 " + contract + " TP/SL", <>
      <div>{summary}</div>
      {pnlLine}
      {valueLine}
      {levels(draft)}
      <div>% = your PnL · $ = {credit ? "what you pay to close" : "what the position is worth"}</div>
    </>)}
    {pair(button("Take profit", () => change({ side: "tp" }), tp), button("Stop loss", () => change({ side: "sl" }), !tp))}
    <div className="ot-row">
      {(tp ? [25,50,100] : [-25,-50]).map(n => button(pct(n), () => change(setTrigger({ kind: "pct", n })), !!stage && stage.kind === "pct" && stage.n === n))}
    </div>
    {pair(button("Off", () => change(setTrigger(null)), !stage), button("custom", () => ask("trigger")))}
    {edits.length ? button(edits.map(k => (!draft[k] ? "Remove " : p[k] ? "Update " : "Set ") + k.toUpperCase()).join(" · "), save, undefined, edits.every(k => !draft[k]) ? "ot-red" : "ot-green") :
      <div className="ot-caption">Pick a level to enable Set trigger.</div>}
    {footer(() => go("position"))}
    {notes}
    {hint("Save a level, then change the practice price. A hit closes the entire remainder here. In Telegram a trigger starts a close attempt and the fill can fail.")}
  </>;
  const donePnl = page === "pnl" && s.fromReceipt;
  const cardGain = donePnl ? sale.made : pnl;
  const cardPercent = donePnl ? (sale.recorded ? "+4.1%" : sale.used > 0 ? pct(100*sale.made/sale.used) : "") : pct(pnlPct);
  const pnlCard = page === "pnl" && <>
    <div className="ot-chart ot-pnl">
      <strong>{contract}</strong>
      <div>{summary}</div>
      <b className={tone(cardGain)}>{cardPercent || sign(cardGain)}</b>
      {!s.hide && cardPercent && <strong>{sign(cardGain)}</strong>}
      <div>Practice · {donePnl ? "Realized result" : "Open position"}</div>
    </div>
    {cardPercent && pair(button("Full", () => change({ hide: false }), !s.hide), button("Percentage only", () => change({ hide: true }), s.hide))}
    {footer(() => go(donePnl ? "sold" : "position"))}
    {hint("This is a local preview. In Telegram, check which amounts are visible before sharing a PnL card.")}
  </>;
  const expiry = page === "expiry" && <>
    {chart(s.settle, true)}
    {message("Hold " + unit(p.size) + " until " + when, <>
      <div>This exercise assumes you keep the remaining size through expiry without TP/SL.</div>
      {line(coin + " settlement price", showPrice(s.settle))}
      <input type="range" min="0" max={Math.max(base * 2, ks[ks.length - 1] + grid * 3)} step={10 ** -digits}
        aria-label={"Practice " + coin + " settlement price"} aria-valuetext={showPrice(s.settle)} value={s.settle}
        onChange={event => change({ settle: Number(event.target.value) })} />
      {line(p.paid < 0 ? "Credit kept at entry" : "Cost of this part", cash(p.paid))}
      {line(value(s.settle) < 0 ? "Owed at expiry" : "Payout at expiry", cash(value(s.settle) * p.size))}
      {p.realized !== 0 && line("Earlier closes", sign(p.realized))}
      {line("Total result", sign(ends(s.settle) + p.realized), tone(ends(s.settle) + p.realized))}
    </>)}
    <div className="ot-row">
      {(p.demo ? [1500,1520,1530,1600] : [...new Set([ks[0], ...roots, pricePoint(ks[ks.length - 1] + grid)])]).map(n =>
        button(showPrice(n), () => change({ settle: n }), s.settle === n, "", n))}
    </div>
    {button("Settle at " + showPrice(s.settle), () => closePart(p.size, round(value(s.settle) * p.size), s.settle, "Expiry"), undefined, "ot-send")}
    {button("← Return to position", normal)}
    {hint("Settlement is automatic. Check your contract’s expiry time in Telegram. This practice button skips ahead to settlement.")}
  </>;
  const sold = page === "sold" && <>
    {message("✅ " + (sale.reason === "Expiry" ? "Settled " : "Closed " + sale.percent + "% of ") + coin + " " + name, <>
      <div>{summary}</div>
      {sale.reason !== "Manual close" && line("Reason", sale.reason)}
      {line(sale.reason === "Expiry" ? "Settled" : "Closed", unit(sale.qty) + (sale.reason === "Expiry" ? "" : " at " + unitPrice(sale.total/sale.qty) + " per contract"))}
      {line(sale.total < 0 ? (sale.reason === "Expiry" ? "Owed" : "Paid to close") : "Received", cash(sale.total))}
      {line("PnL", (sale.used > 0 ? (sale.recorded ? "+4.1%" : pct(100*sale.made/sale.used)) + " · " : "") + sign(sale.made), tone(sale.made))}
      {line(coin + " price", dollars(sale.spot))}
      {p && line("Still open", unit(p.size))}
      <button type="button" className="ot-link" onClick={() => go("pnl", { hide: false, fromReceipt: true })}>📈 Generate PnL</button>
    </>)}
    {p ? pair(button("View position", normal), button("✕ Close", dismiss)) : button("✕ Close", dismiss)}
    {sale.recorded && quiz("How much profit did you keep?", [
      ["$4.68", "That is the full amount received. Subtract the opening cost to find the profit."],
      ["$1.18", "That uses the $5.68 estimate. Look at Received on the final receipt."],
      ["$0.18", "Correct. You received $4.68 and spent $4.50. The difference is your realized profit."],
    ], 2)}
    <div className="ot-tools">
      <b>Check the result</b>
      {sale.estimate !== null && line("Button estimate", cash(sale.estimate))}
      {sale.recorded && <div>The guide’s sale filled at $31.20 per contract. That returned $4.68 for 0.15 ETH, even though the button estimated $5.68.</div>}
      {line(sale.used < 0 ? "Entry credit for this part" : "Cost of this part", cash(sale.used))}
      {sale.released > 0 && line("Cash unlocked", cash(sale.released))}
      {line("Realized across all exits", sign(sale.realized), tone(sale.realized))}
      {line("Options balance", cash(free))}
      <div>{p ? "The receipt covers only the part just closed. The rest can still gain or lose value." :
        "Nothing remains open. Any proceeds stay in Options. You can check the list or start a new practice trade."}</div>
      {!p && pair(button("Positions", list), button("Trade Options", newTrade))}
    </div>
  </>;


  const direction = s.sending ? "Options" : "on-chain";
  const transferPanel = page === "transfer" && <>
    {message("⇄ Transfer to " + direction, <>
      {line("Main · On-chain", cash(wallet))}
      {line("Options", cash(free) + " free")}
      <div>Smallest {s.sending ? "deposit" : "withdrawal"} {cash(minimum)}</div>
    </>)}
    {button("↔ To " + direction, () => change({ sending: !s.sending, sum: 0, share: 0 }), undefined, "ot-green")}
    <div className="ot-row">
      {[25,50,100].map(n => button(n + "%", () => change({ sum: round(balance * n/100), share: n }), s.share === n))}
    </div>
    {pair(button(s.share && ![25,50,100].includes(s.share) ? s.share + "%" : "X%", () => ask("fraction")),
      button(s.sum && !s.share ? cash(s.sum) : "$X", () => ask("sum")))}
    {s.sum > balance ? hint("Only " + cash(balance) + " is available. Use a smaller amount.") :
      s.sum && s.sum < minimum ? hint(cash(s.sum) + " is below the " + cash(minimum) + " minimum. Choose more.") :
      s.sum < minimum ? button("Select an amount", () => ask("sum")) :
      button("Transfer " + cash(s.sum) + " to " + direction, transfer, undefined, "ot-green")}
    {footer(() => go(s.from))}
    {hint("Practice funds move instantly here. In Telegram, check the wallet and eligibility terms, then wait for the credit.")}
  </>;
  const funded = page === "funded" && <>
    {message("✅ Transfer to " + direction, <>
      <div>{cash(s.sum)} is in your {s.sending ? "Options balance" : "on-chain wallet"}.</div>
      {line("Options · free", cash(free))}
      {line("On-chain", cash(wallet))}
    </>)}
    {pair(button(p ? "View position" : "Trade Options", () => go(s.from)), button("✕ Close", dismiss))}
    {hint("The transfer is complete. It did not open or close a trade.")}
  </>;
  const positions = (page === "list" || (page === "sold" && !p)) && <>
    {message("💼 Options positions on Main", p ? <>
      <div><button type="button" className="ot-link" onClick={normal}>{coin}</button> · {name} {summary}</div>
      {pnlLine}
      {valueLine}
      {balanceLine}
    </> : <div>No open options positions. Open one with <button type="button" className="ot-link" onClick={newTrade}>/options</button>.</div>)}
    {page === "list" && <>
      {p ? button("⟳ Refresh", refresh) : button("🎴 Trade Options", newTrade)}
      {button("✕ Close", dismiss)}
      {notes}
    </>}
  </>;
  const filtered = markets.filter(row => s.tab === "All" || row[1] === s.tab);
  if (s.sort === "24h change") filtered.sort((a,b) => Math.abs(b[3]) - Math.abs(a[3]));
  if (s.sort === "Price") filtered.sort((a,b) => b[2] - a[2]);
  const pages = Math.ceil(filtered.length / 10);
  const directory = page === "markets" && <>
    <div className="ot-command">/options <span>✓✓</span></div>
    {message("🎴 Options · " + filtered.length + " markets", <>
      <div>Sample prices and 24h changes</div>
      {balanceLine}
    </>)}
    <div className="ot-row" role="group" aria-label="Market category">
      {["All","Crypto","Stocks","Other"].map(tab => button(tab, () => change({ tab, offset: 0 }), s.tab === tab))}
    </div>
    <div className="ot-row" role="group" aria-label="Sort markets">
      {["Top","24h change","Price"].map(sort => button(sort, () => change({ sort, offset: 0 }), s.sort === sort))}
    </div>
    <div className="ot-markets">
      {filtered.slice(s.offset * 10, s.offset * 10 + 10).map(([ticker,,spot,move]) =>
        <button key={ticker} type="button" className="ot-key ot-market" aria-label={"$" + ticker}
          onClick={() => go("home", { coin: ticker, strikes: null, date: 1, tick: 0 })}>
          <span><b>${ticker}</b><span className={tone(move)}>{move > 0 ? "+" : "−"}{number(Math.abs(move))}%</span></span>
          <span>{dollars(spot)}</span>
        </button>)}
    </div>
    {pages > 1 && <div className="ot-row ot-pager">
      <button type="button" className="ot-key" disabled={!s.offset} aria-label="Previous markets" onClick={() => change({ offset: s.offset - 1 })}>←</button>
      <span aria-live="polite">{s.offset + 1} / {pages}</span>
      <button type="button" className="ot-key" disabled={s.offset + 1 >= pages} aria-label="Next markets" onClick={() => change({ offset: s.offset + 1 })}>→</button>
    </div>}
    {pair(button("/positions", list), button("✕ Close", dismiss))}
  </>;
  const home = page === "home" && <>
    {message("🎴 Options · " + coin + " " + dollars(base), <>
      <div>Pick what you expect {coin} to do.</div>
      <div className="ot-views">
        {views.map(([v,icon,reason]) => <div key={v}>{icon} <b>{v}</b> · {coin} {reason}</div>)}
      </div>
      {balanceLine}
    </>)}
    {views.map(([v,icon], i) => button(icon + " " + v, () => switchStrategy(book.findIndex(row => row[0] === i))))}
    {footer(() => go("markets"))}
  </>;
  const chat = page === "chat" && <>
    {message("Panel closed", p ? "Your " + contract + " is still open. To sell, go back to the position and use the red Close button with a percentage." :
      "Closing a message does not submit a trade. Choose a command to reopen a panel.")}
    {button("/positions → Options", list)}
    {!p && button("/options", newTrade)}
  </>;
  const missed = page === "miss" && <>
    {message("⚠️ No fill · " + contract, <>
      <div>{summary}</div>
      <div>{p ? "The sale did not execute. Your position is still open." : "This order did not execute. You have no position."}</div>
      {p && line("Still open", unit(p.size))}
      {line("Free balance", cash(free))}
    </>)}
    {p ? pair(button("View position", normal), button("Positions", list)) :
      pair(button("Review order", () => go("trade")), button("Positions", list))}
    {hint("No fill is a final message. A pending order is different. If the result is unclear, check your positions and balance before submitting anything else.")}
  </>;
  const guides = {
    markets: ["Choose a market", "Filter by category, then tap a ticker. Try Stocks → $NVDA or follow the ETH example below."],
    home: ["Choose a view for " + coin, "Pick a direction to see its strategies. Use Back to choose a different market."],
    miss: ["Handle a missed trade", "An acceptable price was unavailable. Check what stayed in your account."],
    trade: [example ? "Review the $5 call" : "Build your order", example ?
      "Check the $1,500 strike, 25 Dec expiry and $4.79 maximum loss. Scroll to the green Open button for a practice fill." :
      replay && s.usd ? "To follow the guide, keep 25 Dec and $1,500. Scroll to $x and send 5. You can also change any setting." :
      "Tap the strategy name to switch. Change a strike or date and watch the chart. The amount row switches between USD and " + coin + "."],
    opened: ["Check your fill", "Compare Spent or Received with the preview. Open View position to manage the trade."],
    added: ["Check the new size", "Review the combined position before changing your exit plan."],
    position: adding ? ["Increase your position", "Adding keeps the same strikes and expiry. Tap Adding to switch back to Closing."] :
      ["Manage the position", p && p.demo && s.move === 0 ? "Try 100%, then Refresh. Compare the red button with the final receipt. Plain Close only hides this panel." :
        "Change the percentage, set TP/SL or try a market move. Only the red Close button with a percentage submits a manual exit."],
    triggers: ["Set a practice exit", "Choose a level for the option position. The asset price itself does not trigger a sale."],
    sold: [p ? "Part of the position is still open" : "Check the final result", "Read the amount on the receipt and check what remains open."],
    opening: ["Wait for Opened", "Cove is processing the order. The receipt will show the actual fill."],
    working: ["Wait for the receipt", "The order is being processed. Avoid submitting it again."],
    transfer: ["Move sample USDC", "The direction button shows where the money will go. Tap it to reverse direction."],
    funded: ["Check the credit", "Return to the trade to check the available balance."],
    list: ["Read your positions", p ? "Tap the asset name to open the position." : "This practice account has no open positions."],
    expiry: ["Test a settlement price", "Move the slider to compare the payout with what you paid or received."],
    chat: ["Reopen a panel", "Commands bring back the menu or your current positions."],
    pnl: ["Preview a PnL card", "Choose which figures to include. Nothing is sent from here."],
  };
  const [title, help] = guides[page];
  // Read the current lesson state so a changed strike, budget or partial close
  // never leaves a fixed example beside the learner's own numbers.
  const explain = () => {
    if (page === "markets") return <>The price on each button is for the asset itself. The percentage shows its 24-hour move. Choose a ticker to price an option. For one instruction at a time, <a href="/features/options-trading">open the guided call</a>.</>;
    if (page === "home") return <>You chose {coin}. Bullish means you expect a rise. Bearish means you expect a fall. Choose one to see the cost. The balance changes only after a fill or a transfer.</>;
    if (page === "trade" || (page === "position" && adding)) {
      if (invalid || tooSmall || !Number.isFinite(size)) return <>There is no usable order at these settings. Reset the strikes or try a larger budget. Your balance has not changed.</>;
      return <>
        <div>{s.usd || s.max ? "Budget " + cash(budget) : "Requested size " + unit(budget)} · {name}</div>
        <div>{adding ? "Extra size" : "Estimated size"} <b>{unit(size)}</b>. {id < 2 || id === 3 ? "The price beside Buy is a strike for the payout calculation." : "Each leg uses this size times the number of contracts in its row."}</div>
        <div>{credit ? "You receive " + cash(paid) + " and lock " + cash(lock) + " to cover the obligation." : "The estimated cost is " + cash(paid) + "." + (lock ? " You also lock " + cash(lock) + "." : "")} {adding ? "Additional" : "Maximum"} loss <b>{cash(risk)}</b>.</div>
        {roots.length > 0 && <div>At expiry the result is zero near {breakText}. Selling earlier uses a new quote.</div>}
        {short && <div>Only {cash(free)} is free. Try a smaller amount or transfer sample funds.</div>}
      </>;
    }
    if (page === "opened" || page === "added") return <>This fill {fill.paid < 0 ? "credited" : "cost"} <b>{cash(fill.paid)}</b> for <b>{unit(fill.size)}</b>. The per-contract price is for one unit. The receipt already accounts for the whole amount filled.</>;
    if (page === "position") return <>
      <div>You still hold <b>{unit(p.size)}</b>. {p.paid < 0 ? "The credit for that part was " + cash(p.paid) + ". Buying it back would cost about " + cash(worth) + "." : "That part cost " + cash(p.paid) + " and is now worth about " + cash(worth) + "."}</div>
      <div>Profit or loss (PnL) includes {sign(p.realized)} from earlier exits. Your estimated total is <b>{sign(pnl)}</b>.</div>
      <div>{piece ? "At " + percent + "% you would close " + unit(piece) + ". Only a fill changes the position." : "This percentage is smaller than one allowed size step. Choose a larger share."}</div>
    </>;
    if (page === "sold") return <>The result on this part was <b>{sign(sale.made)}</b>. Across all exits you have realized <b>{sign(sale.realized)}</b>. {p ? unit(p.size) + " is still open." : "Nothing remains to settle. Available cash stays in Options."}</>;
    if (page === "triggers") return <>Percentage levels follow your profit or loss. A dollar level tracks {credit ? "how much buying back the position costs" : "what the position is worth"}. A move in {coin} alone cannot trigger the exit.</>;
    if (page === "expiry") return <>The slider changes the final {coin} price. Your size stays at {unit(p.size)}. At {showPrice(s.settle)}, the total result including earlier exits would be {sign(ends(s.settle) + p.realized)}.</>;
    if (page === "transfer") return <>You have {cash(wallet)} in the practice wallet and {cash(free)} free in Options. Check the direction. Moving sample USDC never opens a trade.</>;
    return null;
  };
  const explanation = !s.prompt && explain();
  return <div ref={frame} tabIndex={-1} className="not-prose ot" role="group" aria-label="Cove Options practice bot">
    <div className="ot-bar">
      <img alt="" src="/assets/brand-kit/CoveLogoBlue.svg" width="32" height="32" />
      <div><b>Cove Trading</b><span>Practice only · Sample USDC</span></div>
      <button className="ot-link" type="button" onClick={clear}>↻ Restart</button>
    </div>
    <div className="ot-guide" aria-live="polite">
      <b>{title}</b><div>{help}</div>
      {explanation && <details className="ot-explain" key={page + String(adding)}>
        <summary>Explain this screen</summary>
        <div>{explanation}</div>
      </details>}
      {page === "markets" && <div className="ot-row ot-jumps">
        {button("Try the $5 call", () => practice(false))}
        {button("Practice closing", () => practice(true))}
      </div>}
    </div>
    <div className="ot-chat" data-screen={page}>
      {s.prompt ? custom : <>
        {directory}{home}{ticket}{entry}{position}{triggers}{expiry}{sold}{positions}{missed}
        {transferPanel}{funded}{chat}{pnlCard}
        {page === "opening" && message("⏳ Executing transaction…", <div>{contract} · {summary}</div>)}
        {page === "working" && message("⏳ Executing transaction…", <>
          <div>{contract}</div><div>Closing {s.sale.percent}%</div>
        </>)}
      </>}
    </div>
  </div>;
};
