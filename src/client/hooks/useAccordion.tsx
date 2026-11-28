// hooks/useAccordion.ts
import { useState, useCallback } from "react";

export function useAccordion(initial: string | null = null) {
  const [activeKey, setActiveKey] = useState<string | null>(initial);

  const toggle = useCallback(
    (key: string) => setActiveKey((p) => (p === key ? null : key)),
    [],
  );
  const isOpen = useCallback((key: string) => activeKey === key, [activeKey]);

  return { activeKey, toggle, isOpen };
}
