import './NavBar.css';
import './Shop.css';
import "bootstrap/dist/css/bootstrap.css";
import NavBar from "./NavBar";
import { useNavigate } from "react-router-dom";
import { useLayoutEffect, useRef, useState } from "react";
import { GetToken, VerifyToken } from "./TokenVerifier";
import Basketball from '../images/basketball_players/pack/Tal Tech Basketball card pack pilt 1.png';
import Christmas from '../images/christmas/pack/Taltech Christmas pack.png';
import Taltech from '../images/taltech/pack/Tal Tech card pack.png';
import Teachers from '../images/teachers/pack/TalTech Teachers Pack pilt.png';
import { useCollection } from './CollectionContext';

const Shop = () => {
    const navigate = useNavigate();
    const initialized = useRef(false);
    const [karbux, setKarbux] = useState(1500); // User's KarBux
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

    // "BUY" button click
    const handleBuy = (price, PackName) => {
        if (karbux >= price) {
            setKarbux((prevKarbux) => prevKarbux - price);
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
                    <p className="pack-price">300 KarBux</p>
                    <button className="buy-button" onClick={() => handleBuy(300, "Basketball")}>BUY</button>
                </div>

                {/*Pack 2*/}
                <div className="pack-card">
                    <img src={Christmas} className="pack-image" />
                    <p className="pack-price">500 KarBux</p>
                    <button className="buy-button" onClick={() => handleBuy(500, "Christmas")}>BUY</button>
                </div>

                {/*Pack 3*/}
                <div className="pack-card">
                    <img src={Taltech} className="pack-image" />
                    <p className="pack-price">450 KarBux</p>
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

