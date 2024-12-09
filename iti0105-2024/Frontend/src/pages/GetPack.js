import React, {useLayoutEffect, useRef, useState} from "react";
import { useNavigate } from "react-router-dom";
import './GetPack.css';
import "bootstrap/dist/css/bootstrap.css";
import NavBar from "./NavBar";
import packImage from '../images/Karttech_mystery.png';
import {GetToken, VerifyToken} from "./TokenVerifier";
import { useCollection } from './CollectionContext';

const GetPack = () => {
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const {collection, setCollection} = useCollection("")
    const initialized = useRef(false)
    useLayoutEffect(() => {
        if (!initialized.current) {
            initialized.current = true
            const check = async () => {
                if (await VerifyToken(GetToken()) === false) {
                    navigate("../login");
                }
            };
            check().then();
        }
    }, [navigate]);
    const submitCode = () => {
        if (code.trim() === "") {
            setError("Please enter a valid code.");
            return;
        }
        setError("");
        setCode("");
        setCollection("")
        navigate("/PackShowcase");
    };

    return (
        <>
            <NavBar />
            <div className="get-pack-container">
                <div className="gradient-bg">
                    <div className="main-content">
                        <div className="get-pack-text">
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
                        <div className="pack-image">
                            <img src={packImage} alt="Pack Image" />
                        </div>
                    </div>
                    <div className="code-input-container">
                        <p>Enter code below:</p>
                        <input
                            type="text"
                            placeholder="Code"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                        />
                        <button onClick={submitCode}>Submit</button>
                        {error && <p className="feedback error">{error}</p>}
                        <p className="note">
                            NB! Code for a pack will be found at your classes.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default GetPack;

