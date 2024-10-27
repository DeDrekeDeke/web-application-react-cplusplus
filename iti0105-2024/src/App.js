import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import GetPack from "./pages/GetPack";
import Shop from "./pages/Shop";
import Profile from "./pages/Profile";
import Inventory from "./pages/Inventory";
import NoPage from "./pages/NoPage";
import './App.css';

export default function App() {
    const gradientStyle = {
      height: '100vh',
      background: 'linear-gradient(to bottom, black 0%, #260057 100%)',
    };
  
    return (
      <>
        <div style={gradientStyle}>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="getpack" element={<GetPack />} />
                <Route path="shop" element={<Shop />} />
                <Route path="profile" element={<Profile />} />
                <Route path="inventory" element={<Inventory />} />
                <Route path="*" element={<NoPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </div>
      </>
    );
    
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);