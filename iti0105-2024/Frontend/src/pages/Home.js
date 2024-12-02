import React, { useLayoutEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import './Home.css';
import "bootstrap/dist/css/bootstrap.css";
import NavBar from "./NavBar";
import packImage from '../images/Karttech_mystery.png';
import PromoButton from '../components_rfp/promobutton';
import '../components_rfp/promobutton.css';
import { VerifyToken, GetToken } from "./TokenVerifier";

const Home = () => {
    const navigate = useNavigate();
    const initialized = useRef(false);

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

    const handleButtonClick1 = () => {
        navigate("../getpack");
    };

    const handleButtonClick2 = () => {
        navigate("../shop");
    };

    return (
        <div className="home-container">
            <NavBar />
            <div className="home-background">
                <div className="promo-container">
                    {/* First Promo Card */}
                    <div className="promo-card">
                        <div className="promo-text">
                            <div className="promo-text-row get-a">
                                <span className="large-text">GET</span>
                                <span className="large-text">A</span>
                            </div>
                            <div className="promo-text-row free">
                                <span className="largest-text">FREE</span>
                            </div>
                            <div className="promo-text-row pack">
                                <span className="large-text">PACK</span>
                            </div>
                        </div>
                        <img src={packImage} alt="Free Pack" className="promo-image" />
                        <button className="promo-button" onClick={handleButtonClick1}>
                            Get a free pack
                        </button>
                    </div>

                    {/* Second Promo Card (Unchanged) */}
                    <div className="promo-card">
                        <div className="promo-text-container">
                            <div className="promo-text-row">
                                <span className="promo-text-green large-text">GO</span>
                                <span className="promo-text-green large-text">TO</span>
                                <span className="promo-text-green large-text">THE</span>
                            </div>
                            <div className="promo-text-row">
                                <span className="promo-text-yellow largest-text">SHOP</span>
                            </div>
                        </div>
                        <img src={packImage} alt="Shop" className="promo-image" />
                        <button className="promo-button" onClick={handleButtonClick2}>
                            Shop
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
