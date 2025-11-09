import { Outlet, useNavigation } from "react-router-dom"
import CartOverview from "../features/cart/CartOverview"
import Header from "./Header"
import Loader from "./Loader"

function AppLayout() {
    const navigation=useNavigation()
    const isLoading=navigation.state==='loading'

    return (
        <div className="grid h-screen grid-rows-[auto_1fr_auto]">

            {isLoading &&<Loader/>}
            <Header/>

            <main className=" overflow-scroll my-10 max-w-3xl mx-auto w-full">
               <Outlet/>
            </main>
            <CartOverview/> 
         
            
        </div>
    )
}

export default AppLayout
