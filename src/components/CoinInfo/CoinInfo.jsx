import { Line } from 'react-chartjs-2';
import { CategoryScale } from 'chart.js';
import Chart from 'chart.js/auto';
import CoinInfoCointainer from './CoinInfoContainer';

function CoinInfo({ historicData, setDays, setInterval, days }) {

const chartDays = [
  {
    label:'24 hours',
    value:1
  },
  {
    label:'7 Days',
    value:7
  },
  {
    label:'30 Days',
    value:30
  },
  {
    label:'90 Days',
    value:90
  },
  {
    label:'365 Days',
    value:365
  }
]

function handleDayChange(e){
  setDays(e.target.options[e.target.selectedIndex].value);
}
  
  Chart.register(CategoryScale);
  if (!historicData || !historicData.prices) {
    return <div className="text-white-500"> chart data...</div>;
  }

  return (

    <div>
      <div
        className="flex flex-col items-center justify-center w-full p-6 mt- md:3/4"
      >
        <Line

          data={{

            labels: historicData.prices.map(coinPrice => {
              let date = new Date(coinPrice[0]);
              let time = date.getHours() > 12 ? `${date.getHours() - 12}: ${date.getMinutes()} PM` :
                `${date.getHours()}:${date.getMinutes()} AM`;
              return days === 1 ? time : date.toLocaleDateString();
            }),
            datasets: [
              {
                label: `Price (Past ${days} Days)`,
                data: historicData.prices.map(coinPrice => coinPrice[1]),
                borderColor: '#36A2EB',
                backgroundColor: 'rgba(54,162,235,0.2)',
                tension: 0.3,

              },

            ],


          }}

          //  for text color 

          options={{
            plugins: {
              legend: {
                labels: {
                  color: 'white',   // legend text color
                },
              },
            },
            scales: {
              x: {
                ticks: {
                  color: 'white',   // x-axis labels
                },
              },
              y: {
                ticks: {
                  color: 'white',   // y-axis labels
                },
              },
            },
          }}

        />

        <div className='flex justify-center w-full mt-5'>
    <select 
  className='w-full max-w-xs p-2 text-white bg-yellow-600 rounded' 
  onChange={handleDayChange}
  value={days}   
>
  {chartDays.map((day, index) => (
    <option key={index} value={day.value}>
      {day.label}
    </option>
  ))}
</select>

          
        </div>

      </div>

    </div>
  );

}
export default CoinInfo;