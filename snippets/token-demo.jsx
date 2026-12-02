import {
  DemoButton,
  DemoRow,
  DemoToggle,
  DemoFrame,
  DemoInput,
} from "/snippets/demo-ui.jsx";
import { OrderBuilderDemo } from "/snippets/order-builder-demo.jsx";
import { PriceAlertsDemo } from "/snippets/price-alerts-demo.jsx";

export const TokenPanelDemo = ({
  confirmInitially = false,
  initialHolding = 100,
  initialView = "market",
  initialTab = "limit",
  initialSide = "buy",
  seedOrders = false,
  profileName = "Main",
}) => {
  const samples = [
    {
      key: "bonk",
      symbol: "BONK",
      chain: "Solana",
      address: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
      mcap: 1000000,
    },
    {
      key: "degen",
      symbol: "DEGEN",
      chain: "Base",
      address: "0x4ed4e862860bed51a9570b96d89af5e1b0efefed",
      mcap: 1000000,
    },
    {
      key: "paxg",
      symbol: "PAXG",
      chain: "Ethereum",
      address: "0x45804880de22913dafe09f4980848ece6ecbaf78",
      mcap: 1000000,
    },
  ];
  const defaultAsset = {
    key: "stonk",
    symbol: "STONK",
    chain: "Solana",
    address: "6GmA…UNgx",
    mcap:
      initialView === "market" || initialView === "contract"
        ? 26800000
        : 1000000,
  };
  const [screen, setScreen] = useState(initialView);
  const [side, setSide] = useState(initialSide);
  const [asset, setAsset] = useState(defaultAsset);
  const [contract, setContract] = useState("");
  const [pendingAsset, setPendingAsset] = useState(null);
  const startingOrders = seedOrders
    ? [
        {
          id: 1,
          side: "buy",
          tab: "limit",
          fields: {},
          steps: [
            {
              trigger: { cap: 800000, label: "-20%" },
              amount: 200,
              dynamic: false,
            },
          ],
          expiry: "30d",
          basis: "current",
          status: "Active",
          symbol: "STONK",
          chain: "Solana",
          address: "6GmA…UNgx",
          wallet: "Main",
          mcap: 1000000,
        },
        {
          id: 2,
          side: "sell",
          tab: "counter",
          fields: { minBuy: 50, scale: 75, floor: 0, total: 50 },
          steps: [],
          expiry: "30d",
          basis: "current",
          status: "Active",
          symbol: "STONK",
          chain: "Solana",
          address: "6GmA…UNgx",
          wallet: "Main",
          mcap: 1000000,
        },
      ]
    : [];
  const [orders, setOrders] = useState(startingOrders);
  const [presets, setPresets] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [entryTab, setEntryTab] = useState(initialTab);
  const [revision, setRevision] = useState(0);
  const [holdings, setHoldings] = useState({ stonk: initialHolding });
  const [buyConfirm, setBuyConfirm] = useState(confirmInitially);
  const [sellConfirm, setSellConfirm] = useState(false);
  const [amount, setAmount] = useState(50);
  const [draft, setDraft] = useState("");
  const startingBalance = profileName === "Paper" ? 10000 : 2000;
  const [balance, setBalance] = useState(startingBalance);
  const [holding, setHolding] = useState(initialHolding);
  const [wallet, setWallet] = useState("Main");
  const [degen, setDegen] = useState(false);
  const [refreshed, setRefreshed] = useState(false);
  const [last, setLast] = useState({ side: "buy", amount: 50 });
  const [hint, setHint] = useState(
    initialView === "contract"
      ? "Choose an example to insert its contract, then tap Open token."
      : "Tap Buying to switch sides, choose an amount, or open Customize to try confirmations.",
  );
  const money = (n) =>
    `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const confirm = side === "buy" ? buyConfirm : sellConfirm;
  const setConfirm = (value) =>
    side === "buy" ? setBuyConfirm(value) : setSellConfirm(value);
  const reset = () => {
    setScreen(initialView);
    setSide(initialSide);
    setAsset(defaultAsset);
    setContract("");
    setPendingAsset(null);
    setOrders(startingOrders);
    setPresets({});
    setAlerts([]);
    setEntryTab(initialTab);
    setRevision(revision + 1);
    setHoldings({ stonk: initialHolding });
    setBuyConfirm(confirmInitially);
    setSellConfirm(false);
    setAmount(50);
    setDraft("");
    setBalance(startingBalance);
    setHolding(initialHolding);
    setWallet("Main");
    setDegen(false);
    setRefreshed(false);
    setLast({ side: "buy", amount: 50 });
    setHint(
      initialView === "contract"
        ? "Choose an example to insert its contract, then tap Open token."
        : "Tap Buying to switch sides, choose an amount, or open Customize to try confirmations.",
    );
  };
  const execute = (value) => {
    const spent = side === "buy" ? value : (holding * value) / 100;
    if (side === "sell" && holding <= 0) {
      setHint(
        "There is no holding to sell in this example. Switch to Buying and make an example purchase first.",
      );
      return;
    }
    if (side === "buy" && value > balance) {
      setHint(
        "Choose an amount within the example wallet's available balance.",
      );
      return;
    }
    setLast({ side, amount: value });
    setBalance(side === "buy" ? balance - spent : balance + spent);
    setHolding(side === "buy" ? holding + spent : holding - spent);
    setHoldings({
      ...holdings,
      [asset.key]: side === "buy" ? holding + spent : holding - spent,
    });
    setScreen("receipt");
    setHint(
      side === "buy"
        ? "Buy Executed confirms the purchase. Positions takes you to the holding."
        : "Sell Executed confirms the sale. The example balance now reflects that sale.",
    );
  };
  const choose = (value) => {
    setAmount(value);
    if (confirm) {
      setScreen("confirm");
      setHint(
        "With confirmation on, choosing an amount opens a review. The final button submits the trade.",
      );
    } else execute(value);
  };
  const submitCustom = () => {
    const value = Number(draft.replace(/[$,%\s]/g, ""));
    if (
      !Number.isFinite(value) ||
      value <= 0 ||
      (side === "sell" && value > 100)
    ) {
      setHint(
        side === "buy"
          ? "Enter a positive USD amount for this example."
          : "Enter a percentage greater than 0 and no more than 100.",
      );
      return;
    }
    choose(value);
  };
  const explain = (text) => setHint(text);
  const sell = side === "sell";
  const mcap = (n) =>
    n >= 1000000
      ? `$${Number((n / 1000000).toFixed(2))}M`
      : `$${Number((n / 1000).toFixed(2))}K`;
  const chooseAsset = (next) => {
    setAsset(next);
    setSide("buy");
    setHolding(holdings[next.key] ?? initialHolding);
    setPendingAsset(null);
    setScreen("market");
    setHint(
      `Opened $${next.symbol} on ${next.chain}. Check the network, address, and trading wallets before choosing an action.`,
    );
  };
  const openContract = () => {
    const value = contract.trim();
    const matches = samples.filter((item) =>
      item.address.startsWith("0x")
        ? item.address.toLowerCase() === value.toLowerCase()
        : item.address === value,
    );
    if (!matches.length) {
      setHint(
        "Use one of the example contracts below to try this flow. For other tokens, paste the verified contract into Cove in Telegram.",
      );
      return;
    }
    if (value.startsWith("0x")) {
      setPendingAsset(matches);
      setScreen("chain");
      setHint(
        "This example shows the network-confirmation step. Verify the address and choose the token's network.",
      );
    } else chooseAsset(matches[0]);
  };
  const tokenOrders = orders.filter(
    (order) => order.symbol === asset.symbol && order.chain === asset.chain,
  );
  const tokenAlerts = alerts.filter(
    (alert) => alert.symbol === asset.symbol && alert.chain === asset.chain,
  );
  if (screen === "alerts" || screen === "my-alerts")
    return (
      <PriceAlertsDemo
        tokenSymbol={asset.symbol}
        tokenChain={asset.chain}
        tokenAddress={asset.address}
        currentMcap={asset.mcap}
        initialView={screen === "my-alerts" ? "list" : "form"}
        paper={profileName === "Paper"}
        onReset={reset}
        onMarket={() => setScreen("market")}
        providedAlerts={tokenAlerts}
        onAlertsChange={(next) =>
          setAlerts([
            ...alerts.filter(
              (alert) =>
                alert.symbol !== asset.symbol || alert.chain !== asset.chain,
            ),
            ...next,
          ])
        }
      />
    );
  if (["limit", "strategy", "orders"].includes(screen))
    return (
      <OrderBuilderDemo
        key={`${screen}:${revision}`}
        initialSide={side}
        initialTab={entryTab}
        initialView={screen === "orders" ? "orders" : "form"}
        currentMcap={asset.mcap}
        tokenSymbol={asset.symbol}
        tokenChain={asset.chain}
        tokenAddress={asset.address}
        wallet={wallet}
        buyingPower={balance}
        canSell={holding > 0}
        paper={profileName === "Paper"}
        providedPresets={presets}
        onPresetsChange={setPresets}
        onMarket={() => {
          setScreen("market");
          setHint(
            "Back on the market panel. Your example orders remain active.",
          );
        }}
        onSideChange={setSide}
        onReset={reset}
        onClose={() => {
          setScreen("closed");
          setHint("Message closed. Your example orders are still active.");
        }}
        providedOrders={tokenOrders}
        onOrdersChange={(next) =>
          setOrders([
            ...orders.filter(
              (order) =>
                order.symbol !== asset.symbol || order.chain !== asset.chain,
            ),
            ...next,
          ])
        }
      />
    );
  return (
    <DemoFrame
      title="Try the token panel"
      paper={profileName === "Paper"}
      onReset={reset}
      hint={hint}
      tools={
        <button
          type="button"
          className="cove-demo-reset"
          onClick={() => {
            setScreen("contract");
            setHint(
              "Choose an example or paste its contract, then open the token. EVM examples include network confirmation.",
            );
          }}
        >
          Paste contract
        </button>
      }
      caption="Example prices, balances and fills. Price moves and fees are omitted; no trade is placed."
    >
      {screen === "market" && (
        <div>
          <div className="cove-demo-message">
            <p>
              <span className="cove-demo-link">
                <b>${asset.symbol}</b>
              </span>{" "}
              · {asset.chain}
              <span className="cove-demo-address">{asset.address}</span>
            </p>
            <p>
              📊 MC: <b>{mcap(asset.mcap)}</b> ·{" "}
              <button
                type="button"
                className="cove-demo-text-link"
                onClick={() =>
                  setScreen(
                    tokenAlerts.some((alert) => alert.status === "Active")
                      ? "my-alerts"
                      : "alerts",
                  )
                }
              >
                🔔{" "}
                {tokenAlerts.some((alert) => alert.status === "Active")
                  ? "My Alerts"
                  : "Add Alert"}
              </button>
              <br />
              💧 Liq: <b>{mcap(asset.mcap * 0.034)}</b> · 3.40%
            </p>
            {holding > 0 && (
              <p>
                💰 Cost: <b>{money(holding)}</b>
                <br />
                💎 Worth: <b>{money(holding)}</b>
                <br />
                <button
                  type="button"
                  className="cove-demo-text-link"
                  onClick={() =>
                    explain(
                      "Generate PnL creates a shareable card for your position in Cove.",
                    )
                  }
                >
                  📈 Generate PnL
                </button>
              </p>
            )}
            <p>
              💵 <b>{money(balance)}</b> · 👛 {wallet} on {profileName}
              <br />
              <button
                type="button"
                className="cove-demo-text-link"
                onClick={() => {
                  setScreen("customize");
                  explain(
                    "Toggle confirmation, then return to the token and try another amount.",
                  );
                }}
              >
                ⚙️ Customize
              </button>{" "}
              · Slippage: <b>{degen ? "100%" : "20%"}</b>
            </p>
          </div>
          <DemoRow>
            <DemoButton
              onClick={() => {
                setScreen("wallet");
                setHint(
                  "The active wallet determines which funds a trade uses.",
                );
              }}
            >
              👤 Active: {wallet}
            </DemoButton>
            <DemoButton
              onClick={() => {
                setScreen("position");
                setHint(
                  "Manage Position opens your holding. Tap the token to return to its trading panel.",
                );
              }}
            >
              💼 Manage Position
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoToggle
              checked={degen}
              label={`Degen mode · ${degen ? "On" : "Off"}`}
              onClick={() => {
                setDegen(!degen);
                explain(
                  degen
                    ? "Degen mode is off in this example."
                    : "Degen mode uses the high-risk trading preset. Review its safeguards before enabling it in Cove.",
                );
              }}
            />
            <DemoButton
              onClick={() => {
                setRefreshed(!refreshed);
                explain(
                  `Market data refreshed${refreshed ? " again" : ""}. Example values stay fixed.`,
                );
              }}
            >
              🔄 Refresh
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              tone={sell ? "sell" : "buy"}
              onClick={() => {
                setSide(sell ? "buy" : "sell");
                explain(
                  sell
                    ? "Buying uses USD amounts. Choosing an amount can submit immediately when Buy confirm is off."
                    : "Selling uses a percentage of your holding. Choosing a percentage can submit immediately when Sell confirm is off.",
                );
              }}
            >
              ↔ {sell ? "Selling" : "Buying"}
            </DemoButton>
            <DemoButton
              onClick={() =>
                explain(
                  "Chart opens the provider selected in Trade Panel settings.",
                )
              }
            >
              📊 Chart
            </DemoButton>
          </DemoRow>
          {sell ? (
            <DemoRow>
              {[25, 50, 75, 100].map((n) => (
                <DemoButton key={n} onClick={() => choose(n)}>
                  {n}%
                </DemoButton>
              ))}
            </DemoRow>
          ) : (
            <div>
              <DemoRow>
                {[50, 100, 250].map((n) => (
                  <DemoButton key={n} onClick={() => choose(n)}>
                    ${n}
                  </DemoButton>
                ))}
              </DemoRow>
              <DemoRow>
                {[500, 1000].map((n) => (
                  <DemoButton key={n} onClick={() => choose(n)}>
                    ${n.toLocaleString("en-US")}
                  </DemoButton>
                ))}
                <DemoButton
                  onClick={() => {
                    setDraft("");
                    setScreen("custom");
                    explain(
                      "Enter a custom USD amount. In Cove, this prompt also accepts a share of token supply.",
                    );
                  }}
                >
                  $x
                </DemoButton>
              </DemoRow>
            </div>
          )}
          {sell && (
            <DemoRow>
              <DemoButton
                onClick={() => {
                  setDraft("");
                  setScreen("custom");
                  explain(
                    "Enter the percentage of the holding you want to sell.",
                  );
                }}
              >
                Sell X%
              </DemoButton>
            </DemoRow>
          )}
          <DemoRow>
            <DemoButton
              onClick={() => {
                setEntryTab("limit");
                setScreen("limit");
              }}
            >
              📈 Limit
            </DemoButton>
            <DemoButton
              onClick={() => {
                setEntryTab(sell ? "counter" : "interval");
                setScreen("strategy");
              }}
            >
              🧩 Strategy
            </DemoButton>
          </DemoRow>
          {tokenOrders.length > 0 && (
            <DemoRow>
              <DemoButton onClick={() => setScreen("orders")}>
                📈 Active Orders ·{" "}
                {
                  tokenOrders.filter((order) => order.status === "Active")
                    .length
                }
              </DemoButton>
            </DemoRow>
          )}
          <DemoRow>
            <DemoButton
              onClick={() =>
                explain(
                  "Back returns to the screen you opened this token from in Cove.",
                )
              }
            >
              ⬅ Back
            </DemoButton>
            <DemoButton
              onClick={() => {
                setScreen("wallet");
                explain("Choose the wallet used in this example.");
              }}
            >
              👛 {wallet}
            </DemoButton>
            <DemoButton
              onClick={() => {
                setScreen("closed");
                explain(
                  "Close dismisses the message. Send the token again in Cove to reopen it.",
                );
              }}
            >
              ✖ Close
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "custom" && (
        <div>
          <div className="cove-demo-message">
            <b>
              {sell ? "Enter custom sell amount" : "Enter custom buy amount"}
            </b>
            <p>
              {sell
                ? "Enter how much % will be sold per wallet."
                : "Reply with the amount in USD."}
            </p>
          </div>
          <DemoInput
            label={sell ? "Sell percentage" : "USD amount"}
            value={draft}
            onChange={setDraft}
            onSubmit={submitCustom}
            onCancel={() => setScreen("market")}
            note={sell ? "Examples: 25, 50%, 100" : "Examples: 50, $100"}
          />
        </div>
      )}
      {screen === "confirm" && (
        <div>
          <div className="cove-demo-message">
            <p>
              <b>Review {sell ? "sell" : "buy"}</b>
            </p>
            <p>
              ${asset.symbol} · {asset.chain}
              <br />
              Wallet: <b>{wallet}</b>
              <br />
              {sell ? "Sell" : "Spend"}:{" "}
              <b>{sell ? `${amount}%` : money(amount)}</b>
            </p>
          </div>
          <DemoRow>
            <DemoButton
              tone={sell ? "sell" : "buy"}
              onClick={() => execute(amount)}
            >
              {sell ? `Sell ${amount}%` : `Buy ${money(amount)}`}
            </DemoButton>
          </DemoRow>
          <DemoRow>
            <DemoButton
              onClick={() => {
                setScreen("market");
                explain("Cancelled. No example balance was changed.");
              }}
            >
              Cancel
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "receipt" && (
        <div>
          <div className="cove-demo-message cove-demo-receipt">
            <p className="cove-demo-receipt-title">
              <b>{last.side === "buy" ? "Buy Executed" : "Sell Executed"}</b>
            </p>
            <p>
              ${asset.symbol} · {asset.chain}
              <br />
              Wallet: <b>{wallet}</b>
            </p>
            <p>
              {last.side === "buy" ? "Spent" : "Sold"}:{" "}
              <b>
                {last.side === "buy" ? money(last.amount) : `${last.amount}%`}
              </b>
            </p>
          </div>
          <DemoRow>
            <DemoButton
              onClick={() => {
                setScreen("position");
                explain(
                  "Check the holding after the result. In Cove, /positions opens the full list.",
                );
              }}
            >
              💼 Positions
            </DemoButton>
            <DemoButton onClick={() => setScreen("market")}>
              ↩ Token panel
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "position" && (
        <div>
          <div className="cove-demo-message">
            <p>
              💼 <b>Positions · {profileName}</b>
            </p>
            <p>
              <span className="cove-demo-link">${asset.symbol}</span> ·{" "}
              {asset.chain}
              <br />
              Worth: <b>{money(holding)}</b>
            </p>
            <p className="cove-demo-subtle">
              Example position at a fixed price.
            </p>
          </div>
          <DemoRow>
            <DemoButton
              onClick={() => {
                setSide("sell");
                setScreen("market");
                explain(
                  "The token reopens on Selling. Choose a share of this example holding.",
                );
              }}
            >
              ${asset.symbol}
            </DemoButton>
            <DemoButton
              onClick={() =>
                explain(
                  "Refresh checks your holdings. Your current example holding is shown above.",
                )
              }
            >
              🔄 Refresh
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "wallet" && (
        <div>
          <div className="cove-demo-message">
            <p>
              👛 <b>Trading wallets</b>
            </p>
            <p>Choose a wallet to use in this example.</p>
          </div>
          <DemoRow>
            {["Main", "Trading"].map((name) => (
              <DemoButton
                key={name}
                pressed={wallet === name}
                onClick={() => {
                  setWallet(name);
                  explain(
                    `${name} is selected. This only changes the wallet label in the demonstration.`,
                  );
                }}
              >
                {wallet === name ? "✓ " : ""}
                {name}
              </DemoButton>
            ))}
          </DemoRow>
          <DemoRow>
            <DemoButton onClick={() => setScreen("market")}>⬅ Back</DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "customize" && (
        <div>
          <div className="cove-demo-message">
            <p>
              📊 <b>Settings › Trade Panel</b>
            </p>
            <p>
              <b>Confirmations</b>
              <br />
              {confirm ? "🟢" : "⚪"} {sell ? "Sell confirm" : "Buy confirm"} ·{" "}
              {confirm ? "On" : "Off"}
            </p>
            <p>
              {confirm
                ? "Review the amount before sending."
                : "Choosing an amount may submit the trade immediately."}
            </p>
          </div>
          <DemoRow>
            <DemoToggle
              checked={confirm}
              label={sell ? "Sell confirm" : "Buy confirm"}
              onClick={() => {
                setConfirm(!confirm);
                explain(
                  confirm
                    ? "Confirmation is off. The next amount goes straight to the example result."
                    : "Confirmation is on. The next amount opens a review first.",
                );
              }}
            />
          </DemoRow>
          <DemoRow>
            <DemoButton onClick={() => setScreen("market")}>
              ⬅ Token panel
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "contract" && (
        <div>
          <div className="cove-demo-message">
            <p>
              <b>Open a token</b>
            </p>
            <p>
              Send a token's contract address. Check its network before trading.
            </p>
          </div>
          <form
            className="cove-demo-form"
            onSubmit={(event) => {
              event.preventDefault();
              openContract();
            }}
          >
            <label>
              Token contract
              <input
                value={contract}
                onChange={(event) => setContract(event.target.value)}
                placeholder="Paste a Solana or EVM contract"
                autoComplete="off"
              />
            </label>
            <button type="submit" className="cove-demo-button is-blue">
              Open token
            </button>
          </form>
          <div className="cove-demo-message cove-demo-subtle">
            Try an example contract:
          </div>
          {samples.map((item) => (
            <DemoRow key={item.key}>
              <DemoButton
                onClick={() => {
                  setContract(item.address);
                  setHint(
                    `$${item.symbol} contract inserted. Tap Open token to continue.`,
                  );
                }}
              >
                {item.chain} · ${item.symbol}
              </DemoButton>
            </DemoRow>
          ))}
          <DemoRow>
            <DemoButton onClick={() => setScreen("market")}>
              ⬅ Token panel
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "chain" && (
        <div>
          <div className="cove-demo-message">
            <p>
              <b>Select a chain</b>
            </p>
            <span className="cove-demo-address">{contract}</span>
            <p>Confirm the token's network before opening its panel.</p>
          </div>
          {(pendingAsset || []).map((item) => (
            <DemoRow key={item.key}>
              <DemoButton tone="blue" onClick={() => chooseAsset(item)}>
                {item.chain} · ${item.symbol}
              </DemoButton>
            </DemoRow>
          ))}
          <DemoRow>
            <DemoButton onClick={() => setScreen("contract")}>
              ⬅ Back
            </DemoButton>
          </DemoRow>
        </div>
      )}
      {screen === "closed" && (
        <div>
          <div className="cove-demo-message">Message closed.</div>
          <DemoRow>
            <DemoButton
              onClick={() => {
                setScreen("market");
                explain("The token panel is open again.");
              }}
            >
              Open ${asset.symbol}
            </DemoButton>
          </DemoRow>
        </div>
      )}
    </DemoFrame>
  );
};
