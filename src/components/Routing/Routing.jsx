import { Route,Routes } from "react-router-dom";
import {lazy , Suspense} from 'react'


const Home = lazy(() => import('../pages/Home'));
const CoinDetailsPage = lazy(() => import('../../components/pages/CoinDetailsPage'));

function Routing(){
    return(
        <Routes>
            <Route path = "/" element={<Home />}/>
            <Route path = "/details/:coinId" element={
                <Suspense fallback={<div>Loading....</div>}>
                <CoinDetailsPage />
                </Suspense>
                }/>

        </Routes>
    );
}
export default Routing;