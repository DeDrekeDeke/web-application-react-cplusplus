import './NavBar.css';
import "bootstrap/dist/css/bootstrap.css";
import NavBar from "./NavBar";
import './Home.css';
import {Link, useNavigate} from 'react-router-dom';
import packImage from '../images/Karttech_mystery.png';
import { useLayoutEffect } from "react";
import { VerifyToken, GetToken } from "./TokenVerifier";
const Home = () => {
    const navigate = useNavigate();
    useLayoutEffect(()  => {
        const check = async () => {
            if (await VerifyToken(GetToken()).then() === false) {
                navigate("../login")
            }
        }
        check().then()
    }, [navigate]);
    return (
        <>
            <NavBar />
            <div className="promo-container">
                <div className="promo-card">
                    {/* First Promo Card */}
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
                    <Link to="/getpack">
                        <button className="promo-button">Get a free pack</button>
                    </Link>
                </div>

                <div className="promo-card">
                    {/* Second Promo Card */}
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
                    <Link to="/shop">
                        <button className="promo-button">Shop</button>
                    </Link>
                </div>
            </div>
        </>
    );
};

export default Home;
