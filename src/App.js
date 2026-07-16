import "./App.css";
import About from "./Pages/About";
import AllBike from "./Pages/AllBike";
import BikeDetails from "./Pages/BikeDetails";
import Contact from "./Pages/Contact";
import Home from "./Pages/Home";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
    <div className="homePage text-danger-emphasis">
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/allBikes" element={<AllBike/>}/>
      <Route path="/aboutus" element={<About/>}/>
      <Route path="/contactus" element={<Contact/>}/>
      <Route path="/bikes/:id" element={<BikeDetails/>}/>
    </Routes>
    </div>
    </div>
  );
}

export default App;
