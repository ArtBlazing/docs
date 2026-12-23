export const PrivateDisperseDemo = () => {
  // All values are local. Amounts and illustrative fees are in USDC cents.
  const balance = 400000;
  const minimum = 1250;
  const venues = ["ByBit", "Gate", "Binance", "KuCoin", "Husher"];
  const fees = [142, 151, 138, 145, 130];
  const wallets = Array.from({ length: 10 }, (_, i) => i + 1);
  const windows = ["Right away", "30m", "1h", "3h", "6h", "12h", "24h"];
  const minutes = [0, 30, 60, 180, 360, 720, 1440];
  const money = n => "$" + (n / 100).toLocaleString("en-US", {
    minimumFractionDigits: n % 100 ? 2 : 0, maximumFractionDigits: 2
  });
  const cents = str => /^\d+(\.\d{0,2})?$/.test(str) ? Math.round(Number(str) * 100) : 0;
  const example = total => ({
    from: !!total, profile: !!total, ids: total ? wallets : [],
    total, preset: 0, active: false, route: 0
  });
  const [form, setForm] = useState(() => example(100000));
  const [screen, setScreen] = useState("bot");
  const [panel, setPanel] = useState("");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [plan, setPlan] = useState(null);
  const [editing, setEditing] = useState(0);
  const box = useRef(null);
  const prompt = useRef(null);
  const quote = useRef(null);
  const { from, profile, ids, active, total, route, preset } = form;
  const count = ids.length;
  const enough = count > 0 && total >= minimum * count;
  const complete = from && count > 0 && total > 0;
  const ready = active && complete && enough;
  useEffect(() => {
    if (active && quote.current && quote.current.getBoundingClientRect().top < 135)
      quote.current.scrollIntoView({ block: "center" });
  }, [active]);
  const go = next => {
    setScreen(next);
    setError("");
    setPanel("");
    setEditing(0);
    if (box.current?.getBoundingClientRect().top < 100)
      box.current.scrollIntoView({ block: "start" });
    prompt.current?.focus({ preventScroll: true });
  };
  const reset = amount => {
    setForm(example(amount));
    setPlan(null);
    go(amount ? "bot" : "entry");
  };
  const update = (patch, next = "") => {
    setForm({ ...form, ...patch });
    setPanel(next);
    setError("");
  };
  const toggle = id => update({
    ids: ids.includes(id) ? ids.filter(n => n !== id) : [...ids, id]
  }, "to");
  const custom = () => {
    const raw = draft.trim().replace(/^\$/, "");
    const value = /^\d{1,3},\d{3}(\.\d{1,2})?$/.test(raw) ? raw.replace(",", "") : raw.replace(",", ".");
    const percent = value.endsWith("%");
    const amount = percent ? Math.floor(cents(value.slice(0, -1)) * balance / 10000) : cents(value);
    if (amount < 1 || amount > balance)
      return setError("Enter 0.01 to 4000 USDC or a percentage up to 100%.");
    const pct = percent ? Number(value.slice(0, -1)) : 0;
    update({ total: amount, preset: [25, 50, 100].includes(pct) ? pct : 0 });
  };
  const evenRows = ids.map((id, i) => ({
    id, via: route === 4 ? 4 : (i + route) % 4, delay: 0,
    amount: ((Math.floor(total / count) + (i < total % count ? 1 : 0)) / 100).toFixed(2)
  }));
  const configure = () => {
    setPlan({ value: total ? String(total / 100) : "", spread: 40, over: 60,
      seed: 0, manual: false, rows: evenRows });
    go("amounts");
  };

  // Same stepped allocation as Amounts, simplified to one sample provider floor.
  // Stable draws let the reader move Spread and Over independently.
  const rng = start => {
    let n = start >>> 0 || 1;
    return () => {
      n = (1664525 * n + 1013904223) >>> 0;
      return n / 4294967296;
    };
  };
  const shuffle = (items, rand) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const temp = items[i];
      items[i] = items[j];
      items[j] = temp;
    }
    return items;
  };
  const sizing = amount => {
    const coarse = amount >= 100000 ? 2500 : 500;
    const available = amount - count * Math.ceil(minimum / coarse) * coarse;
    const step = [2500, 500, 100].find(s => s <= coarse && available >= 3 * s * count) || 100;
    const floor = Math.ceil(minimum / step) * step;
    return { floor, step, available, units: Math.floor((amount - count * floor) / step) };
  };
  const draw = patch => {
    const next = { ...plan, ...patch };
    const amount = cents(next.value);
    const { floor, step, units, available } = sizing(amount);
    setError("");
    if (amount > balance || available < 0) {
      setPlan(next);
      setError(amount > balance ? "Main holds $4,000." :
        "Randomize all needs at least " + money(amount - available) + " to round these rows.");
      return;
    }
    const seed = next.seed || Math.floor(Math.random() * 4294967295) + 1;
    const routes = rng(seed);
    const via = [];
    shuffle(ids.map((_, i) => i), routes).forEach(i => { via[i] = Math.floor(routes() * venues.length); });
    const rand = rng(seed * 2 + 1);
    const weights = ids.map(() => 1 + (rand() * 2 - 1) * next.spread / 100);
    const sum = weights.reduce((s, w) => s + w, 0);
    const quotas = weights.map(w => w * units / sum);
    const portions = quotas.map(Math.floor);
    const left = units - portions.reduce((s, n) => s + n, 0);
    const order = quotas.map((q, i) => ({ i, fraction: q - portions[i] }));
    order.sort((a, b) => b.fraction - a.fraction || a.i - b.i);
    order.slice(0, left).forEach(item => { portions[item.i] += 1; });
    const amounts = portions.map(n => floor + n * step);
    amounts[amounts.indexOf(Math.max(...amounts))] += amount - count * floor - units * step;

    const clock = rng(seed * 3 + 7);
    const spacing = next.over / Math.max(1, count - 1);
    const delays = ids.map((_, i) => i && next.over
      ? Math.min(next.over, Math.max(1, Math.round(spacing * (i + (clock() * 2 - 1) * 0.4)))) : 0);
    shuffle(delays, clock);
    setPlan({ ...next, seed, manual: false, rows: ids.map((id, i) => ({
      id, via: via[i], amount: (amounts[i] / 100).toFixed(2), delay: delays[i]
    })) });
  };
  const edit = (id, patch) => {
    setError("");
    setPlan({ ...plan, manual: true, rows: plan.rows.map(row => row.id === id ? { ...row, ...patch } : row) });
  };
  const rows = plan ? plan.rows : evenRows;
  const goal = plan ? cents(plan.value) : total;
  const values = rows.map(r => cents(r.amount));
  const sum = values.reduce((a, b) => a + b, 0);
  const fee = rows.reduce((a, r) => a + fees[r.via], 0);
  const last = Math.max(0, ...rows.map(r => r.delay));
  const issue = goal > balance ? "Main holds $4,000." :
    !goal ? "Enter the total to disperse." :
    values.some(n => n < minimum) ? "Each wallet needs at least $12.50." :
    sum !== goal ? "Rows add up to " + money(sum) + ". Adjust them to " + money(goal) + "." :
    last > 10080 ? "Use a delay of up to 10,080 minutes." : "";
  const locked = sizing(goal).units < count;
  const isMini = screen === "amounts" || screen === "review";
  const chooseExample = n => {
    if (screen === "amounts" && count === 10) {
      draw({ value: String(n / 100), dirty: false });
    } else reset(n);
  };
  const operation = count === 1 ? "Private Send" : "Private Disperse";
  const hint = screen === "entry" ? "Choose On-chain to open the USDC form." :
    screen === "done" ? "In Telegram, wait for the funded count before sending again." :
    screen === "review" ? "Check each allocation and the estimate after fees." :
    screen === "amounts" ? plan.manual ? "Check Rows total. Changing the controls above the rows replaces manual edits." :
      !plan.seed ? "Tap Randomize all. The imported amounts start equal with no delay." :
      "Try a different Spread. Choose Right away for zero delay." :
    !from ? "Open From and select Main, the funded wallet." :
    !profile ? "Tap Switch under To. Choose the Trading profile for all 10 wallets." :
    !count ? "Open To and tap Select all to choose 10 wallets." :
    !total ? "Choose Custom and enter 1000 or 2000 as the total." :
    !active ? "Tap Private above the green button to reveal the three links." :
    !enough ? "Increase the total or select fewer wallets." :
    count === 1 ? "Select more wallets under To to try a spread." :
    route === 4 ? "Best rate quotes Husher. Compare Est. receive with other routes." :
    "Randomize changes exchanges. Use Configure to vary amounts.";
  const line = (label, value) => <div className="pd-line"><span>{label}</span><b>{value}</b></div>;
  const button = (label, onClick, selected = false) =>
    <button type="button" key={label} aria-pressed={selected} onClick={onClick}>{label}</button>;
  const send = () => go("done");
  return <section ref={box} className="not-prose pd" aria-label="Private Disperse practice">
    <div className="pd-bar">
      <span>Practice only · No funds move</span>
      <button type="button" onClick={() => reset(0)}>Start at /transfer</button>
    </div>
    <div className="pd-head">
      <div className="pd-line"><strong>10-wallet examples</strong>
        <div className="pd-examples">{[100000, 200000].map(n => button(money(n), () => chooseExample(n),
          count === 10 && goal === n && (isMini || screen === "bot")))}</div>
      </div>
      <div className="pd-hint" ref={prompt} tabIndex={-1} aria-live="polite">{hint}</div>
    </div>
    <div className="pd-body">
      {screen === "entry" && <>
        <div className="pd-message"><strong>Transfer</strong>Choose how to move your USDC.</div>
        <button type="button" className="pd-primary" onClick={() => go("bot")}>On-chain</button>
      </>}
      {screen === "bot" && <>
        <div className="pd-message">
          <strong>Transfer USDC</strong>
          {line("From", from ? "Main" : "Select wallet")}
          {line("Send", total ? money(total) : "Choose amount")}
          {!active && complete && count > 1 && line("Get", "≈" + money(Math.round(total / count)) + "/wallet")}
          <div className="pd-line">
            <span>To · {profile ? "Trading" : "Main"} <button type="button" className="pd-link" onClick={() => update({}, "switch")}>Switch</button></span>
            <b>Selected ({count})</b>
          </div>
          {active && <div className="pd-quote" ref={quote}>
            <b>Private mode · Instant</b>
            {!complete ? <div>Select a source, recipients and an amount.</div> :
             !enough ? <div className="pd-alert">Below minimum · $12.50 per recipient</div> :
             <>
              <div>Via {[...new Set(evenRows.map(r => venues[r.via]))].join(", ")}</div>
              <div>Est. receive <b>{money(total - fee)}</b> · Fee ~{money(fee)}</div>
             </>}
            <div className="pd-links">
              {complete && <>
                <button type="button" onClick={() => update({ route: (route + 1) % 4 })}>Randomize</button>
                <button type="button" onClick={() => update({ route: 4 })}>Best rate</button>
              </>}
              <button type="button" className="pd-configure" onClick={() => {
                if (!from || !count) return update({}, !from ? "from" : profile ? "to" : "switch");
                configure();
              }}>Configure</button>
            </div>
          </div>}
        </div>
        <div className="pd-keys">
          <button type="button" aria-expanded={panel === "from"} onClick={() => update({}, panel === "from" ? "" : "from")}>From{from ? " · Main" : ""} ▾</button>
          {panel === "from" && button("Main · $4,000", () => update({ from: !from }), from)}
          <button type="button" aria-expanded={panel === "to"} onClick={() => update({}, panel === "to" ? "" : "to")}>To{count ? " · Wallet " + ids[0] + (count > 1 ? ", +" + (count - 1) : "") : ""} ▾</button>
          {panel === "switch" && <>
            {button("Main · 1 wallet", () => update({ profile: false, ids: [] }, "to"), !profile)}
            {button("Trading · 10 wallets", () => update({ profile: true, ids: profile ? ids : [] }, "to"), profile)}
          </>}
          {panel === "to" && (profile ? <>
            <div className="pd-wallets">{wallets.map(id => button("Wallet " + id, () => toggle(id), ids.includes(id)))}</div>
            <button type="button" onClick={() => update({ ids: count === 10 ? [] : wallets }, count === 10 ? "to" : "")}>{count === 10 ? "Deselect all" : "Select all"}</button>
          </> : <button type="button" onClick={() => update({}, "switch")}>Switch profile</button>)}
          <div className="pd-presets">
            {[25, 50, 100].map(n => button(n + "%", () => update({ total: balance * n / 100, preset: n }), preset === n))}
            {button(total && !preset ? money(total) : "Custom", () => { setDraft(""); update({}, "custom"); }, !!total && !preset)}
          </div>
          {panel === "custom" && <>
            <form className="pd-field" onSubmit={e => { e.preventDefault(); custom(); }}>
              <input autoFocus inputMode="decimal" aria-label="Total USDC or percent" maxLength={10} placeholder="1000 or 25%" value={draft} onChange={e => setDraft(e.target.value)} />
              <button type="submit">Apply</button>
            </form>
            {error && <div role="alert" className="pd-alert">{error}</div>}
          </>}
          <button type="button" className="pd-private" aria-pressed={active} onClick={() => update({ active: !active })}>Private</button>
          <button type="button" className={"pd-send" + (!active && complete ? " pd-standard" : "")} disabled={!ready || panel === "custom"} onClick={send}>
            {!from ? "Select wallet(s) from" : !count ? "Select wallet(s) to" : !total ? "Select amount" :
              (!active ? count === 1 ? "Send" : "Disperse" : operation) + " " + money(total) + " USDC"}
          </button>
        </div>
        {ready && <div className="pd-foot">{count} × {total % count ? "≈" : ""}{money(Math.round(total / count))} before fees · No scheduled delay</div>}
      </>}
      {isMini && <>
        <div className="pd-line pd-step">
          <button type="button" className="pd-link" onClick={() => {
            if (screen === "review") go("amounts");
            else { setPlan(null); go("bot"); }
          }}>{screen === "review" ? "‹ Amounts" : "‹ Telegram"}</button>
          <b>{screen === "review" ? "Review · Step 4 of 4" : "Amounts · Step 3 of 4"}</b>
        </div>
        {screen === "amounts" ? <>
          <div className="pd-title">How much, and when?</div>
          <div className="pd-line"><label htmlFor="pd-total">Total to disperse</label><span>$4,000 available</span></div>
          <input id="pd-total" className="pd-total" inputMode="decimal" maxLength={8} value={plan.value}
            onChange={e => { setError(""); setPlan({ ...plan, value: e.target.value, dirty: true }); }}
            onBlur={() => { if (plan.dirty) draw({ dirty: false }); }}
            onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur(); }} />
          <div className="pd-presets">{[25, 50, 75, 100].map(n => button(n + "%", () =>
            draw({ value: String(balance * n / 10000), dirty: false })))}</div>
          <div className="pd-tools">
            <button type="button" className="pd-primary" disabled={!goal} onClick={() => draw({ seed: 0 })}>Randomize all</button>
            <label className="pd-line">Spread
              <input type="range" min="0" max="80" step="5" aria-label="Spread" value={plan.spread} disabled={locked}
                onChange={e => draw({ spread: Number(e.target.value) })} />
              <b>{plan.spread}%</b>
            </label>
            <label className="pd-line">Over
              <select aria-label="Over" value={plan.over} onChange={e => draw({ over: Number(e.target.value) })}>
                {minutes.map((n, i) => <option key={n} value={n}>{windows[i]}</option>)}
              </select>
            </label>
            {locked && <div className="pd-alert">Raise the total to leave room for Spread.</div>}
          </div>
          <div className="pd-line pd-summary" aria-live="polite">
            <span>{count} {count === 1 ? "wallet" : "wallets"} · USDC</span>
            <b>{money(Math.min(...values))} – {money(Math.max(...values))}</b>
          </div>
          <div className="pd-note">Tap a wallet to edit its amount, exchange or delay.</div>
        </> : <>
          <div className="pd-title">Confirm the run</div>
          {line("Paying wallet", "Main")}
          {line("Receiving", count + (count === 1 ? " wallet" : " wallets") + " in Trading")}
          {line("You send", money(goal) + " USDC")}
          {line("Fees", money(fee))}
          {line("They receive", money(goal - fee) + " USDC")}
          {line("Last scheduled start", last ? "+" + last + "m" : "Right away")}
          <div className="pd-note">The live review also estimates when the last wallet will be funded.</div>
        </>}
        <div className="pd-list">
          {rows.map((row, i) => <div key={row.id} className="pd-item">
            <button type="button" className="pd-row" aria-expanded={editing === row.id}
              onClick={() => setEditing(editing === row.id ? 0 : row.id)}>
              <span>Wallet {row.id}</span>
              <span className="pd-track" aria-hidden="true">
                <span style={{ width: Math.min(100, values[i] * 100 / Math.max(1, goal / count * 2)) + "%" }} />
              </span>
              <b className={values[i] < minimum ? "pd-alert" : ""}>{money(values[i])}</b>
              <span>{row.delay ? row.delay + "m" : "0m"}</span>
              <span aria-hidden="true">{editing === row.id ? "−" : "+"}</span>
            </button>
            {screen === "review" && <div className="pd-note">Via {venues[row.via]} · Est. receive {money(values[i] - fees[row.via])}</div>}
            {editing === row.id && (screen === "amounts" ?
              <div className="pd-edit">
                <label>USDC<input inputMode="decimal" maxLength={8} value={row.amount}
                  onChange={e => edit(row.id, { amount: e.target.value })} /></label>
                <label>Via<select value={row.via} onChange={e => edit(row.id, { via: Number(e.target.value) })}>
                  {venues.map((name, j) => <option key={name} value={j}>{name}</option>)}
                </select></label>
                <label>After (m)<input inputMode="numeric" maxLength={5} value={row.delay}
                  onChange={e => edit(row.id, { delay: Number(e.target.value.replace(/\D/g, "")) })} /></label>
              </div> : line("Share before fees", (100 * values[i] / goal).toFixed(2) + "%"))}
          </div>)}
        </div>
        {screen === "amounts" && <>
          {line("Rows total", money(sum))}
          {!issue && !error && <>{line("Fees", money(fee))}{line("They receive", money(goal - fee) + " USDC")}</>}
          {(error || issue) && <div role="alert" className="pd-alert">{error || issue}</div>}
        </>}
        <button type="button" className="pd-primary" disabled={!!issue || !!error}
          onClick={screen === "amounts" ? () => go("review") : send}>
          {screen === "amounts" ? "Continue" : "Disperse " + money(goal)}
        </button>
      </>}
      {screen === "done" && <>
        <div className="pd-message">
          <strong>{count === 1 ? "Private Transfer" : "Private Disperse"} Started</strong>
          {line("Example payment", money(goal) + " USDC")}
          {line("Est. receive", money(goal - fee) + " USDC")}
          {line("Receiving wallets", count)}
          {line("Scheduled for later", rows.filter(r => Number(r.delay) > 0).length)}
        </div>
        <div className="pd-note">End of practice. Nothing was sent. In Cove, look for the completion message and check each wallet before retrying.</div>
        <button type="button" className="pd-primary" onClick={() => reset(goal === 200000 ? 200000 : 100000)}>Try another split</button>
      </>}
    </div>
    <div className="pd-base">Sample routes and fees · USDC only</div>
  </section>;
};
