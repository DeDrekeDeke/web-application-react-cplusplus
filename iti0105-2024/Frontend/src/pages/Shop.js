import './NavBar.css';
import './Shop.css';
import "bootstrap/dist/css/bootstrap.css";
import NavBar from "./NavBar";
import { useNavigate } from "react-router-dom";
import { useLayoutEffect, useRef, useState, useEffect } from "react";
import { GetToken, VerifyToken } from "./TokenVerifier";
import Basketball from '../images/basketball_players/pack/Tal Tech Basketball card pack pilt 1.png';
import Christmas from '../images/christmas/pack/Taltech Christmas pack.png';
import Taltech from '../images/taltech/pack/Tal Tech card pack.png';
import Teachers from '../images/teachers/pack/TalTech Teachers Pack pilt.png';
import { useCollection } from './CollectionContext';

const Shop = () => {
    const navigate = useNavigate();
    const initialized = useRef(false);
    const [karbux, setKarbux] = useState(''); // User's KarBux
    const [message, setMessage] = useState("");
    const {collection, setCollection} = useCollection("")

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

    const token = GetToken();
    let serviceAddress = "http://127.0.0.1:8080/"

            const get_karbux = async () => {
                try {
                    const response_karbux = await fetch(serviceAddress + 'nexus/0', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            'operation' : 'get_karbux',
                            'token' : token,
                        }),
                    });
                    if (!response_karbux.ok) {
                        alert('Access was: "Failed to connect');
                        return
                    }
                    const karbux2 = await response_karbux.json();
                    setKarbux(karbux2['result']);
                } 
                catch (error) {
                    alert('Access was: "Failed to connect');
                }
            };
            get_karbux().then()
        
    // "BUY" button click
    const handleBuy = (price, PackName) => {
        if (karbux >= price) {
            setCollection(PackName)
            navigate("/packshowcase");
        } else {
            // Error message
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
                    <img src={Basketball} className="pack-image" />
                    <p className="pack-price">400 KarBux</p>
                    <button className="buy-button" onClick={() => handleBuy(300, "Basketball")}>BUY</button>
                </div>

                {/*Pack 2*/}
                <div className="pack-card">
                    <img src={Christmas} className="pack-image" />
                    <p className="pack-price">400 KarBux</p>
                    <button className="buy-button" onClick={() => handleBuy(500, "Christmas")}>BUY</button>
                </div>

                {/*Pack 3*/}
                <div className="pack-card">
                    <img src={Taltech} className="pack-image" />
                    <p className="pack-price">400 KarBux</p>
                    <button className="buy-button" onClick={() => handleBuy(450, "Taltech")}>BUY</button>
                </div>

                {/*Pack 4*/}
                <div className="pack-card">
                    <img src={Teachers} className="pack-image" />
                    <p className="pack-price">400 KarBux</p>
                    <button className="buy-button" onClick={() => handleBuy(400, "Teachers")}>BUY</button>
                </div>
            </div>

            {/* Display Error Message */}
            {message && <div className="error-message">{message}</div>}
        </div>
    );
};

export default Shop;

