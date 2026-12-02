import {
  DemoButton,
  DemoRow,
  DemoToggle,
  DemoFrame,
  DemoInput,
} from "/snippets/demo-ui.jsx";

export const SettingsDemo = ({ initial = "hub" }) => {
  const [screen, setScreen] = useState(initial);
  const [state, setState] = useState({
    buyConfirm: false,
    sellConfirm: false,
    maxBuy: false,
    alwaysBuy: true,
    wallets: false,
    totalPnl: true,
    miniApp: true,
    capital: false,
    monitor: false,
    mode: "Recent",
    chart: "Defined",
    lastUsed: false,
    sellLinks: false,
    confirmSellLinks: true,
    supplyPercent: false,
    pnlDisplay: "$ change",
    autoAlerts: true,
    perpsOn: true,
    liqAlerts: "All",
    perpsInput: "Size",
  });
  const [presetTypes, setPresetTypes] = useState([
    true,
    true,
    true,
    true,
    true,
    true,
  ]);
  const [buyAmounts, setBuyAmounts] = useState([50, 100, 250, 500, 1000]);
  const [sellAmounts, setSellAmounts] = useState([25, 50, 75, 100]);
  const [perpsPresetType, setPerpsPresetType] = useState("Order Size");
  const [perpsPresets, setPerpsPresets] = useState({
    Margin: [50, 100, 250, 500],
    "Order Size": [100, 500, 1000, 5000],
  });
  const [perpsPresetEdit, setPerpsPresetEdit] = useState(null);
  const [edit, setEdit] = useState(null);
  const [draft, setDraft] = useState("");
  const [hint, setHint] = useState(
    initial === "hub"
      ? "Explore Trade Panel, Positions Panel, Auto alerts, Perps, Amounts, Presets, and Monitor."
      : "Try a switch. The message and button change together; each setting has a separate effect.",
  );
  const toggle = (key, text) => {
    setState({ ...state, [key]: !state[key] });
    setHint(text);
  };
  const go = (name, text) => {
    setScreen(name);
    setEdit(null);
    setHint(text);
  };
  const indicator = (on) => (on ? "🟢" : "⚪");
  const reset = () => {
    setScreen(initial);
    setState({
      buyConfirm: false,
      sellConfirm: false,
      maxBuy: false,
      alwaysBuy: true,
      wallets: false,
      totalPnl: true,
      miniApp: true,
      capital: false,
      monitor: false,
      mode: "Recent",
      chart: "Defined",
      lastUsed: false,
      sellLinks: false,
      confirmSellLinks: true,
      supplyPercent: false,
      pnlDisplay: "$ change",
      autoAlerts: true,
      perpsOn: true,
      liqAlerts: "All",
      perpsInput: "Size",
    });
    setPresetTypes([true, true, true, true, true, true]);
    setBuyAmounts([50, 100, 250, 500, 1000]);
    setSellAmounts([25, 50, 75, 100]);
    setPerpsPresetType("Order Size");
    setPerpsPresets({
      Margin: [50, 100, 250, 500],
      "Order Size": [100, 500, 1000, 5000],
    });
    setPerpsPresetEdit(null);
    setEdit(null);
    setDraft("");
    setHint(
      "Example settings restored. Your real Cove settings have not been changed.",
    );
  };
  const submitAmount = () => {
    const value = Number(draft.replace(/[$%\s]/g, ""));
    if (
      !Number.isFinite(value) ||
      value <= 0 ||
      (screen === "sell" && value > 100)
    ) {
      setHint(
        screen === "sell"
          ? "Use a percentage greater than 0 and no more than 100."
          : "Use a positive USD amount.",
      );
      return;
    }
    if (screen === "buy")
      setBuyAmounts(buyAmounts.map((n, i) => (i === edit ? value : n)));
    else setSellAmounts(sellAmounts.map((n, i) => (i === edit ? value : n)));
    setEdit(null);
    setHint(
      "Amount updated. This edits a one-tap button; a P1–P3 preset stores an entire order form.",
    );
  };
  return (
    <DemoFrame
      title={
        initial === "hub" ? "Explore Settings" : "Customize the trade panel"
      }
      onReset={reset}
      hint={hint}
      caption="Interactive example with sample saved settings. Your real settings are unchanged."
    >
      {screen === "hub" && (
        <div>
          <div className="cove-demo-message">
            <p>
              ⚙️ <b>Settings</b>
            </p>
            <p className="cove-demo-subtle">
              🌐 marks a setting that applies to your whole account. Everything
              else follows your profile Main.
            </p>
            <p>
              🚧 <b>Trading guardrails</b>
              <br />
              🟢 Impact check
              <br />
              🟢 Liq protection
              <br />
              Slippage: <b>20%</b>
            </p>
            <p>
              📊 <b>Trade Panel</b>
              <br />
              {indicator(state.buyConfirm)} Buy confirm
              <br />
              {indicator(state.sellConfirm)} Sell confirm
              <br />
              {indicator(state.alwaysBuy)} Always open on Buy
              <br />
              {indicator(state.wallets)} Show wallets on panel
            </p>
            <p>
              ⚡ <b>Presets</b>
              <br />
              {indicator(presetTypes.some(Boolean))} Order preset rows
              <br />
              {indicator(state.lastUsed)} Last used values
            </p>
            <p>
              💼 <b>Positions Panel</b>
              <br />
              {indicator(state.sellLinks)} Sell 100% links
              <br />
              24h PnL display: <b>{state.pnlDisplay}</b>
            </p>
            <p>
              🔔 <b>Auto alerts</b> · {state.autoAlerts ? "🟢 On" : "🔴 Off"}
              <br />
              📈 <b>Perps</b> · {state.perpsOn ? "On" : "Off"}
            </p>
          </div>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint(
                  "Trading guardrails holds slippage, scanner warnings, liquidity protection, impact checks, and gas surplus. Its guide explains their execution effects.",
                )
              }
            >
              🚧 Trading guardrails
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                go(
                  "trade",
                  "Trade Panel groups confirmations, panel behaviour, display, and links.",
                )
              }
            >
              📊 Trade Panel
            </DemoButton>
            <DemoButton
              onClick={() =>
                go(
                  "positions",
                  "Positions Panel controls sell links, supply display, and 24h PnL in On-chain and Perps views.",
                )
              }
            >
              💼 Positions Panel
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton onClick={() => setHint("Auto orders holds separate exit templates for Market buys and Limit & DCA fills.")}>
              💫 Auto orders
            </DemoButton>
            <DemoButton onClick={() => go("autoalerts", "Auto alerts controls targets created after eligible buys.")}>
              🔔 Auto alerts
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                go(
                  "amounts",
                  "Amounts changes quick Buy, Sell, Limit, and Sell-link values. It is separate from full-form presets.",
                )
              }
            >
              🔢 Amounts
            </DemoButton>
            <DemoButton
              onClick={() =>
                go(
                  "presets",
                  "Presets controls P1–P3 rows and Last used values. These settings follow your login; Paper has its own set.",
                )
              }
            >
              ⚡ Presets
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint(
                  "Autobuy controls buying when you paste a contract address. Review its amount and limits before turning it on.",
                )
              }
            >
              📬 Autobuy
            </DemoButton>
            <DemoButton
              onClick={() =>
                go(
                  "monitor",
                  "Monitor adds a token shortcut row above the normal market trading controls.",
                )
              }
            >
              🖥 Monitor
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint(
                  "Security & 2FA controls authentication, Trading lock and Receive transfers; Cove Wallets has the Devices tab.",
                )
              }
            >
              🛡 Security & 2FA
            </DemoButton>
            <DemoButton
              onClick={() =>
                setHint(
                  "Notifications controls Telegram updates and optional Pushover phone alerts.",
                )
              }
            >
              🔔 Notifications
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton onClick={() => go("perps", "Perps settings are visible only for accounts with Perps access.")}>
              📈 Perps
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint(
                  "Language changes the bot's interface language. These documentation examples use English.",
                )
              }
            >
              🌐 Language
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint("Start panel returns to the main Cove menu.")
              }
            >
              ⬅ Start panel
            </DemoButton>
            <DemoButton onClick={reset}>✖ Close</DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "trade" && (
        <div>
          <div className="cove-demo-message">
            <p>
              📊 <b>Settings › Trade Panel</b>
            </p>
            <p>
              <b>Confirmations</b>
              <br />
              {indicator(state.buyConfirm)} Buy confirm · Review buys before
              sending.
              <br />
              {indicator(state.sellConfirm)} Sell confirm · Review sells before
              sending.
              <br />
              {indicator(state.maxBuy)} Max buy button · Always asks first.
            </p>
            <p>
              <b>Panel behaviour</b>
              <br />
              {indicator(state.alwaysBuy)} Always open on Buy
              <br />
              {indicator(state.wallets)} Show wallets on panel
            </p>
            <p>
              <b>Display & links</b>
              <br />
              {indicator(state.totalPnl)} Total PnL per token
              <br />
              💲 Capital Display:{" "}
              <b>
                {state.capital
                  ? "Capital at Risk / Profit Taken"
                  : "Cost / Sold"}
              </b>
              <br />
              📊 Chart button: <b>{state.chart}</b>
            </p>
          </div>
          <DemoRow>
            <DemoButton
              onClick={() =>
                toggle(
                  "capital",
                  state.capital
                    ? "Cost / Sold displays the separate cost and sold values."
                    : "Capital at Risk / Profit Taken changes the displayed summary. It does not change any trade.",
                )
              }
            >
              💲 Capital Display
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoToggle
              checked={state.buyConfirm}
              label="Buy confirm"
              onClick={() =>
                toggle(
                  "buyConfirm",
                  state.buyConfirm
                    ? "Buy confirm is off. Choosing a market amount can submit a buy immediately."
                    : "Buy confirm is on. Normal market buys get a review before submission.",
                )
              }
            />
            <DemoToggle
              checked={state.sellConfirm}
              label="Sell confirm"
              onClick={() =>
                toggle(
                  "sellConfirm",
                  state.sellConfirm
                    ? "Sell confirm is off. Choosing a sell percentage can submit immediately."
                    : "Sell confirm is on. Normal market sells get a review before submission.",
                )
              }
            />
          </DemoRow>
          <DemoRow>
            <DemoToggle
              checked={state.totalPnl}
              label="Total PnL per token"
              onClick={() =>
                toggle(
                  "totalPnl",
                  "Total PnL can include earlier trades in the displayed result. It does not change the underlying trades.",
                )
              }
            />
            <DemoToggle
              checked={state.alwaysBuy}
              label="Always open on Buy"
              onClick={() =>
                toggle(
                  "alwaysBuy",
                  state.alwaysBuy
                    ? "A held token may open on Selling when this is off."
                    : "Token panels open on Buying and stay there after a buy.",
                )
              }
            />
          </DemoRow>
          <DemoRow>
            <DemoToggle
              checked={state.wallets}
              label="Show wallets on panel"
              onClick={() =>
                toggle(
                  "wallets",
                  state.wallets
                    ? "Wallet rows are nested. This changes their display, not which wallets trade."
                    : "Wallet rows are shown on the panel. This changes their display, not which wallets trade.",
                )
              }
            />
            <DemoToggle
              checked={state.maxBuy}
              label="Max buy button"
              onClick={() =>
                toggle(
                  "maxBuy",
                  "Max buy uses full selected-wallet buying power and always asks for confirmation.",
                )
              }
            />
          </DemoRow>
          <DemoRow>
            <DemoToggle
              checked={state.miniApp}
              label="Show Mini App button"
              onClick={() =>
                toggle(
                  "miniApp",
                  state.miniApp
                    ? "The Manage Position shortcut is hidden."
                    : "The Manage Position shortcut is shown.",
                )
              }
            />
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint(
                  "Accounts Shown controls visible wallet rows. Trading-wallet selection is a separate control.",
                )
              }
            >
              👛 Accounts Shown
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint(
                  "Manual TP/SL basis chooses current market price or each wallet's average entry price for percentage targets. Auto TP/SL uses buy entry price.",
                )
              }
            >
              Manual TP/SL basis
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint(
                  "Extra links controls individual destinations such as DexScreener, Defined, GMGN, and X.",
                )
              }
            >
              🔗 Extra links
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() => {
                const next =
                  state.chart === "Defined"
                    ? "DexS"
                    : state.chart === "DexS"
                      ? "Off"
                      : "Defined";
                setState({ ...state, chart: next });
                setHint(
                  next === "Off"
                    ? "The Chart shortcut is hidden."
                    : `The Chart shortcut opens ${next}.`,
                );
              }}
            >
              📊 Chart button: {state.chart} ▾
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                go(
                  "hub",
                  "Back at Settings. Amounts, Presets, and Monitor have their own screens.",
                )
              }
            >
              ⬅ Settings
            </DemoButton>
            <DemoButton onClick={reset}>✖ Close</DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "amounts" && (
        <div>
          <div className="cove-demo-message">
            <p>
              🔢 <b>Settings › Amounts</b>
            </p>
            <p>
              Change Market and Limit buttons, trigger presets, and quick Sell
              links.
            </p>
          </div>
          <DemoRow>
            <DemoButton
              onClick={() =>
                go("buy", "Tap a slot, then enter its new USD amount.")
              }
            >
              Buy amounts
            </DemoButton>
            <DemoButton
              onClick={() =>
                go("sell", "Sell buttons use a percentage of the holding.")
              }
            >
              Sell amounts
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint(
                  "Limit amounts edits the three USD buy or percentage sell slots in the Limit builder.",
                )
              }
            >
              Limit amounts
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint(
                  "Limit trigger presets edits seven relative trigger slots for each side. The Limit Orders example lets you try them.",
                )
              }
            >
              Limit trigger presets
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() =>
                setHint(
                  "Sell link amounts changes quick Sell percentages in the token text. These are separate from the Market Sell buttons.",
                )
              }
            >
              Sell link amounts
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton onClick={() => go("hub", "Back at Settings.")}>
              ⬅ Settings
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {(screen === "buy" || screen === "sell") && (
        <div>
          <div className="cove-demo-message">
            <p>
              🔢 <b>Settings › Amounts</b>
            </p>
            <p>
              Editing:{" "}
              <b>
                {screen === "buy"
                  ? "Buy · USD amounts"
                  : "Sell · Percent amounts"}
              </b>
            </p>
            <p>Tap a preset below to change a one-tap trade amount.</p>
          </div>
          <DemoRow>
            {(screen === "buy" ? buyAmounts : sellAmounts).map((n, i) => (
              <DemoButton
                key={i}
                pressed={edit === i}
                onClick={() => {
                  setEdit(i);
                  setDraft(String(n));
                  setHint(
                    `Editing slot ${i + 1}. Enter a new ${screen === "buy" ? "USD amount" : "percentage"}.`,
                  );
                }}
              >
                {screen === "buy" ? `$${n.toLocaleString("en-US")}` : `${n}%`}
              </DemoButton>
            ))}
          </DemoRow>
          {edit !== null && (
            <DemoInput
              label={screen === "buy" ? "Buy amount in USD" : "Sell percentage"}
              value={draft}
              onChange={setDraft}
              onSubmit={submitAmount}
              onCancel={() => setEdit(null)}
            />
          )}
          <DemoRow>
            <DemoButton
              onClick={() => {
                if (screen === "buy") setBuyAmounts([50, 100, 250, 500, 1000]);
                else setSellAmounts([25, 50, 75, 100]);
                setEdit(null);
                setHint(
                  "The values for this list are reset. Other amount lists and full-form presets are separate.",
                );
              }}
            >
              Reset defaults
            </DemoButton>
            <DemoButton onClick={() => go("amounts", "Back at Amounts.")}>
              ⬅ Amounts
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "presets" && (
        <div>
          <div className="cove-demo-message">
            <p>
              ⚡ <b>Presets</b>
            </p>
            <p>
              Save up to 3 Presets (P1–P3) for each limit and strategy order
              type below.
            </p>
          </div>
          {[
            "Counter trade",
            "DCA interval",
            "DCA ladder",
            "Limit order",
            "Trailing SL",
            "Dev Sell",
          ].map((name, i) => (
            <DemoRow key={name}>
              <DemoToggle
                checked={presetTypes[i]}
                label={name}
                onClick={() => {
                  setPresetTypes(
                    presetTypes.map((on, j) => (i === j ? !on : on)),
                  );
                  setHint(
                    `${name}: its P1–P3 row is ${presetTypes[i] ? "hidden" : "shown"}. Hiding the row does not delete saved values.`,
                  );
                }}
              />
            </DemoRow>
          ))}
          <DemoRow>
            <DemoButton
              onClick={() =>
                go(
                  "last",
                  "Last used values is separate from saved P1–P3 forms.",
                )
              }
            >
              Last used values · {state.lastUsed ? "Active" : "Inactive"}
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton onClick={() => go("hub", "Back at Settings.")}>
              ⬅ Settings
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "last" && (
        <div>
          <div className="cove-demo-message">
            <p>
              ⚡ <b>Last used values</b>
            </p>
            <p>
              Every limit and strategy order opens with the values you last set,
              on every token.
            </p>
            <p>
              Values are saved as you enter them, once all of the order's fields
              are filled in. You don't have to place the order.
            </p>
          </div>
          <DemoRow>
            <DemoButton
              pressed={state.lastUsed}
              onClick={() => {
                setState({ ...state, lastUsed: true });
                setHint(
                  "Active: the last complete values are recalled across tokens. Check them before creating an order.",
                );
              }}
            >
              Active
            </DemoButton>
            <DemoButton
              pressed={!state.lastUsed}
              onClick={() => {
                setState({ ...state, lastUsed: false });
                setHint(
                  "Inactive: required fields start blank unless you recall P1–P3.",
                );
              }}
            >
              Inactive
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton onClick={() => go("presets", "Back at Presets.")}>
              ⬅ Presets
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "monitor" && (
        <div>
          <div className="cove-demo-message">
            <p>
              🖥 <b>Settings › Monitor</b>
            </p>
            <p>
              {indicator(state.monitor)} Monitor:{" "}
              <b>{state.monitor ? "On" : "Off"}</b>
              <br />
              Token list: <b>{state.mode}</b>
            </p>
            <p>Show up to six tokens above the normal market trade controls.</p>
            <p className="cove-demo-subtle">
              Positions follows the filters and sort order in /positions.
            </p>
          </div>
          <DemoRow>
            <DemoToggle
              checked={state.monitor}
              label={`Monitor · ${state.monitor ? "On" : "Off"}`}
              onClick={() =>
                toggle(
                  "monitor",
                  state.monitor
                    ? "The shortcut row is hidden. The selected token list is remembered."
                    : "The shortcut row appears on ordinary market panels, outside Limit, DCA, and Strategy.",
                )
              }
            />
          </DemoRow>
          <DemoRow>
            {["Recent", "Positions"].map((name) => (
              <DemoButton
                key={name}
                pressed={state.mode === name}
                onClick={() => {
                  setState({ ...state, mode: name });
                  setHint(
                    name === "Recent"
                      ? "Recent shows tokens you recently opened."
                      : "Positions shows held tokens, using your /positions filters and ordering.",
                  );
                }}
              >
                {name}
              </DemoButton>
            ))}
          </DemoRow>
          <DemoRow>
            <DemoButton onClick={() => go("hub", "Back at Settings.")}>
              ⬅ Settings
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "positions" && (
        <div>
          <div className="cove-demo-message">
            <p>💼 <b>Settings › Positions Panel</b></p>
            <p><b>Sell links</b><br />{indicator(state.sellLinks)} Sell 100% links<br />{indicator(state.confirmSellLinks)} Confirm sell links</p>
            <p><b>Display</b><br />{indicator(state.supplyPercent)} Show supply percent<br />24h PnL display: <b>{state.pnlDisplay}</b></p>
          </div>
          <DemoRow>
            <DemoToggle checked={state.sellLinks} label="Sell 100% links" onClick={() => toggle("sellLinks", "Position-list full-sell links change display; they do not sell until tapped.")} />
            <DemoToggle checked={state.confirmSellLinks} label="Confirm sell links" onClick={() => toggle("confirmSellLinks", "This controls the review step for position-list sell links.")} />
          </DemoRow>
          <DemoRow><DemoToggle checked={state.supplyPercent} label="Show supply percent" onClick={() => toggle("supplyPercent", "Supply percent is a display preference.")} /></DemoRow>
          <DemoRow><DemoButton onClick={() => go("pnlDisplay", "Choose how 24h PnL appears on Start and Positions.")}>24h PnL display · {state.pnlDisplay} ▾</DemoButton></DemoRow>
          <DemoRow><DemoButton onClick={() => go("hub", "Back at Settings.")}>⬅ Settings</DemoButton></DemoRow>
        </div>
      )}
      {screen === "pnlDisplay" && (
        <div>
          <div className="cove-demo-message"><p>↗️ <b>24h PnL display</b></p><p>Choose the format for On-chain and Perps on Start and Positions.</p></div>
          {["Off", "% change", "$ change", "% + $"].map((mode) => (
            <DemoRow key={mode}><DemoButton pressed={state.pnlDisplay === mode} onClick={() => { setState({ ...state, pnlDisplay: mode }); setHint(`${mode} selected. An unavailable figure still shows —.`); }}>{mode}</DemoButton></DemoRow>
          ))}
          <DemoRow><DemoButton onClick={() => go("positions", "Back at Positions Panel settings.")}>⬅ Positions Panel</DemoButton></DemoRow>
        </div>
      )}
      {screen === "autoalerts" && (
        <div>
          <div className="cove-demo-message"><p>🔔 <b>Settings › Auto alerts</b></p><p>{indicator(state.autoAlerts)} Auto alerts · <b>{state.autoAlerts ? "On" : "Off"}</b></p><p>Eligible buys can create notification targets. Existing token ladders are managed separately.</p></div>
          <DemoRow><DemoToggle checked={state.autoAlerts} label={`Auto alerts · ${state.autoAlerts ? "On" : "Off"}`} onClick={() => toggle("autoAlerts", "This changes future-buy auto-alert settings in the example.")} /></DemoRow>
          <DemoRow><DemoButton onClick={() => go("hub", "Back at Settings.")}>⬅ Settings</DemoButton></DemoRow>
        </div>
      )}
      {screen === "perps" && (
        <div>
          <div className="cove-demo-message">
            <p>📈 <b>Settings › Perps</b></p>
            <p>Trade stock and crypto perps on Lighter. Turn Perps off to hide it in this profile.</p>
            <p><b>Perps trading</b><br />{indicator(state.perpsOn)} Perps · {state.perpsOn ? "On" : "Off"}</p>
            {state.perpsOn && <p>Liquidation alerts · <b>{state.liqAlerts}</b><br />Amount presets<br />Order input: <b>{state.perpsInput}</b></p>}
            <p className="cove-demo-subtle">Margin = your collateral; Size = margin × leverage.</p>
          </div>
          <DemoRow><DemoToggle checked={state.perpsOn} label={`Perps · ${state.perpsOn ? "On" : "Off"}`} onClick={() => toggle("perpsOn", "In Cove, turning off Perps requires no positions, orders, balance or transfer in progress.")} /></DemoRow>
          {state.perpsOn && <>
            <DemoRow><DemoButton onClick={() => { const modes = ["All", "Urgent only", "Off"]; const next = modes[(modes.indexOf(state.liqAlerts) + 1) % modes.length]; setState({ ...state, liqAlerts: next }); setHint(next === "Off" ? "In Cove, turning warnings off asks for confirmation; fills and liquidations can still notify." : `Liquidation alerts: ${next}.`); }}>Liquidation alerts · {state.liqAlerts} ▾</DemoButton></DemoRow>
            <DemoRow><DemoButton onClick={() => go("perpsPresets", "Edit sample Long/Short quick amounts.")}>Amount presets</DemoButton></DemoRow>
            <DemoRow><DemoButton onClick={() => { const next = state.perpsInput === "Size" ? "Margin" : "Size"; setState({ ...state, perpsInput: next }); setHint(next === "Margin" ? "Margin buttons name collateral; the quote shows resulting size." : "Size buttons name position notional."); }}>Order input · {state.perpsInput} ▾</DemoButton></DemoRow>
          </>}
          <DemoRow><DemoButton onClick={() => go("hub", "Back at Settings.")}>⬅ Settings</DemoButton></DemoRow>
        </div>
      )}
      {screen === "perpsPresets" && (
        <div>
          <div className="cove-demo-message"><p>🔢 <b>Settings › Perps › Amount presets</b></p><p>The amounts on your Long / Short buttons. Tap a preset to change it.</p><p>Editing: <b>{perpsPresetType}</b></p></div>
          <DemoRow>{["Margin", "Order Size"].map((type) => <DemoButton key={type} pressed={perpsPresetType === type} onClick={() => { setPerpsPresetType(type); setPerpsPresetEdit(null); setHint(`${type} preset list selected.`); }}>{type}</DemoButton>)}</DemoRow>
          <DemoRow four>{perpsPresets[perpsPresetType].map((value, index) => <DemoButton key={index} onClick={() => { setPerpsPresetEdit(index); setDraft(String(value)); }}>${value}</DemoButton>)}</DemoRow>
          {perpsPresetEdit !== null && <DemoInput label={`Preset ${perpsPresetEdit + 1} in USD`} value={draft} onChange={setDraft} onCancel={() => setPerpsPresetEdit(null)} onSubmit={() => { const value = Number(draft.replace(/[$,\s]/g, "")); if (!Number.isFinite(value) || value < 1 || value > 99000) { setHint("Enter a USD amount from $1 to $99,000."); return; } setPerpsPresets({ ...perpsPresets, [perpsPresetType]: perpsPresets[perpsPresetType].map((old, i) => i === perpsPresetEdit ? value : old) }); setPerpsPresetEdit(null); setHint("Example preset updated. Review the real quote before trading."); }} />}
          <DemoRow><DemoButton onClick={() => { setPerpsPresets({ ...perpsPresets, [perpsPresetType]: perpsPresetType === "Margin" ? [50, 100, 250, 500] : [100, 500, 1000, 5000] }); setHint(`${perpsPresetType} example defaults restored.`); }}>Reset defaults</DemoButton></DemoRow>
          <DemoRow><DemoButton onClick={() => go("perps", "Back at Perps settings.")}>⬅ Perps settings</DemoButton></DemoRow>
        </div>
      )}
    </DemoFrame>
  );
};
