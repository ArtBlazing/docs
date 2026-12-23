import { DemoButton, DemoFrame, DemoInput, DemoRow } from "/snippets/demo-ui.jsx";

export const TransferFlowDemo = () => {
  const PROFILES = {
    Main: [
      { id: "main", name: "Main", balance: 140 },
      { id: "scout", name: "Scout", balance: 80 },
      { id: "reserve", name: "Reserve", balance: 0 },
    ],
    Vault: [
      { id: "vault", name: "Vault", balance: 260 },
      { id: "cold", name: "Cold", balance: 0 },
    ],
  };

  const initialForm = () => ({
    fromProfile: "Main",
    toProfile: "Main",
    fromIds: [],
    toIds: [],
    recipient: "",
    amount: null,
    privateMode: false,
    route: "Bybit",
    expanded: null,
  });

  const dollars = (value) => `$${Number(value).toFixed(2)}`;
  const totalBalance = (name) =>
    PROFILES[name].reduce((sum, wallet) => sum + wallet.balance, 0);
  const walletsById = Object.values(PROFILES).flat();
  const wallet = (id) => walletsById.find((item) => item.id === id);
  const labels = (ids) =>
    ids.length ? ids.map((id) => wallet(id)?.name).filter(Boolean).join(", ") : "Not selected";

  const [form, setForm] = useState(initialForm);
  const [screen, setScreen] = useState("form");
  const [input, setInput] = useState(null);
  const [draft, setDraft] = useState("");
  const [hint, setHint] = useState(
    "Choose From, To and an amount. The action changes to Transfer, Disperse, Collect or Send to user."
  );

  const sources = form.fromIds.map(wallet).filter(Boolean);
  const recipients = form.toIds.map(wallet).filter(Boolean);
  const isUser = Boolean(form.recipient);
  const operation = isUser
    ? "Send to user"
    : sources.length > 1
      ? "Collect"
      : recipients.length > 1
        ? "Disperse"
        : "Transfer";
  const sourceBalance = sources.reduce((sum, item) => sum + item.balance, 0);
  const total = form.amount
    ? form.amount.kind === "percent"
      ? (sourceBalance * form.amount.value) / 100
      : form.amount.value
    : 0;
  const destinationCount = isUser ? 1 : recipients.length;
  const manyToMany = sources.length > 1 && recipients.length > 1;
  const amountValid =
    total >= 0.01 && total <= sourceBalance &&
    (operation !== "Disperse" || total / destinationCount >= 0.01);
  const privateValid =
    !form.privateMode ||
    (sources.length === 1 && !isUser && total / destinationCount >= 12.5);
  const ready =
    sources.length > 0 && destinationCount > 0 && !manyToMany &&
    amountValid && privateValid;
  const missing = sources.length === 0
    ? "Select source wallet"
    : manyToMany
      ? "Fix wallet selection"
      : destinationCount === 0
        ? "Select destination"
        : !form.amount
          ? "Select amount"
          : !amountValid || !privateValid
            ? "Fix amount"
            : null;
  const action = ready
    ? `${form.privateMode ? "Private " : ""}${operation === "Send to user" || operation === "Transfer" ? "Send" : operation} ${dollars(total)}${isUser ? ` to ${form.recipient}` : ""}`
    : missing;

  const reset = () => {
    setForm(initialForm());
    setScreen("form");
    setInput(null);
    setDraft("");
    setHint("Form reset. No real wallet or balance was changed.");
  };

  const pickProfile = (side, name) => {
    setForm((current) => ({
      ...current,
      [`${side}Profile`]: name,
      [`${side}Ids`]: [],
      ...(side === "to" ? { recipient: "" } : {}),
      expanded: side,
    }));
    setHint(`Showing ${name} wallets on the ${side === "from" ? "From" : "To"} side.`);
  };

  const toggleWallet = (side, id) => {
    const ownKey = side === "from" ? "fromIds" : "toIds";
    const otherKey = side === "from" ? "toIds" : "fromIds";
    if (form[otherKey].includes(id)) {
      setHint("A wallet cannot be both From and To.");
      return;
    }
    const selected = form[ownKey].includes(id)
      ? form[ownKey].filter((value) => value !== id)
      : [...form[ownKey], id];
    const other = form[otherKey];
    if (selected.length > 1 && other.length > 1) {
      setHint("Several sources and several destinations have no unique allocation. Keep one wallet on one side.");
      return;
    }
    if (side === "from" && form.privateMode && selected.length > 1) {
      setHint("Private mode needs one source wallet. Turn Private off to collect from several.");
      return;
    }
    if (side === "from" && wallet(id)?.balance === 0 && !form[ownKey].includes(id)) {
      setHint("This wallet has no USDC to send.");
      return;
    }
    setForm((current) => ({
      ...current,
      [ownKey]: selected,
      ...(side === "to" ? { recipient: "" } : {}),
      ...(side === "from" && selected.length > 1 && current.amount?.kind === "usd"
        ? { amount: null } : {}),
    }));
    setHint("Selection updated. Review the operation and amount on the form.");
  };

  const setPercentage = (value) => {
    setForm((current) => ({ ...current, amount: { kind: "percent", value } }));
    setHint(sources.length > 1
      ? `${value}% of each selected source wallet's balance.`
      : `${value}% of the selected source wallet's balance.`);
  };

  const applyRecipient = (raw) => {
    const handle = raw.trim().replace(/^https?:\/\/t\.me\//i, "@").replace(/^@*/, "@");
    if (!/^@[A-Za-z0-9_]{5,32}$/.test(handle)) {
      setHint("Paste a Telegram @username or t.me link for a Cove user.");
      return false;
    }
    if (form.privateMode) {
      setHint("Private mode works between your own wallets. Turn it off before sending to a user.");
      return false;
    }
    setForm((current) => ({ ...current, recipient: handle, toIds: [], expanded: null }));
    setHint("Recipient applied. The real bot checks that this user can receive transfers before sending.");
    return true;
  };

  const submitInput = () => {
    if (input === "recipient") {
      if (!applyRecipient(draft)) return;
    } else {
      const text = draft.trim().replace(/^\$/, "");
      const percent = text.endsWith("%") || sources.length > 1;
      const value = Number(text.replace(/%$/, ""));
      if (!Number.isFinite(value) || value <= 0 || (percent && value > 100)) {
        setHint(percent ? "Enter a percentage above 0 and up to 100%." : "Enter a positive USDC amount or a percentage.");
        return;
      }
      setForm((current) => ({ ...current, amount: { kind: percent ? "percent" : "usd", value } }));
      setHint(percent ? `Custom ${value}% applied.` : `Custom ${dollars(value)} applied.`);
    }
    setInput(null);
    setDraft("");
  };

  const togglePrivate = () => {
    if (!form.privateMode && (sources.length > 1 || isUser)) {
      setHint("Private mode needs one source and your own receiving wallet. Change the selection first.");
      return;
    }
    setForm((current) => ({ ...current, privateMode: !current.privateMode }));
    setHint(form.privateMode
      ? "Private mode off. This is a standard USDC transfer."
      : "Private mode on. Check the route and the per-recipient minimum before sending.");
  };

  const chooseRoute = (best = false) => {
    const routes = ["Bybit", "Binance", "KuCoin", "Gate.io"];
    const next = best ? "Husher" : routes[(routes.indexOf(form.route) + 1) % routes.length];
    setForm((current) => ({ ...current, route: next }));
    setHint(best ? "Best rate selected: Husher. The real bot fetches a fresh live quote." : `Randomized example route: ${next}.`);
  };

  const sideControls = (side) => {
    const name = side === "from" ? form.fromProfile : form.toProfile;
    const selected = side === "from" ? form.fromIds : form.toIds;
    const open = form.expanded === side;
    return (
      <>
        <DemoRow>
          <DemoButton onClick={() => setForm((current) => ({ ...current, expanded: open ? null : side }))}>
            {side === "from" ? "📤 From" : "📥 To"} · {name} {open ? "▴" : "▾"}
          </DemoButton>
        </DemoRow>
        {open && (
          <>
            {PROFILES[name].map((item, index) => index % 2 === 0 && (
              <DemoRow key={`${side}-${item.id}`}>
                {PROFILES[name].slice(index, index + 2).map((choice) => (
                  <DemoButton key={choice.id} pressed={selected.includes(choice.id)}
                    onClick={() => toggleWallet(side, choice.id)}>
                    {choice.name} · {dollars(choice.balance)}
                  </DemoButton>
                ))}
              </DemoRow>
            ))}
            <DemoRow>
              <DemoButton onClick={() => setForm((current) => ({ ...current, expanded: `${side}Profiles` }))}>
                Switch profile
              </DemoButton>
              <DemoButton onClick={() => {
                const otherIds = side === "from" ? form.toIds : form.fromIds;
                const eligible = PROFILES[name].filter((item) =>
                  (side === "to" || item.balance > 0) && !otherIds.includes(item.id)
                ).map((item) => item.id);
                if (eligible.length > 1 && (side === "from" ? form.toIds.length : form.fromIds.length) > 1) {
                  setHint("Keep one wallet on the other side before selecting all here.");
                  return;
                }
                if (side === "from" && form.privateMode && eligible.length > 1) {
                  setHint("Private mode allows one source wallet.");
                  return;
                }
                setForm((current) => ({ ...current, [side === "from" ? "fromIds" : "toIds"]: eligible,
                  ...(side === "to" ? { recipient: "" } : {}),
                  ...(side === "from" && eligible.length > 1 && current.amount?.kind === "usd" ? { amount: null } : {}) }));
                setHint(side === "from" ? "Selected funded source wallets." : "Selected receiving wallets.");
              }}>
                {side === "from" ? "Select funded" : "Select all"}
              </DemoButton>
            </DemoRow>
            {side === "to" && <p className="cove-demo-chat-note">To send to a Cove user, paste an @username in the demo chat input below.</p>}
          </>
        )}
        {form.expanded === `${side}Profiles` && (
          <>
            {Object.keys(PROFILES).map((profile) => (
              <DemoRow key={`${side}-${profile}`}>
                <DemoButton pressed={profile === name} onClick={() => pickProfile(side, profile)}>
                  {profile} · {PROFILES[profile].length} wallets · {dollars(totalBalance(profile))}
                </DemoButton>
              </DemoRow>
            ))}
            <DemoRow><DemoButton onClick={() => setForm((current) => ({ ...current, expanded: side }))}>Back</DemoButton></DemoRow>
          </>
        )}
      </>
    );
  };

  return (
    <DemoFrame title="Try the Transfer flow" onReset={reset} hint={hint}
      caption="Interactive example with sample wallets and balances. No transfer, quote, or request leaves this page.">
      {screen === "form" ? (
        <>
          <div className="cove-demo-message">
            <p>↕️ <b>Transfer USDC</b></p>
            <p>↕️ Operation: <b>{operation}</b></p>
            <p>📤 <b>From:</b><br />{form.fromProfile} · {labels(form.fromIds)}</p>
            <p>💵 <b>Amount:</b> {form.amount ? `${form.amount.value}${form.amount.kind === "percent" ? "%" : " USDC"}` : "Choose amount"}</p>
            <p>📥 <b>To:</b><br />{isUser ? form.recipient : `${form.toProfile} · ${labels(form.toIds)}`}</p>
            {form.privateMode && <p>🛡️ <b>Private</b><br />Via {form.route} · live quote and receive amount shown in Cove<br /><span className="cove-demo-link">Randomize · Best rate · Configure</span></p>}
            <p className="cove-demo-subtle">Check every source, destination and amount before the final action.</p>
          </div>
          {sideControls("from")}
          {sideControls("to")}
          <DemoRow four>{[25, 50, 100].map((value) => (
            <DemoButton key={value} pressed={form.amount?.kind === "percent" && form.amount.value === value}
              onClick={() => setPercentage(value)}>{value}%</DemoButton>
          ))}
            <DemoButton onClick={() => { setInput("amount"); setDraft(""); }}>Custom</DemoButton>
          </DemoRow>
          <DemoRow><DemoButton tone={form.privateMode ? "blue" : ""} pressed={form.privateMode} onClick={togglePrivate}>🛡️ Private</DemoButton></DemoRow>
          {form.privateMode && <DemoRow>
            <DemoButton onClick={() => chooseRoute(false)}>Randomize</DemoButton>
            <DemoButton onClick={() => chooseRoute(true)}>Best rate</DemoButton>
            <DemoButton onClick={() => { setScreen("configure"); setHint("Configure opens the Private Disperse mini app with the selected wallets and route in Cove."); }}>Configure</DemoButton>
          </DemoRow>}
          <DemoRow><DemoButton tone={ready ? "buy" : ""} onClick={() => {
            if (!ready) { setHint(missing === "Fix amount" && form.privateMode ? "Private mode needs at least $12.50 per recipient in this example." : `${missing}. Complete the form first.`); return; }
            setScreen("receipt");
            setHint("Example only: this receipt was generated locally. Your real Cove balance did not change.");
          }}>{action}</DemoButton></DemoRow>
          <DemoRow>
            <DemoButton onClick={() => { setScreen("closed"); setHint("The form was closed. A real pending transfer would still need its receipt checked."); }}>Main menu</DemoButton>
            <DemoButton onClick={reset}>Reset form</DemoButton>
            <DemoButton onClick={() => { setScreen("closed"); setHint("The demo form is closed; nothing was sent."); }}>Close</DemoButton>
          </DemoRow>
          {input && <DemoInput label={input === "recipient" ? "Simulated chat: paste @username or t.me link" : sources.length > 1 ? "Simulated chat: enter % of each source" : "Simulated chat: enter USDC amount or %"}
            value={draft} onChange={setDraft} onSubmit={submitInput} onCancel={() => setInput(null)}
            note={input === "amount" ? "One source: 35 means $35; 35% means a percentage. Several sources: 35 means 35% of each." : "The real bot resolves and checks the receiving user."} />}
          {!input && <form className="cove-demo-chat" onSubmit={(event) => { event.preventDefault(); const raw = event.currentTarget.elements.recipient.value; if (applyRecipient(raw)) event.currentTarget.reset(); }}>
            <label htmlFor="cove-transfer-recipient">Demo chat input</label>
            <div><input id="cove-transfer-recipient" name="recipient" placeholder="Paste @username or t.me link" /><button type="submit">Apply</button></div>
          </form>}
        </>
      ) : screen === "receipt" ? (
        <>
          <div className="cove-demo-message cove-demo-receipt">
            <p className="cove-demo-receipt-title">✔️ Example {operation} complete</p>
            <p>Sent: <b>{dollars(total)} USDC</b></p>
            <p>From: {labels(form.fromIds)}</p>
            <p>To: {isUser ? form.recipient : labels(form.toIds)}</p>
            <p className="cove-demo-subtle">In Cove, check the real receipt and each destination before retrying an uncertain send.</p>
          </div>
          <DemoRow><DemoButton onClick={reset}>New transfer</DemoButton><DemoButton onClick={() => setScreen("closed")}>Close</DemoButton></DemoRow>
        </>
      ) : screen === "configure" ? (
        <>
          <div className="cove-demo-message">
            <p>🛡️ <b>Configure Private route</b></p>
            <p>From: {labels(form.fromIds)}<br />To: {labels(form.toIds)}<br />Via: {form.route}</p>
            <p className="cove-demo-subtle">In Telegram, Randomize changes the route. In Cove Wallets, Randomize all changes amounts, routes and delays.</p>
            <a className="cove-demo-link" href="/funds/private-disperse#try-it-with-10-wallets">Try Spread with 10 wallets →</a>
          </div>
          <DemoRow><DemoButton onClick={() => setScreen("form")}>Back to Transfer</DemoButton></DemoRow>
        </>
      ) : (
        <><div className="cove-demo-message"><p>↕️ <b>Transfer form closed</b></p><p>No sample balance changed.</p></div><DemoRow><DemoButton onClick={reset}>Open Transfer</DemoButton></DemoRow></>
      )}
    </DemoFrame>
  );
};
