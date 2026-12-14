import { useContext } from "react";
import { QueryParamsContext } from "../shells/QueryParamsShell";

export const useQueryParams = () => {
  const context = useContext(QueryParamsContext);

  if (!context) {
    throw new Error(
      "useQueryParams must be used within QueryParamsContext.Provider",
    );
  }

  return context;
};
