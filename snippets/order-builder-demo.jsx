import {
  DemoButton,
  DemoRow,
  DemoFrame,
  DemoInput,
} from "/snippets/demo-ui.jsx";

export const OrderBuilderDemo = ({
  initialSide = "buy",
  initialTab = "limit",
  initialView = "form",
  currentMcap = 1000000,
  tokenSymbol = "STONK",
  tokenChain = "Solana",
  tokenAddress = "6GmA…UNgx",
  wallet = "Main",
  buyingPower = 2000,
  canSell = true,
  paper = false,
  providedPresets,
  onPresetsChange,
  onMarket,
  onSideChange,
  onReset,
  onClose,
  providedOrders,
  onOrdersChange,
}) => {
  const [side, setSide] = useState(initialSide);
  const [tab, setTab] = useState(initialTab);
  const [view, setView] = useState(initialView);
  const [fields, setFields] = useState({});
  const [steps, setSteps] = useState([
    { trigger: null, amount: null, dynamic: false },
  ]);
  const [basis, setBasis] = useState("current");
  const [expiry, setExpiry] = useState("30d");
  const [editor, setEditor] = useState(null);
  const [draft, setDraft] = useState("");
  const [slot, setSlot] = useState(null);
  const [localPresets, setLocalPresets] = useState({});
  const saved = providedPresets || localPresets;
  const setSaved = (next) =>
    onPresetsChange ? onPresetsChange(next) : setLocalPresets(next);
  const [localOrders, setLocalOrders] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editingOrder, setEditingOrder] = useState(null);
  const [receiptGroup, setReceiptGroup] = useState(null);
  const [hint, setHint] = useState(
    "Choose the fields below. Quick buttons are choices, not selected values. Market returns to the token.",
  );
  const orders = Array.isArray(providedOrders) ? providedOrders : localOrders;
  const updateOrders = (next) =>
    onOrdersChange ? onOrdersChange(next) : setLocalOrders(next);
  const sell = side === "sell";
  const strategy = tab === "interval" || tab === "counter";
  const labels = {
    limit: "Limit",
    ladder: "DCA",
    dev: "Dev Sell",
    trailing: "Trailing SL",
    interval: "DCA Time Interval",
    counter: "Counter Strategy",
  };
  const typeTabs = strategy
    ? sell
      ? ["counter", "interval"]
      : ["interval"]
    : sell
      ? ["limit", "ladder", "dev", "trailing"]
      : ["limit", "ladder"];
  const copy = (v) => JSON.parse(JSON.stringify(v));
  const usd = (n) =>
    `$${Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
  const cap = (n) =>
    n >= 1000000
      ? `$${Number((n / 1000000).toFixed(3))}M`
      : n >= 1000
        ? `$${Number((n / 1000).toFixed(3))}K`
        : usd(n);
  const parseNumber = (raw) => {
    const m = String(raw)
      .trim()
      .replace(/[$,%\s]/g, "")
      .match(/^(\d+(?:\.\d+)?)([kmb])?$/i);
    return m
      ? Number(m[1]) *
          ({ k: 1000, m: 1000000, b: 1000000000 }[m[2]?.toLowerCase()] || 1)
      : NaN;
  };
  const minutes = (raw) => {
    const m = String(raw)
      .trim()
      .match(/^(\d+(?:\.\d+)?)(m|h|d)$/i);
    return m
      ? Number(m[1]) * { m: 1, h: 60, d: 1440 }[m[2].toLowerCase()]
      : NaN;
  };
  const scope = `${side}:${tab}`;
  const snapshot = () => copy({ side, tab, fields, steps, expiry, basis });
  const currentOrder =
    view === "receipt" && receiptGroup
      ? receiptGroup
      : orders.find((order) => order.id === selected);
  const reference = basis === "entry" && sell ? currentMcap * 0.8 : currentMcap;
  const limitReady = steps.every((step) => step.trigger && step.amount);
  const validRange =
    fields.low == null || fields.high == null || fields.low < fields.high;
  const ready =
    tab === "limit"
      ? limitReady
      : tab === "ladder"
        ? fields.low > 0 &&
          fields.high > fields.low &&
          fields.count >= 2 &&
          fields.amount > 0
        : tab === "interval"
          ? validRange &&
            fields.count >= 2 &&
            fields.amount > 0 &&
            minutes(fields.interval) >= 1
          : tab === "trailing"
            ? fields.trail > 0 && fields.sell > 0
            : tab === "dev"
              ? fields.dev != null && fields.sell > 0
              : fields.minBuy != null &&
                fields.scale > 0 &&
                fields.floor != null &&
                fields.total > 0;
  const setField = (key, value) => {
    setFields({ ...fields, [key]: value });
    setEditor(null);
    setHint(
      "Value selected. Review the preview, amount, wallets, and expiry before creating the order.",
    );
  };
  const chooseTab = (next) => {
    setTab(next);
    setFields({});
    setSteps([{ trigger: null, amount: null, dynamic: false }]);
    setSlot(null);
    setEditor(null);
    setEditingOrder(null);
    setView("form");
    setHint(
      `${labels[next]} opens with blank required fields. Expiry stays at ${expiry}.`,
    );
  };
  const flipSide = () => {
    const next = sell ? "buy" : "sell";
    if (next === "sell" && !canSell) {
      setHint(
        "Buy this token in the example first to try sell orders and strategies.",
      );
      return;
    }
    setSide(next);
    if (onSideChange) onSideChange(next);
    const nextTab = strategy
      ? next === "buy"
        ? "interval"
        : "counter"
      : tab === "ladder"
        ? "ladder"
        : "limit";
    chooseTab(nextTab);
  };
  const openEditor = (key, label, index = 0) => {
    setEditor({ key, label, index });
    setDraft("");
    setHint(
      key === "interval"
        ? "Choose an interval or enter 1m to 24h."
        : key === "count"
          ? `Choose ${tab === "ladder" ? "2–10" : "2–20"} orders per wallet.`
          : "Enter the value as you would reply to Cove. Cancel returns to the form.",
    );
  };
  const setStep = (index, key, value) => {
    setSteps(
      steps.map((step, i) =>
        i === index
          ? {
              ...step,
              [key]: value,
              ...(key === "trigger" && value.cap <= currentMcap
                ? { dynamic: false }
                : {}),
            }
          : step,
      ),
    );
    setEditor(null);
    setHint(
      "Trigger and amount are separate values. The preview above reflects this step.",
    );
  };
  const triggerFor = (raw, base = reference) => {
    const v = String(raw).trim();
    let target;
    if (/^[+-]?\d+(?:\.\d+)?%$/.test(v) || /^[+-]\d+(?:\.\d+)?$/.test(v))
      target = base * (1 + parseFloat(v) / 100);
    else if (/^\d+(?:\.\d+)?x$/i.test(v)) target = base * parseFloat(v);
    else target = parseNumber(v);
    return Number.isFinite(target) && target > 0 && target !== base
      ? { cap: target, label: v }
      : null;
  };
  const submitEditor = () => {
    const { key, index } = editor;
    if (key === "trigger") {
      const value = triggerFor(draft);
      if (!value) {
        setHint(
          "Enter a different positive market cap, a signed percentage, or a multiple: 800k, -20%, 2x.",
        );
        return;
      }
      setStep(index, "trigger", value);
      return;
    }
    if (key === "expiry" || key === "interval") {
      const n = minutes(draft);
      if (
        !Number.isFinite(n) ||
        n < 1 ||
        n > (key === "interval" ? 1440 : 43200)
      ) {
        setHint(
          key === "interval"
            ? "Interval must be between 1 minute and 24 hours."
            : "Expiry must be between 1 minute and 30 days.",
        );
        return;
      }
      if (key === "expiry") {
        setExpiry(draft.trim().toLowerCase());
        setEditor(null);
      } else setField(key, draft.trim().toLowerCase());
      return;
    }
    if (
      (key === "low" || key === "high") &&
      tab === "interval" &&
      /^(none|off)$/i.test(draft.trim())
    ) {
      setField(key, null);
      return;
    }
    if (
      (key === "minBuy" || key === "floor" || key === "dev") &&
      /^any$/i.test(draft.trim())
    ) {
      setField(key, 0);
      return;
    }
    const n = parseNumber(key === "trail" ? draft.replace("-", "") : draft);
    let okay = Number.isFinite(n) && n > 0;
    if (key === "count")
      okay = Number.isInteger(n) && n >= 2 && n <= (tab === "ladder" ? 10 : 20);
    if (key === "trail") okay = n >= 1 && n <= 99;
    if (
      key === "sell" ||
      key === "total" ||
      key === "dev" ||
      ((key === "amount" || key === "stepAmount") && sell)
    )
      okay = n >= (key === "dev" ? 0 : 1) && n <= 100;
    if (key === "scale") okay = Number.isInteger(n) && n >= 10 && n <= 500;
    if (key === "total") okay = okay && Number.isInteger(n);
    if (key === "minBuy") okay = n >= 0 && n <= 1000000;
    if (key === "floor") okay = Number.isInteger(n) && n >= 0;
    if (!okay) {
      setHint(
        key === "count"
          ? `Use a whole order count from 2 to ${tab === "ladder" ? 10 : 20}.`
          : key === "scale"
            ? "Use a whole Size percentage from 10 to 500."
            : "That value is outside this field's allowed range. Review the examples below the input.",
      );
      return;
    }
    if (key === "stepAmount") setStep(index, "amount", n);
    else setField(key, n);
  };
  const pickSlot = (index) => {
    const value = saved[scope]?.[index];
    if (
      slot === index &&
      value &&
      JSON.stringify(value) === JSON.stringify(snapshot())
    ) {
      setSlot(null);
      setHint("Preset deselected; current form values remain.");
      return;
    }
    setSlot(index);
    if (value) {
      setFields(copy(value.fields));
      const presetReference =
        value.basis === "entry" && sell ? currentMcap * 0.8 : currentMcap;
      setSteps(
        copy(value.steps).map((step) => ({
          ...step,
          trigger: step.trigger
            ? triggerFor(step.trigger.label, presetReference)
            : null,
        })),
      );
      setExpiry(value.expiry);
      setBasis(value.basis);
      setHint(
        `P${index + 1} recalled for this side and order type. Review it on this token.`,
      );
    } else
      setHint(
        `P${index + 1} is empty. Complete all required fields, then Save to P${index + 1}.`,
      );
  };
  const saveSlot = () => {
    setSaved({ ...saved, [scope]: { ...saved[scope], [slot]: snapshot() } });
    setHint(`Saved to P${slot + 1}. Saving a form does not place an order.`);
  };
  const reset = () => {
    if (onReset) {
      onReset();
      return;
    }
    setSide(initialSide);
    setTab(initialTab);
    setView(initialView);
    setFields({});
    setSteps([{ trigger: null, amount: null, dynamic: false }]);
    setExpiry("30d");
    setBasis("current");
    setEditor(null);
    setSlot(null);
    setSaved({});
    setLocalOrders([]);
    setSelected(null);
    setEditingOrder(null);
    setHint("Example reset. Required fields are blank again.");
  };
  const rungTargets = (values) =>
    Array.from(
      { length: values.count || 0 },
      (_, i) =>
        values.low + ((values.high - values.low) * i) / (values.count - 1),
    );
  const create = () => {
    if (sell && !canSell) {
      setHint(
        "There is no holding to sell. Return to Market and make an example purchase first.",
      );
      return;
    }
    if (!ready) {
      setHint(
        validRange
          ? "Set every required field before placing this example order."
          : "Min mcap must be below Max mcap.",
      );
      return;
    }
    const runningCounter =
      tab === "counter" &&
      orders.find(
        (order) =>
          order.tab === "counter" &&
          order.status === "Active" &&
          order.id !== editingOrder,
      );
    if (runningCounter) {
      setSelected(runningCounter.id);
      setView("details");
      setHint(
        "A Counter Sell is already active for this token. Edit or cancel it before creating another.",
      );
      return;
    }
    const id = editingOrder || Math.max(0, ...orders.map((o) => o.id)) + 1;
    const item = {
      id,
      ...snapshot(),
      status: "Active",
      symbol: tokenSymbol,
      chain: tokenChain,
      address: tokenAddress,
      wallet: editingOrder
        ? orders.find((order) => order.id === editingOrder).wallet
        : wallet,
      mcap: currentMcap,
    };
    const placed =
      tab === "limit" && !editingOrder
        ? steps.map((step, i) => ({ ...item, id: id + i, steps: [copy(step)] }))
        : [item];
    updateOrders(
      editingOrder
        ? orders.map((o) => (o.id === id ? item : o))
        : [...orders, ...placed],
    );
    setReceiptGroup(item);
    setSelected(id);
    setEditingOrder(null);
    setView("receipt");
    setHint(
      "Order armed in this example. Placement does not mean a trade has filled. You can inspect, edit, or cancel it.",
    );
  };
  const beginEdit = (order) => {
    setTab(order.tab);
    setSide(order.side);
    if (onSideChange) onSideChange(order.side);
    setFields(copy(order.fields));
    setSteps(copy(order.steps));
    setExpiry(order.expiry);
    setBasis(order.basis);
    setEditingOrder(order.id);
    setView("form");
    setEditor(null);
    setSlot(null);
    setHint(
      "Editing this example order. Save changes explicitly; Back leaves the active order unchanged.",
    );
  };
  const describe = (order) =>
    order.tab === "limit"
      ? `${order.side === "buy" ? "Limit buy" : order.steps[0].trigger?.cap > order.mcap ? "Take profit" : "Stop loss"}`
      : labels[order.tab];
  const headline = (order) =>
    order.tab === "limit"
      ? order.steps.length > 1
        ? `${order.steps.length} Limit ${order.side} orders created on $${order.symbol}`
        : `${describe(order)} armed`
      : order.tab === "dev"
        ? `Dev Sell is Live · $${order.symbol}`
        : order.tab === "trailing"
          ? "Trailing stop armed"
          : order.tab === "counter"
            ? "Counter Sell is Live"
            : order.tab === "interval"
              ? "Time Interval DCA placed"
              : `DCA: ${order.fields.count} ${order.side} orders placed`;
  const formTitle =
    tab === "limit"
      ? "Limit order"
      : tab === "ladder"
        ? `DCA · ${sell ? "Sell" : "Buy"} ladder`
        : tab === "interval"
          ? `Time Interval DCA · ${sell ? "Sell" : "Buy"} ladder`
          : labels[tab];
  const summary = (order) => (
    <div>
      {order.tab === "limit" ? (
        order.steps.map((s, i) => (
          <p key={i}>
            {order.steps.length > 1 ? `${i + 1}. ` : ""}
            {order.side === "buy" ? "Buy" : "Sell"}{" "}
            <b>{order.side === "buy" ? usd(s.amount) : `${s.amount}%`}</b> of{" "}
            <span className="cove-demo-link">${order.symbol}</span>
            <br />@ <b>{cap(s.trigger.cap)} MC</b>
            {s.dynamic && <span> · Dynamic</span>}
          </p>
        ))
      ) : order.tab === "trailing" ? (
        <p>
          Trailing: <b>-{order.fields.trail}%</b>
          <br />
          Sell total: <b>{order.fields.sell}%</b>
        </p>
      ) : order.tab === "dev" ? (
        <p>
          Dev sells:{" "}
          <b>{order.fields.dev === 0 ? "Any" : `${order.fields.dev}%`}</b>
          <br />
          Sell: <b>{order.fields.sell}%</b>
        </p>
      ) : order.tab === "counter" ? (
        <p>
          Sell into buys min:{" "}
          <b>{order.fields.minBuy === 0 ? "Any" : usd(order.fields.minBuy)}</b>
          <br />
          Size relative to trigger: <b>{order.fields.scale}%</b>
          <br />
          Mcap Floor:{" "}
          <b>{order.fields.floor === 0 ? "Any" : cap(order.fields.floor)}</b>
          <br />
          Total sell amount: <b>{order.fields.total}%</b>
        </p>
      ) : (
        <div>
          <p>
            Orders: <b>{order.fields.count}</b>
            <br />
            Total {order.side === "buy" ? "spend" : "sell"}:{" "}
            <b>
              {order.side === "buy"
                ? usd(order.fields.amount)
                : `${order.fields.amount}%`}
            </b>
            {order.tab === "interval" && (
              <span>
                <br />
                Interval: <b>{order.fields.interval}</b>
                <br />
                Min mcap: {order.fields.low ? cap(order.fields.low) : "none"}
                <br />
                Max mcap: {order.fields.high ? cap(order.fields.high) : "none"}
              </span>
            )}
          </p>
          {order.tab === "ladder" &&
            rungTargets(order.fields).map((target, i) => (
              <div key={i}>
                #{i + 1} · {cap(target)} ·{" "}
                {order.side === "buy"
                  ? usd(order.fields.amount / order.fields.count)
                  : `${Number((order.fields.amount / order.fields.count).toFixed(2))}%`}
              </div>
            ))}
        </div>
      )}
    </div>
  );
  const showValue = (key, value) =>
    value == null
      ? key === "count"
        ? "set #"
        : key === "interval"
          ? "set"
          : ["low", "high", "minBuy", "floor"].includes(key)
            ? "set $"
            : "set %"
      : key === "interval" || key === "count"
        ? String(value)
        : ["dev", "minBuy", "floor"].includes(key) && value === 0
          ? "Any"
          : ["low", "high", "floor"].includes(key)
            ? cap(value)
            : key === "minBuy" || (key === "amount" && !sell)
              ? usd(value)
              : `${key === "trail" ? "-" : ""}${value}%`;
  const fieldRow = (key, label, picks = []) => (
    <div>
      <DemoRow>
        <DemoButton onClick={() => openEditor(key, label)}>
          ✏️ {label}: {showValue(key, fields[key])}
        </DemoButton>
      </DemoRow>
      {picks.length > 0 && (
        <DemoRow>
          {picks.map((value) => (
            <DemoButton
              key={value}
              pressed={fields[key] === value}
              onClick={() => setField(key, value)}
            >
              {showValue(key, value)}
            </DemoButton>
          ))}
        </DemoRow>
      )}
    </div>
  );
  const entryHint =
    editor?.key === "trigger"
      ? "Examples: 800k, -20%, +100%, 2x"
      : editor?.key === "expiry"
        ? "1m to 30d. Examples: 30m, 12h, 7d."
        : editor?.key === "interval"
          ? "1m to 24h. Examples: 5m, 1h."
          : editor?.key === "count"
            ? `Whole number from 2 to ${tab === "ladder" ? 10 : 20}.`
            : ["low", "high"].includes(editor?.key)
              ? `Examples: 250k, 1.5m.${tab === "interval" ? " Enter none to clear this optional bound." : ""}`
              : editor?.key === "scale"
                ? "Whole percentage from 10 to 500."
                : ["floor", "minBuy", "dev"].includes(editor?.key)
                  ? "Enter a value or any."
                  : "Enter a positive USD amount or a percentage for Selling.";
  const cta = editingOrder
    ? "Save changes"
    : tab === "limit"
      ? !sell && steps.length === 1 && steps[0].trigger?.cap > currentMcap
        ? "Create breakout buy"
        : "Create limit order"
      : tab === "dev" || tab === "trailing"
        ? "Place order"
        : tab === "counter"
          ? "Create Counter"
          : fields.count && fields.amount
            ? `Place ${tab === "ladder" && sell ? "up to " : ""}${fields.count} ${side} orders · ${sell ? `${fields.amount}%` : usd(fields.amount)}`
            : `Place ${side} orders`;
  const market = () => {
    if (onMarket) onMarket();
    else
      setHint("Open the token-panel guide to return to its market controls.");
  };
  return (
    <DemoFrame
      title={
        view === "orders"
          ? "Manage orders"
          : strategy
            ? "Build a strategy"
            : "Build a limit order"
      }
      paper={paper}
      onReset={reset}
      hint={hint}
      caption="Interactive example, one wallet. Market data, fills and active orders are illustrative; nothing is submitted."
    >
      {view === "orders" && (
        <div>
          <div className="cove-demo-message">
            <p>
              📈 <b>Active Orders · ${tokenSymbol}</b>
            </p>
            <p>
              {orders.filter((o) => o.status === "Active").length} active ·{" "}
              {wallet}
            </p>
          </div>
          {orders.length ? (
            orders.map((order) => (
              <DemoRow key={order.id}>
                <DemoButton
                  onClick={() => {
                    setSelected(order.id);
                    setView("details");
                    setHint(
                      "Inspect this order. Closing the panel will not cancel it.",
                    );
                  }}
                >
                  {describe(order)} · {order.status} · #{order.id}
                </DemoButton>
              </DemoRow>
            ))
          ) : (
            <div className="cove-demo-message">
              No active orders in this example yet.
            </div>
          )}
          <DemoRow>
            <DemoButton onClick={market}>⬅ Market</DemoButton>
          </DemoRow>
        </div>
      )}
      {(view === "receipt" || view === "details" || view === "cancel") &&
        currentOrder && (
          <div>
            <div className="cove-demo-message cove-demo-receipt">
              <p className="cove-demo-receipt-title">
                <b>
                  {view === "receipt"
                    ? `✓ ${headline(currentOrder)}`
                    : `${describe(currentOrder)} · ${currentOrder.status}`}
                </b>
              </p>
              <p>
                <span className="cove-demo-link">${currentOrder.symbol}</span> ·{" "}
                {currentOrder.chain}
                <br />
                From: <b>{currentOrder.wallet}</b>
              </p>
              {summary(currentOrder)}
              <p>
                Expiry: <b>{currentOrder.expiry}</b>
                <br />
                <i>/orders · manage your active orders</i>
              </p>
              {view === "cancel" && (
                <p>
                  <b>Cancel this {describe(currentOrder)}?</b>
                  <br />
                  This stops future attempts. Completed fills are not reversed.
                </p>
              )}
            </div>
            {view === "cancel" ? (
              <DemoRow>
                <DemoButton
                  tone="sell"
                  onClick={() => {
                    updateOrders(
                      orders.map((o) =>
                        o.id === selected ? { ...o, status: "Cancelled" } : o,
                      ),
                    );
                    setView("details");
                    setHint(
                      "This example order is cancelled. Other orders remain active.",
                    );
                  }}
                >
                  Confirm cancellation
                </DemoButton>
                <DemoButton onClick={() => setView("details")}>Back</DemoButton>
              </DemoRow>
            ) : (
              <div>
                {view === "receipt" && (
                  <DemoRow>
                    <DemoButton onClick={() => setView("details")}>
                      View details
                    </DemoButton>
                  </DemoRow>
                )}
                {view === "details" && currentOrder.status === "Active" && (
                  <DemoRow>
                    {currentOrder.tab !== "interval" &&
                      currentOrder.tab !== "ladder" && (
                        <DemoButton onClick={() => beginEdit(currentOrder)}>
                          {currentOrder.tab === "counter"
                            ? "Edit Counter"
                            : "Edit"}
                        </DemoButton>
                      )}
                    <DemoButton
                      onClick={() => {
                        setView("cancel");
                        setHint(
                          "Review the cancellation scope before confirming.",
                        );
                      }}
                    >
                      {currentOrder.tab === "counter"
                        ? "Cancel Counter"
                        : currentOrder.tab === "ladder"
                          ? "Cancel DCA group"
                          : "Cancel order"}
                    </DemoButton>
                  </DemoRow>
                )}
                <DemoRow>
                  <DemoButton
                    onClick={() => {
                      setView("orders");
                      setHint(
                        "Active Orders shows the example orders you have created.",
                      );
                    }}
                  >
                    📈 Active Orders
                  </DemoButton>
                  <DemoButton onClick={market}>⬅ Market</DemoButton>
                </DemoRow>
              </div>
            )}
          </div>
        )}
      {view === "form" && (
        <div>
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
            <p>
              📈 <b>{formTitle}</b>
            </p>
            {tab === "limit" ? (
              steps.map((step, i) => (
                <p key={i}>
                  {i + 1}. {sell ? "Sell" : "Buy"} ·{" "}
                  <i>{step.trigger ? cap(step.trigger.cap) : "set trigger"}</i>{" "}
                  ·{" "}
                  <i>
                    {step.amount
                      ? sell
                        ? `${step.amount}%`
                        : usd(step.amount)
                      : "set amount"}
                  </i>
                </p>
              ))
            ) : ready ? (
              summary({
                side,
                tab,
                fields,
                steps,
                symbol: tokenSymbol,
                mcap: currentMcap,
              })
            ) : (
              <p>
                <i>
                  {tab === "dev"
                    ? "Set both values below to preview the order."
                    : tab === "counter"
                      ? "Set all four values below to preview the order."
                      : tab === "trailing"
                        ? "Set the trail and sell size below."
                        : tab === "interval"
                          ? "Set the number of orders, interval, and total amount. Mcap bounds are optional."
                          : "Set the mcap range, number of orders, and total amount to preview the ladder."}
                </i>
              </p>
            )}
            {tab === "counter" && (
              <p>
                When another trader buys, sell relative to their buy. Total sell
                amount limits the whole strategy.
              </p>
            )}
            <p>
              💵 <b>{usd(buyingPower)}</b> · 👛 {wallet}
              <br />
              <span className="cove-demo-subtle">Slippage (20%)</span>
            </p>
          </div>
          <DemoRow>
            <DemoButton tone={sell ? "sell" : "buy"} onClick={flipSide}>
              ↔ {sell ? "Selling" : "Buying"}
            </DemoButton>
            <DemoButton
              onClick={() =>
                setHint(
                  "Market data refreshed. This example keeps its reference MC fixed.",
                )
              }
            >
              🔄 Refresh
            </DemoButton>
            <DemoButton
              onClick={() =>
                setHint(
                  "Chart opens the provider selected in your Trade Panel settings.",
                )
              }
            >
              📊 Chart
            </DemoButton>
          </DemoRow>
          <DemoRow>
            {typeTabs.map((type) => (
              <DemoButton
                key={type}
                pressed={tab === type}
                onClick={() => chooseTab(type)}
              >
                {labels[type]}
              </DemoButton>
            ))}
          </DemoRow>
          <DemoRow>
            {[0, 1, 2].map((i) => (
              <DemoButton
                key={i}
                pressed={slot === i}
                onClick={() => pickSlot(i)}
              >
                P{i + 1}
                {saved[scope]?.[i] ? " · ✓" : ""}
              </DemoButton>
            ))}
          </DemoRow>
          {tab === "limit" &&
            steps.map((step, index) => (
              <div key={index}>
                {steps.length > 1 && (
                  <div className="cove-demo-step-heading">Step {index + 1}</div>
                )}
                <DemoRow>
                  <DemoButton
                    onClick={() => {
                      if (!sell) {
                        setHint(
                          "Limit buys always trigger from the current MC.",
                        );
                        return;
                      }
                      setBasis(basis === "current" ? "entry" : "current");
                      setHint(
                        "Percentage shortcuts now use the displayed reference. This example's entry MC is 80% of its current MC.",
                      );
                    }}
                  >
                    From {basis === "entry" && sell ? "entry" : "current"} MC
                  </DemoButton>
                </DemoRow>
                <DemoRow>
                  {(sell ? [50, 100, 400, 900] : [20, 50, 75, 100]).map((n) => (
                    <DemoButton
                      key={n}
                      pressed={step.trigger?.cap === reference * (1 + n / 100)}
                      onClick={() =>
                        setStep(index, "trigger", {
                          cap: reference * (1 + n / 100),
                          label: `+${n}%`,
                        })
                      }
                    >
                      <span className="cove-demo-up">↑</span>
                      {sell ? `${1 + n / 100}x` : `${n}%`}
                    </DemoButton>
                  ))}
                </DemoRow>
                <DemoRow>
                  {[-20, -50, -75].map((n) => (
                    <DemoButton
                      key={n}
                      pressed={step.trigger?.cap === reference * (1 + n / 100)}
                      onClick={() =>
                        setStep(index, "trigger", {
                          cap: reference * (1 + n / 100),
                          label: `${n}%`,
                        })
                      }
                    >
                      <span className="cove-demo-down">↓</span>
                      {Math.abs(n)}%
                    </DemoButton>
                  ))}
                  <DemoButton
                    onClick={() =>
                      openEditor(
                        "trigger",
                        "Trigger: MC, % change, or multiple",
                        index,
                      )
                    }
                  >
                    custom
                  </DemoButton>
                </DemoRow>
                <DemoRow>
                  <DemoButton
                    onClick={() =>
                      openEditor(
                        "stepAmount",
                        sell ? "Sell amount" : "Buy amount in USD",
                        index,
                      )
                    }
                  >
                    {sell ? "sell" : "buy"} amount
                    {step.amount
                      ? `: ${sell ? `${step.amount}%` : usd(step.amount)}`
                      : ""}
                  </DemoButton>
                </DemoRow>
                <DemoRow>
                  {(sell ? [20, 50, 100] : [200, 500, 1000]).map((n) => (
                    <DemoButton
                      key={n}
                      pressed={step.amount === n}
                      onClick={() => setStep(index, "amount", n)}
                    >
                      {sell ? `${n}%` : usd(n)}
                    </DemoButton>
                  ))}
                  <DemoButton
                    onClick={() =>
                      openEditor(
                        "stepAmount",
                        sell ? "Sell percentage" : "Buy amount in USD",
                        index,
                      )
                    }
                  >
                    custom
                  </DemoButton>
                </DemoRow>
                {sell && step.trigger?.cap > currentMcap && (
                  <DemoRow>
                    {[false, true].map((dynamic) => (
                      <DemoButton
                        key={String(dynamic)}
                        pressed={step.dynamic === dynamic}
                        onClick={() => {
                          setStep(index, "dynamic", dynamic);
                          setHint(
                            dynamic
                              ? "Dynamic sells behind the target through a plan, retrying remaining size. The target is not a promised fill price."
                              : "Market attempts the sell when the target triggers.",
                          );
                        }}
                      >
                        {dynamic ? "Dynamic" : "Market"}
                      </DemoButton>
                    ))}
                  </DemoRow>
                )}
                {steps.length > 1 && (
                  <DemoRow>
                    <DemoButton
                      onClick={() => {
                        setSteps(steps.filter((_, i) => i !== index));
                        setEditor(null);
                      }}
                    >
                      Delete step
                    </DemoButton>
                  </DemoRow>
                )}
              </div>
            ))}
          {(tab === "ladder" || tab === "interval") && (
            <div>
              {fieldRow("low", "Min mcap", [250000, 500000, 1000000, 5000000])}
              {fieldRow("high", "Max mcap", [250000, 500000, 1000000, 5000000])}
              {fieldRow("count", "Order count")}
              {tab === "interval" && fieldRow("interval", "Interval")}
              <DemoRow>
                <DemoButton
                  onClick={() =>
                    openEditor("amount", sell ? "Sell amount" : "Buy amount")
                  }
                >
                  {sell ? "Sell" : "Buy"} amount
                  {fields.amount
                    ? `: ${sell ? `${fields.amount}%` : usd(fields.amount)}`
                    : ""}
                </DemoButton>
              </DemoRow>
              <DemoRow>
                {(sell ? [20, 50, 100] : [200, 500, 1000]).map((n) => (
                  <DemoButton
                    key={n}
                    pressed={fields.amount === n}
                    onClick={() => setField("amount", n)}
                  >
                    {sell ? `${n}%` : usd(n)}
                  </DemoButton>
                ))}
                <DemoButton
                  onClick={() =>
                    openEditor(
                      "amount",
                      sell ? "Sell percentage" : "Buy amount in USD",
                    )
                  }
                >
                  custom
                </DemoButton>
              </DemoRow>
            </div>
          )}
          {tab === "trailing" && (
            <div>
              {fieldRow("trail", "Trailing", [10, 20, 30, 40, 50])}
              {fieldRow("sell", "Sell total", [20, 50, 100])}
            </div>
          )}
          {tab === "dev" && (
            <div>
              {fieldRow("dev", "Dev sells", [0, 25, 50, 75, 100])}
              {fieldRow("sell", "Sell", [20, 50, 100])}
            </div>
          )}
          {tab === "counter" && (
            <div>
              {fieldRow(
                "minBuy",
                "Trigger — Sell into buys min",
                [0, 50, 100, 250],
              )}
              {fieldRow(
                "scale",
                "Size — relative to trigger",
                [20, 50, 75, 100],
              )}
              {fieldRow(
                "floor",
                "Mcap Floor — No sells below",
                [0, 250000, 500000, 1000000],
              )}
              {fieldRow("total", "Total sell amount", [20, 50, 75, 100])}
            </div>
          )}
          <DemoRow>
            <DemoButton onClick={() => openEditor("expiry", "Expiry")}>
              Expiry: {expiry}
            </DemoButton>
            {tab === "limit" && steps.length < 3 && (
              <DemoButton
                onClick={() => {
                  setSteps([
                    ...steps,
                    { trigger: null, amount: null, dynamic: false },
                  ]);
                  setEditor(null);
                  setHint(
                    "Another step added. Fill its own trigger and amount before creating the group.",
                  );
                }}
              >
                ＋ Add step
              </DemoButton>
            )}
          </DemoRow>
          {editor?.key === "count" && (
            <div className="cove-demo-picker">
              <div className="cove-demo-message">
                Choose the number of orders per wallet.
              </div>
              {Array.from(
                { length: Math.ceil((tab === "ladder" ? 9 : 19) / 5) },
                (_, row) => (
                  <DemoRow key={row}>
                    {Array.from(
                      {
                        length: Math.min(
                          5,
                          (tab === "ladder" ? 9 : 19) - row * 5,
                        ),
                      },
                      (_, col) => row * 5 + col + 2,
                    ).map((n) => (
                      <DemoButton key={n} onClick={() => setField("count", n)}>
                        {n}
                      </DemoButton>
                    ))}
                  </DemoRow>
                ),
              )}
              <DemoRow>
                <DemoButton onClick={() => setEditor(null)}>Back</DemoButton>
              </DemoRow>
            </div>
          )}
          {editor?.key === "interval" && (
            <div className="cove-demo-picker">
              <div className="cove-demo-message">Choose an interval.</div>
              <DemoRow>
                {["1m", "5m", "15m"].map((v) => (
                  <DemoButton key={v} onClick={() => setField("interval", v)}>
                    {v}
                  </DemoButton>
                ))}
              </DemoRow>
              <DemoRow>
                {["1h", "4h", "24h"].map((v) => (
                  <DemoButton key={v} onClick={() => setField("interval", v)}>
                    {v}
                  </DemoButton>
                ))}
              </DemoRow>
            </div>
          )}
          {editor && editor.key !== "count" && (
            <DemoInput
              label={editor.label}
              value={draft}
              onChange={setDraft}
              onSubmit={submitEditor}
              onCancel={() => setEditor(null)}
              note={entryHint}
            />
          )}
          <DemoRow>
            {slot !== null && ready && (
              <DemoButton tone="blue" onClick={saveSlot}>
                Save to P{slot + 1}
              </DemoButton>
            )}
            <DemoButton
              tone={tab === "counter" ? "buy" : sell ? "sell" : "buy"}
              onClick={create}
            >
              {cta}
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton onClick={market}>⬅ Market</DemoButton>
            <DemoButton
              onClick={() => {
                setView("orders");
                setHint(
                  "Your example orders stay active when you leave or close a panel.",
                );
              }}
            >
              📈 Active Orders
            </DemoButton>
            <DemoButton onClick={() => (onClose ? onClose() : market())}>
              ✖ Close
            </DemoButton>
          </DemoRow>
        </div>
      )}
    </DemoFrame>
  );
};
