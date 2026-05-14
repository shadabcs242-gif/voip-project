import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const CallContext = createContext(null);

const SAMPLE_CALLERS = [
  { name: "Alice Carter",  number: "+1 (415) 555-2841", ext: "1002" },
  { name: "Bob Smith",     number: "+1 (628) 555-0917", ext: "1003" },
  { name: "Charlie Owens", number: "+1 (212) 555-0144", ext: "1005" },
  { name: "Diana Lee",     number: "+1 (310) 555-9928", ext: "1008" },
  { name: "Unknown",       number: "+44 20 7946 0991", ext: "—"     },
];

export function CallProvider({ children }) {
  const [incoming, setIncoming] = useState(null);
  const timeoutRef = useRef(null);

  const dismiss = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIncoming(null);
  }, []);

  const triggerIncomingCall = useCallback((caller) => {
    const c = caller || SAMPLE_CALLERS[Math.floor(Math.random() * SAMPLE_CALLERS.length)];
    setIncoming({ ...c, startedAt: Date.now() });
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setIncoming(null), 30000);
  }, []);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  return (
    <CallContext.Provider value={{ incoming, triggerIncomingCall, dismiss }}>
      {children}
    </CallContext.Provider>
  );
}

export function useCall() {
  const ctx = useContext(CallContext);
  if (!ctx) throw new Error("useCall must be used inside CallProvider");
  return ctx;
}
