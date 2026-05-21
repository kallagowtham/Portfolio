import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type CursorState = {
  hover: boolean;
  clicking: boolean;
};

type CursorContextValue = CursorState & {
  setHover: (v: boolean) => void;
  setClicking: (v: boolean) => void;
};

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [hover, setHover] = useState(false);
  const [clicking, setClicking] = useState(false);

  const value = useMemo(
    () => ({
      hover,
      clicking,
      setHover,
      setClicking,
    }),
    [hover, clicking],
  );

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
}

export function useCursorUi() {
  const ctx = useContext(CursorContext);
  if (!ctx) {
    throw new Error("useCursorUi must be used within CursorProvider");
  }
  return ctx;
}

export function useCursorTarget() {
  const { setHover, setClicking } = useCursorUi();

  const onPointerEnter = useCallback(() => setHover(true), [setHover]);
  const onPointerLeave = useCallback(() => setHover(false), [setHover]);
  const onPointerDown = useCallback(() => setClicking(true), [setClicking]);
  const onPointerUp = useCallback(() => setClicking(false), [setClicking]);

  return {
    onPointerEnter,
    onPointerLeave,
    onPointerDown,
    onPointerUp,
    cursorHandlers: {
      onPointerEnter,
      onPointerLeave,
      onPointerDown,
      onPointerUp,
    },
  };
}
