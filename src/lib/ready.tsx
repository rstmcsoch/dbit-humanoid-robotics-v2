import { createContext, useContext } from "react";

/** true once the unboxing preloader has opened */
export const ReadyContext = createContext(false);
export const useReady = () => useContext(ReadyContext);
