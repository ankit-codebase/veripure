import { BrowserRouter } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";

function App() {
  return (
   <>
   <BrowserRouter>
   <Header/>
   {/* Routes will come here */}
   </BrowserRouter>
   <Hero/>
   <SearchBar/>
   </>
  );
}

export default App;