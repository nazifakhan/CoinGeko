import coin from '../../assets/coin.jpg'

function Banner() {
  return (
    <div className='w-full banner h-[25rem] relative'>
      
      <img src={coin} alt="coin" className='w-full h-full banner-image' />
    </div>
  )
}
export default Banner;