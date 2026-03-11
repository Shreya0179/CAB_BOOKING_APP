import {BrowserRouter,Routes,Route} from "react-router-dom"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Cabs from "./pages/Cabs"
import BookCab from "./pages/BookCab"
import MyBookings from "./pages/MyBookings"

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>
<Route path="/cabs" element={<Cabs/>}/>
<Route path="/bookcab" element={<BookCab/>}/>
<Route path="/mybookings" element={<MyBookings/>}/>

</Routes>

</BrowserRouter>

)

}

export default App