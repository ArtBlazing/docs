import {
  DemoButton,
  DemoRow,
  DemoFrame,
  DemoInput,
} from "/snippets/demo-ui.jsx";

export const PriceAlertsDemo = ({
  tokenSymbol = "STONK",
  tokenChain = "Solana",
  tokenAddress = "6GmA…UNgx",
  currentMcap = 1000000,
  initialView = "form",
  paper = false,
  providedAlerts,
  onAlertsChange,
  onMarket,
  onReset,
}) => {
  const [view, setView] = useState(initialView);
  const [mode, setMode] = useState("cap");
  const [targets, setTargets] = useState([null]);
  const [expiry, setExpiry] = useState("7d");
  const [editor, setEditor] = useState(null);
  const [draft, setDraft] = useState("");
  const [localAlerts, setLocalAlerts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [cancelScope, setCancelScope] = useState("one");
  const [hint, setHint] = useState(
    "Choose Market cap or % change, then set a target. An alert sends a notification.",
  );
  const alerts = providedAlerts || localAlerts;
  const update = (next) =>
    onAlertsChange ? onAlertsChange(next) : setLocalAlerts(next);
  const active = alerts.filter((a) => a.status === "Active");
  const selectedAlert = alerts.find((a) => a.id === selected);
  const cap = (n) =>
    `$${Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
  const minutes = (raw) => {
    const m = raw.trim().match(/^(\d+(?:\.\d+)?)(m|h|d)$/i);
    return m
      ? Number(m[1]) * { m: 1, h: 60, d: 1440 }[m[2].toLowerCase()]
      : NaN;
  };
  const submit = () => {
    if (editor === "expiry") {
      const value = minutes(draft);
      if (!Number.isFinite(value) || value < 1 || value > 43200) {
        setHint("Expiry must be between 1 minute and 30 days.");
        return;
      }
      setExpiry(draft.trim().toLowerCase());
      setEditor(null);
      return;
    }
    const raw = draft.trim().replace(/[$,\s]/g, "");
    const match = raw.match(/^(\d+(?:\.\d+)?)([kmb])?$/i);
    const percent = Number(raw.replace(/%$/, ""));
    const value =
      mode === "cap"
        ? match
          ? Number(match[1]) *
            ({ k: 1000, m: 1000000, b: 1000000000 }[match[2]?.toLowerCase()] ||
              1)
          : NaN
        : currentMcap * (1 + percent / 100);
    if (!Number.isFinite(value) || value <= 0 || value === currentMcap) {
      setHint(
        "Choose a positive target different from the current MC. Examples: 500k, 1.2m, +50%, -20%.",
      );
      return;
    }
    setTargets(
      targets.map((target, i) =>
        i === editor
          ? {
              cap: value,
              label:
                mode === "percent"
                  ? `${percent > 0 ? "+" : ""}${percent}%`
                  : cap(value),
            }
          : target,
      ),
    );
    setEditor(null);
    setHint(
      "The preview shows the fixed market-cap target used by this alert.",
    );
  };
  const create = () => {
    if (targets.some((t) => !t)) {
      setHint("Set a target for every step before creating alerts.");
      return;
    }
    const first = Math.max(0, ...alerts.map((a) => a.id)) + 1;
    update([
      ...alerts,
      ...targets.map((target, i) => ({
        id: first + i,
        ...target,
        expiry,
        reference: currentMcap,
        status: "Active",
        symbol: tokenSymbol,
        chain: tokenChain,
      })),
    ]);
    setView("receipt");
    setHint(
      "Alerts created in this example. They do not place trades or send real notifications.",
    );
  };
  const reset = () => {
    if (onReset) {
      onReset();
      return;
    }
    setView(initialView);
    setMode("cap");
    setTargets([null]);
    setExpiry("7d");
    setEditor(null);
    update([]);
    setSelected(null);
    setDraft("");
    setHint("Example reset. Set a new target to try again.");
  };
  const openEditor = (key) => {
    setEditor(key);
    setDraft("");
  };
  const market = () => {
    if (onMarket) onMarket();
  };
  return (
    <DemoFrame
      title="Try price alerts"
      paper={paper}
      onReset={reset}
      hint={hint}
      caption="Interactive example. Targets and cancellations stay on this page; no notification is scheduled."
    >
      <div className="cove-demo-message">
        <p>
          <span className="cove-demo-link">
            <b>${tokenSymbol}</b>
          </span>{" "}
          · {tokenChain}
          <span className="cove-demo-address">{tokenAddress}</span>
        </p>
        <p>
          📊 MC: <b>{cap(currentMcap)}</b>
        </p>
      </div>
      {view === "form" && (
        <div>
          <div className="cove-demo-message">
            <b>🔔 Add alert</b>
            <p>Notify me when the market cap reaches:</p>
            {targets.map((target, i) => (
              <p key={i}>
                {i + 1}.{" "}
                {target ? (
                  <span>
                    <b>{cap(target.cap)}</b>
                    {target.label.endsWith("%") ? ` (${target.label})` : ""}
                  </span>
                ) : (
                  <i>set target</i>
                )}
              </p>
            ))}
          </div>
          <DemoRow>
            <DemoButton
              pressed={mode === "cap"}
              onClick={() => {
                setMode("cap");
                setEditor(null);
              }}
            >
              Market cap
            </DemoButton>
            <DemoButton
              pressed={mode === "percent"}
              onClick={() => {
                setMode("percent");
                setEditor(null);
              }}
            >
              % change
            </DemoButton>
          </DemoRow>
          {targets.map((target, i) => (
            <div key={i}>
              <DemoRow>
                <DemoButton onClick={() => openEditor(i)}>
                  ✏️ Alert {i + 1}:{" "}
                  {target ? target.label : mode === "cap" ? "set $" : "set %"}
                </DemoButton>
                {targets.length > 1 && (
                  <DemoButton
                    onClick={() => {
                      setTargets(targets.filter((_, n) => n !== i));
                      setEditor(null);
                    }}
                  >
                    Delete Alert
                  </DemoButton>
                )}
              </DemoRow>
            </div>
          ))}
          <DemoRow>
            <DemoButton onClick={() => openEditor("expiry")}>
              Expiry: {expiry}
            </DemoButton>
            {targets.length < 4 && (
              <DemoButton
                onClick={() => {
                  setTargets([...targets, null]);
                  setEditor(null);
                }}
              >
                ＋ Add step
              </DemoButton>
            )}
          </DemoRow>
          {editor !== null && (
            <DemoInput
              label={
                editor === "expiry"
                  ? "Alert expiry"
                  : mode === "cap"
                    ? "Target market cap"
                    : "Target % change"
              }
              value={draft}
              onChange={setDraft}
              onSubmit={submit}
              onCancel={() => setEditor(null)}
              note={
                editor === "expiry"
                  ? "1m to 30d. Examples: 30m, 2h, 7d."
                  : mode === "cap"
                    ? "Examples: 500k, 1.2m."
                    : "Examples: +50%, -20%. The target is fixed when created."
              }
            />
          )}
          <DemoRow>
            <DemoButton tone="blue" onClick={create}>
              {targets.length === 1
                ? "Create alert"
                : `Create ${targets.length} alerts`}
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {view === "receipt" && (
        <div className="cove-demo-message cove-demo-receipt">
          <p>
            <b>
              ✓{" "}
              {targets.length === 1
                ? "Alert created"
                : `${targets.length} alerts created`}
            </b>
          </p>
          {targets.map((target, i) => (
            <p key={i}>
              {target.cap > currentMcap ? "↑" : "↓"} {cap(target.cap)} · Expiry:{" "}
              {expiry}
            </p>
          ))}
          <p>
            These targets are fixed at creation. They do not follow later price
            moves.
          </p>
        </div>
      )}
      {view === "list" && (
        <div>
          <div className="cove-demo-message">
            <p>
              <b>🔔 My Alerts · ${tokenSymbol}</b>
            </p>
            <p>{active.length} active · Shared across profiles</p>
          </div>
          {alerts.length ? (
            alerts.map((alert) => (
              <DemoRow key={alert.id}>
                <DemoButton
                  onClick={() => {
                    setSelected(alert.id);
                    setView("detail");
                  }}
                >
                  {alert.cap > alert.reference ? "↑" : "↓"} {cap(alert.cap)} ·{" "}
                  {alert.status} · #{alert.id}
                </DemoButton>
              </DemoRow>
            ))
          ) : (
            <div className="cove-demo-message">
              No alerts for this token yet.
            </div>
          )}
          {active.length > 0 && (
            <DemoRow>
              <DemoButton
                onClick={() => {
                  setCancelScope("token");
                  setView("cancel");
                }}
              >
                Cancel all alerts
              </DemoButton>
            </DemoRow>
          )}
          <DemoRow>
            <DemoButton
              tone="blue"
              onClick={() => {
                setTargets([null]);
                setEditor(null);
                setView("form");
              }}
            >
              ＋ Add alert
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {view === "detail" && selectedAlert && (
        <div>
          <div className="cove-demo-message">
            <p>
              <b>Alert · {selectedAlert.status}</b>
            </p>
            <p>
              Target: <b>{cap(selectedAlert.cap)}</b>
              <br />
              MC when set: {cap(selectedAlert.reference)}
              <br />
              Expiry: {selectedAlert.expiry}
            </p>
            <p>This alert sends a notification. It does not place an order.</p>
          </div>
          {selectedAlert.status === "Active" && (
            <DemoRow>
              <DemoButton
                onClick={() => {
                  setCancelScope("one");
                  setView("cancel");
                }}
              >
                Cancel alert
              </DemoButton>
            </DemoRow>
          )}
        </div>
      )}
      {view === "cancel" && (
        <div>
          <div className="cove-demo-message">
            <p>
              <b>
                {cancelScope === "one"
                  ? "Cancel this alert?"
                  : `Cancel all ${active.length} alerts for $${tokenSymbol}?`}
              </b>
            </p>
            <p>
              {cancelScope === "one"
                ? "Other alerts stay active."
                : "Alerts for other tokens stay active."}{" "}
              Trading orders are unchanged.
            </p>
          </div>
          <DemoRow>
            <DemoButton
              tone="sell"
              onClick={() => {
                update(
                  alerts.map((alert) =>
                    cancelScope === "token" || alert.id === selected
                      ? { ...alert, status: "Cancelled" }
                      : alert,
                  ),
                );
                setView(cancelScope === "token" ? "list" : "detail");
                setHint("Cancellation confirmed for the selected scope.");
              }}
            >
              Confirm cancellation
            </DemoButton>
            <DemoButton
              onClick={() =>
                setView(cancelScope === "token" ? "list" : "detail")
              }
            >
              Back
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {view !== "list" && view !== "cancel" && (
        <DemoRow>
          <DemoButton
            onClick={() => {
              setEditor(null);
              setView("list");
            }}
          >
            🔔 My Alerts
          </DemoButton>
        </DemoRow>
      )}
      {onMarket && (
        <DemoRow>
          <DemoButton onClick={market}>⬅ Token panel</DemoButton>
        </DemoRow>
      )}
    </DemoFrame>
  );
};
