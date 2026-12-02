export const DemoButton = ({
  children,
  onClick,
  tone = "",
  pressed,
  disabled = false,
  label,
}) => (
  <button
    type="button"
    className={`cove-demo-button ${tone ? `is-${tone}` : ""}`}
    onClick={onClick}
    aria-pressed={pressed}
    disabled={disabled}
    aria-label={label}
  >
    {children}
  </button>
);

export const DemoRow = ({ children, four = false }) => (
  <div className={`cove-demo-row ${four ? "is-four" : ""}`}>{children}</div>
);

export const DemoToggle = ({ checked, label, onClick }) => (
  <button
    type="button"
    className="cove-demo-button is-toggle"
    onClick={onClick}
    aria-pressed={checked}
  >
    <span
      className={`cove-demo-switch ${checked ? "is-on" : ""}`}
      aria-hidden="true"
    />
    {label}
  </button>
);

export const DemoFrame = ({
  title,
  onReset,
  children,
  hint,
  tools,
  paper = false,
  caption = "Interactive example. Values are illustrative; no action leaves this page.",
}) => (
  <section className="cove-demo not-prose" aria-label={title}>
    <div className="cove-demo-top">
      <span className="cove-demo-title">{title}</span>
      <div className="cove-demo-tools">
        {tools}
        <button className="cove-demo-reset" type="button" onClick={onReset}>
          ↺ Start over
        </button>
      </div>
    </div>
    <div className="cove-demo-stage">
      <div className="cove-demo-phone">
        <div className="cove-demo-brand">
          <img src="/assets/favicon.svg" alt="" width="27" height="27" />
          <div>
            <strong>Cove</strong>
            <small>{paper ? "⚠️ 📄 PAPER" : "bot"}</small>
          </div>
        </div>
        {children}
      </div>
    </div>
    <div className="cove-demo-hint" role="status" aria-live="polite">
      {hint}
    </div>
    <div className="cove-demo-caption">{caption}</div>
  </section>
);

export const DemoInput = ({
  label,
  value,
  onChange,
  onSubmit,
  onCancel,
  note,
}) => (
  <form
    className="cove-demo-form"
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}
  >
    <label>
      <span>{label}</span>
      <input
        autoFocus
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
    </label>
    {note && <small>{note}</small>}
    <div className="cove-demo-row">
      <button className="cove-demo-button is-blue" type="submit">
        Set value
      </button>
      <button className="cove-demo-button" type="button" onClick={onCancel}>
        Cancel
      </button>
    </div>
  </form>
);
