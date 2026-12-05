import { generate, optionsStrength, GEN_DEFAULTS } from "../../shared/gen.js";

export const A = window.APM;
export const cx = (...a) => a.filter(Boolean).join(" ");
export { n } from "../../shared/time.js";

export const spaceLabel = (s) => (s === "all" ? "All spaces" : s ? s : "Default");

export const ToastCtx = React.createContext(() => {});
export const useToast = () => React.useContext(ToastCtx);

export function ToastHost({ children, placement }) {
  const [t, setT] = React.useState(null);
  const push = React.useCallback((x) => setT(Object.assign({ key: Date.now() + Math.random() }, x)), []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <A.ToastHost toast={t} placement={placement} onClear={(key) => setT((cur) => (cur && cur.key === key ? null : cur))} />
    </ToastCtx.Provider>
  );
}

export function copiedToast(push, what, r) {
  if (!r || !r.ok) { push({ title: (r && r.error) || "Could not copy " + what, tone: "danger" }); return; }
  push(r.clearIn ? { title: "Copied " + what, countdown: r.clearIn } : { title: "Copied " + what });
}

// TotpCode's load wants {code, next, step, period, now}; the background answers {ok, now, code: {...}}.
export const servedCode = (fetcher) => async () => {
  const r = await fetcher();
  return r && r.ok && r.code ? Object.assign({ now: r.now }, r.code) : null;
};

// Holds the generator's options and value; A.Generator draws them.
export function GenPanel({ initial, onChange, onUse, useLabel, useIcon, compact, basic, onCopy, canUse }) {
  const [o, setO] = React.useState(() => Object.assign({}, GEN_DEFAULTS, initial || {}));
  const [v, setV] = React.useState(() => generate(Object.assign({}, GEN_DEFAULTS, initial || {})));
  const set = (p) => {
    const x = Object.assign({}, o, p);
    setO(x);
    setV(generate(x));
    if (onChange) onChange(x);
  };
  return <A.Generator value={v} options={o} onChange={set} onRegenerate={() => setV(generate(o))} onCopy={onCopy} strength={optionsStrength(v)}
    onUse={onUse} useLabel={useLabel || "Use password"} useIcon={useIcon} useDisabled={canUse === false} compact={compact} basic={basic} />;
}

export function useSystemTheme() {
  React.useEffect(() => {
    document.documentElement.removeAttribute("data-theme");
  }, []);
}

export function errorText(r, fallback) {
  if (!r) return fallback || "Something went wrong.";
  if (r.code === "offline") return "APM isn't connected. Open the APM app, or run pm extension link once.";
  if (r.code === "locked") return "APM is locked. Unlock it from the toolbar.";
  if (r.code === "readonly") return "This APM session is read-only.";
  return r.error || fallback || "Something went wrong.";
}
