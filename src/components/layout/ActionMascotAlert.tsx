import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import "./ActionMascotAlert.css";

export default function ActionMascotAlert({ message }: { message: string }) {
  const [visible, setVisible] = useState(Boolean(message));
  useEffect(() => {
    setVisible(Boolean(message));
    if (!message) return;
    const timer = window.setTimeout(() => setVisible(false), 4500);
    return () => window.clearTimeout(timer);
  }, [message]);
  if (!message || !visible) return null;

  return <aside className="action-mascot-alert" role="status" aria-live="polite">
    <button className="action-mascot-close" type="button" aria-label="सूचना बंद करा" onClick={() => setVisible(false)}><X size={16} /></button>
    <span className="action-mosquito" aria-hidden="true">
      <i className="mosquito-wing mosquito-wing-left" /><i className="mosquito-wing mosquito-wing-right" />
      <i className="mosquito-body" /><i className="mosquito-head" /><i className="mosquito-proboscis" />
      <i className="mosquito-leg mosquito-leg-one" /><i className="mosquito-leg mosquito-leg-two" /><i className="mosquito-leg mosquito-leg-three" /><i className="mosquito-leg mosquito-leg-four" />
    </span>
    <span className="action-mascot-copy"><b><Check size={15} /> छान काम!</b><span>{message}</span></span>
  </aside>;
}
