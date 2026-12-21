import { Outlet, useParams } from "react-router";
import { useGetSeller } from "../../hooks/useGetSeller";
import { isValidNumber } from "../../utils";
import { SellerInfoContext } from "./SellerInfoContext";

export const SellerInfoShell = () => {
  const { sellerId } = useParams();

  if (!sellerId || !isValidNumber(sellerId, 1, Number.MAX_SAFE_INTEGER)) {
    return <h1>Invalid seller ID</h1>;
  }

  const { data, isError, isLoading } = useGetSeller(sellerId);

  if (isError || isLoading || !data) {
    return <h1>...</h1>;
  }

  return (
    <SellerInfoContext.Provider value={data}>
      <Outlet />
    </SellerInfoContext.Provider>
  );
};
