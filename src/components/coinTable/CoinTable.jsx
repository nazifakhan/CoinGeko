import { useQuery } from '@tanstack/react-query';
import fetchCoinData from "../../Services/fetchCoinData";
import { useState } from 'react';
import { useEffect } from 'react';
import { useContext } from 'react';
import { CurrencyContext } from '../context/CurrencyContext';
import { useNavigate } from 'react-router-dom';

function CoinTable() {

  const navigate = useNavigate();
  const currency = useContext(CurrencyContext)
  const [page, setPage] = useState(1);
  
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['coins', page],
    queryFn: () => fetchCoinData(page, currency.currency),
    // retry: 3,
    // retryDelay: 1000,
    // cacheTime: 5 * 60 * 1000,
    // staleTime : 1000*60*2
  });
  function handleCoinRedirect(id){  
      navigate(`/details/${id}`)
    
  }
useEffect(() => {
    console.log("Coin data updated:", data);
  }, [data]);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (



    
    <div className="my-5 flex flex-col items-center p-10 justify-center gap-5 my-5 w-[800] mx-auto">
     <div className="flex items-center justify-between w-full py-4 mx-3 font-semibold text-white bg-yellow-500 p-28">
  <div className="basis-[35%]">Coin</div>
  <div className="basis-[25%]">Price</div>
  <div className="basis-[25%]">24h Change</div>
  <div className="basis-[20%]">Market Cap</div>
</div>


      <div className="flex flex-col w-[80vw] mx-auto ">
        {data && data.map((coin) => (
          <div onClick={() => handleCoinRedirect(coin.id)} key={coin.id} className="flex items-center justify-between w-full gap-5 px-2 py-4 font-semibold text-white align-middle bg-transparent cursor-pointer">
           
            <div className="flex items-center gap-3 justify-content-start basis-[35%]">
                <div className="w-[5rem] h-[5rem]">
                    <img src={coin.image} alt={coin.name} className="w-full h-full rounded-full" />
                </div>
                <div className="flex flex-col">
                  <div className='text-3xl'>{coin.name}</div>
                  <div className='text-xl'>{coin.symbol}</div>
                </div>
            </div>

            {/**Price section */}
            <div className="basis-[25%]">
              {coin.current_price}
              </div>

                <div className="basis-[20%]">
              {coin.price_change_24h}
              </div>

                <div className="basis-[20%]">
              {coin.market_cap}
              </div>
          </div>
        ))}
       
      </div>

      <div className="flex items-center justify-center gap-5 p-5">
        <button 
        Disabled={page === 1}
        onClick={() =>{setPage(page-1)}} 
        className='text-2xl text-white btn btn-primary btn-wide'
        >
          Previous
        
        </button>
        <button 
       
        onClick={() =>{setPage(page+1)}} 
        className='text-2xl text-white btn btn-secondary btn-wide'
        >
          Next
          
        </button>
      </div>
    </div>
  );
}
export default CoinTable;