import { useParams } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import { useQuery } from "@tanstack/react-query";
import fetchCoinDetails from "../../Services/fetchCoinDetails";
import CoinInfoCointainer from "../CoinInfo/CoinInfoContainer";

function coinDetailsPage(){
    
    const { coinId } = useParams();
    const { isLoading, isError, data } = useQuery({
  queryKey: ["coin", coinId],
  queryFn: () => fetchCoinDetails(coinId),
});


    if(isLoading){
        return <div>Loading....</div>
    }
    if(isError){
        return <div>"Something went wrong"</div>
    }
      const description = data?.description?.en
    ? data.description.en.split(" ").slice(0, 100).join(" ") + "..."
    : "";
    
    return (
        <>
        <div>
            <Navbar />
            <div className="flex flex-col md:flex-row">

                <div
                className="flex flex-col items-center w-full mt-6 border-r-2 border-gray-500 md:w-1/3 md:mt-0"
                >
                    <img
                    src={data?.image?.large}
                    className="mb-5 h-52"
                    />

                    <h1
                    className="mb-5 text-4xl font-bold text-white"
                    >{data?.name}</h1>

                    <p 
                    className="w-full px-6 py-4 text-white"
                    >
                     {description}</p>
                     
                     <div
                     className="flex flex-col w-full md:flex-row md:justify-around "
                     >
                        <div
                        className="flex items-center mb-4 md:mb-0"
                        >
                            <h2 className="text-xl font-bold text-white">
                                Rank :
                            </h2>
                            <span className="ml-3 text-xl text-white ">{data?.market_cap_rank}</span>
                            
                        </div>
                        <div
                        className="flex items-center mb-4 md:mb-0"
                        >
                            
                            <h2 className="text-xl font-bold text-white text-yellow-300">
                                Current Price :
                            </h2>
                            <span className="ml-3 text-xl text-white ">{data?.market_data.current_price["usd"]}</span>
                            
                        </div>
                     </div>
                </div>

                <div className="w-full p-6 text-white md:w-2/3">
              <CoinInfoCointainer coinId={coinId} />

            </div>

            </div>

           
        </div>
         
        </>
    );
}
export default coinDetailsPage;