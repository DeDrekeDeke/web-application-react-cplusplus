import React, { useLayoutEffect } from "react";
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

    // Verify user token on component load
    useLayoutEffect(() => {
        const check = async () => {
            if (await VerifyToken(GetToken()).then() === false) {
                navigate("../login");
            }
        };
        check();
    }, [navigate]);

    return (
        <div className="home-container">
            <NavBar />
            <div className="home-background">
                <div className="promo-container">
                    {/* First Promo Card */}
                    <div className="promo-card">
                        <div className="promo-text-container">
                            <div className="promo-text-row">
                                <span className="promo-text-green large-text">GET A</span>
                            </div>
                            <div className="promo-text-row">
                                <span className="promo-text-yellow largest-text">FREE</span>
                            </div>
                            <span className="promo-text-green rotated-text">PACK</span>
                        </div>
                        <img src={packImage} alt="Free Pack" className="promo-image" />
                        <PromoButton text="Get a free pack" link="/getpack" />
                    </div>

                    {/* Second Promo Card */}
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
                        <PromoButton text="Shop" link="/shop" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;


