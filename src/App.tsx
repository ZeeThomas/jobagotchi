import './styles/App.css';
import ReactDOM from "react-dom/client"
import React from "react";
import {Toaster} from "react-hot-toast";
import { BrowserRouter, Routes, Route} from "react-router-dom";
import {Login} from "./pages/log-signin/login"
import {SignUp} from "./pages/log-signin/signUp"
import {Home} from "./pages/home-pages/home"
import {PetProvider} from './states/petContext';
export default function App() {
  return (
      <BrowserRouter>
       <Toaster position="top-right" />
        <Routes>
          <Route path="/Login" element={<Login />}/>
          <Route path="/Signup" element={<SignUp />} />
          <Route path="/home" element={<Home />} />
         
        </Routes>
      </BrowserRouter>
  );
}
const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <PetProvider>
     <App />
  </PetProvider>
   
)
//export default App;
