import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import {BrowserRouter,Routes,Route} from "react-router-dom";

export default function App(){
 return(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Auth/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
    </Routes>
  </BrowserRouter>
 );
}
