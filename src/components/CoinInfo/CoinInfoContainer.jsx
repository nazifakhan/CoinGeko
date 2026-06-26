import { useQuery } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { CurrencyContext } from "../context/CurrencyContext";
import CoinInfo from "./CoinInfo";
import fetchCoinHistoricData from "../../Services/fetchCoinHistoricData"; // default import

function CoinInfoCointainer({ coinId }) {
  const currency = useContext(CurrencyContext);

  const [days, setDays] = useState(7);
  const [interval, setCoininterval] = useState("");

  const {
    data: historicData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["coinHistoricData", coinId, currency.currency, days, interval],
    queryFn: () =>
      fetchCoinHistoricData(coinId, interval, days, currency.currency),
  });

  if (isLoading) return <div>Loading historic data...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <div>
      <CoinInfo
        historicData={historicData}
        setDays={setDays}
        setCoininterval={setCoininterval}
        days={days}
      />
    </div>
  );
}

export default CoinInfoCointainer;
