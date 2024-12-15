import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import GetPack from "./pages/GetPack";
import Shop from "./pages/Shop";
import Profile from "./pages/Profile";
import Inventory from "./pages/Inventory";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Confirmation from "./pages/Confirmation";
import NoPage from "./pages/NoPage";
import PackShowcase from "./pages/PackShowcase"; // Import PackShowcase
import Background from './pages/Background';
import Admin from './pages/Admin';
import { CollectionProvider } from './pages/CollectionContext';
import './App.css';

export default function App() {
    return (
      <>
        <Background className="background"/>
        <title>Kartech</title>
          <div className="whole-page">
          <br />
          <CollectionProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="getpack" element={<GetPack />} />
                        <Route path="shop" element={<Shop />} />
                        <Route path="profile" element={<Profile />} />
                        <Route path="inventory" element={<Inventory />} />
                        <Route path="login" element={<Login />} />
                        <Route path="signup" element={<SignUp />} />
                        <Route path="confirmation" element={<Confirmation />} />
                        <Route path="packshowcase" element={<PackShowcase />} />
                        <Route path="admin" element={<Admin />} />
                        <Route path="*" element={<NoPage />} />
                    </Routes>
                </BrowserRouter>
            </CollectionProvider>
          </div>
          </>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
