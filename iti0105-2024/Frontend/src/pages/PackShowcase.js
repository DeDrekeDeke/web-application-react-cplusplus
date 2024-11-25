import React, { useLayoutEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import './PackShowcase.css';
import packImage from '../images/Karttech_mystery.png';
import cardImage1 from '../images/teachers/Ago_Luberg_rare.png';
import cardImage2 from '../images/teachers/Mohammad_common.png';
import cardImage3 from '../images/teachers/Tanel_Tammet_legendary.png';
import { GetToken, VerifyToken } from "./TokenVerifier";

const PackShowcase = () => {
    const navigate = useNavigate();
    const packImageRef = useRef(null);
    const cardsContainerRef = useRef(null);
    const [buttonText, setButtonText] = useState("Open Pack");

    useLayoutEffect(() => {
        const check = async () => {
            if (await VerifyToken(GetToken()) === false) {
                navigate("../login");
            }
        };
        check();
    }, [navigate]);

    const handleButtonClick = () => {
        if (buttonText === "Open Pack") {
            setButtonText("Claim Cards");
            openPack();
        } else {
            navigate("/inventory");
        }
    };

    const openPack = () => {
        const packImageElement = packImageRef.current;
        const cardsContainer = cardsContainerRef.current;
        if (packImageElement && cardsContainer) {
            packImageElement.classList.add('hide');
            cardsContainer.classList.add('show');
            const cards = cardsContainer.querySelectorAll('.card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('reveal');
                }, index * 200); // Stagger the reveal of each card
            });
        }
    };

    return (
        <div className="packshowcase-container">
            <div className="pack-and-cards-wrapper">
                <div className="pack-image-wrapper" ref={packImageRef}>
                    <img src={packImage} alt="Pack" className="pack-image" />
                </div>
                <div className="cards-container" ref={cardsContainerRef}>
                    <div className="card">
                        <img src={cardImage1} alt="Card 1" className="card-image" />
                    </div>
                    <div className="card">
                        <img src={cardImage2} alt="Card 2" className="card-image" />
                    </div>
                    <div className="card">
                        <img src={cardImage3} alt="Card 3" className="card-image" />
                    </div>
                </div>
            </div>
            <button className="promo-button" onClick={handleButtonClick}>
                {buttonText}
            </button>
        </div>
    );
};

export default PackShowcase;




