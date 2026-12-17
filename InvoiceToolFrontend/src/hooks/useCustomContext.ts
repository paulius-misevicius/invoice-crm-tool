import { useContext, type Context } from "react";

export const useCustomContext = <T>(contextProp: Context<T>) => {
  const context = useContext(contextProp);

  if (!context) {
    throw new Error(`Context must be used within its provider`);
  }

  return context;
};
