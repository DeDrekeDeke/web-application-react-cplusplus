import './NavBar.css';
import './Shop.css';
import "bootstrap/dist/css/bootstrap.css";
import NavBar from "./NavBar";
import { useNavigate } from "react-router-dom";
import { useLayoutEffect, useRef, useState } from "react";
import { GetToken, VerifyToken } from "./TokenVerifier";
import TaaviJurkatamm from '../images/basketball_players/Taavi_Jurkatamm_uncommon_pilt.png';
import AgoLuberg from '../images/teachers/Ago_Luberg_legendary.png';
import JaanPenjam from '../images/teachers/Jaan_Penjam_epic.png';
import MohammadRare from '../images/teachers/Mohammad_rare.png';

const Shop = () => {
    const navigate = useNavigate();
    const initialized = useRef(false);
    const [karbux, setKarbux] = useState(400); // User's current KarBux
    const [message, setMessage] = useState(""); // Message for insufficient funds

    useLayoutEffect(() => {
        if (!initialized.current) {
            initialized.current = true;
            const check = async () => {
                if (await VerifyToken(GetToken()) === false) {
                    navigate("../login");
                }
            };
            check().then();
        }
    }, [navigate]);

    // Function to handle the "BUY" button click
    const handleBuy = (price) => {
        if (karbux >= price) {
            // Deduct the price and redirect to the inventory page
            setKarbux((prevKarbux) => prevKarbux - price);
            navigate("/inventory");
        } else {
            // Set an error message if the user doesn't have enough KarBux
            setMessage("You don't have enough KarBux!");
        }
    };

    return (
        <div className="shop-container">
            <NavBar />
            {/* KarBux Display */}
            <div className="karbux-display">
                KarBux: {karbux}
            </div>
            <div className="shop-header">
                <h1 className="shop-title">
                    <span className="shop-text-green">BUY</span>{" "}
                    <span className="shop-text-yellow">PACKS</span>
                </h1>
            </div>
            <div className="packs-container">
                {/*Pack 1*/}
                <div className="pack-card">
                    <img src={TaaviJurkatamm} alt="Taavi Jurkatamm Uncommon" className="pack-image" />
                    <p className="pack-price">300 KarBux</p>
                    <button className="buy-button" onClick={() => handleBuy(300)}>BUY</button>
                </div>

                {/*Pack 2*/}
                <div className="pack-card">
                    <img src={AgoLuberg} alt="Ago Luberg Legendary" className="pack-image" />
                    <p className="pack-price">500 KarBux</p>
                    <button className="buy-button" onClick={() => handleBuy(500)}>BUY</button>
                </div>

                {/*Pack 3*/}
                <div className="pack-card">
                    <img src={JaanPenjam} alt="Jaan Penjam Epic" className="pack-image" />
                    <p className="pack-price">450 KarBux</p>
                    <button className="buy-button" onClick={() => handleBuy(450)}>BUY</button>
                </div>

                {/*Pack 4*/}
                <div className="pack-card">
                    <img src={MohammadRare} alt="Mohammad Rare" className="pack-image" />
                    <p className="pack-price">400 KarBux</p>
                    <button className="buy-button" onClick={() => handleBuy(400)}>BUY</button>
                </div>
            </div>

            {/* Display Error Message */}
            {message && <div className="error-message">{message}</div>}
        </div>
    );
};

export default Shop;

