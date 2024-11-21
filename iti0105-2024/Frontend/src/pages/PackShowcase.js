import React, {useLayoutEffect} from "react";
import { useNavigate } from "react-router-dom";
import './PackShowcase.css';
import packImage from '../images/Karttech_mystery.png';
import { Button } from "@mui/material";
import {GetToken, VerifyToken} from "./TokenVerifier";

const PackShowcase = () => {
    const navigate = useNavigate();
    useLayoutEffect(()  => {
        const check = async () => {
            if (await VerifyToken(GetToken()).then() === false) {
                navigate("../login")
            }
        }
        check().then()
    }, [navigate]);
    const openPack = () => {
        navigate("/NextPage");
    };
    return (
        <div className="packshowcase-container">
            <div className="pack-image-wrapper">
                <img src={packImage} alt="Pack" className="pack-image" />
            </div>
            <Button
                variant="contained"
                color="secondary"
                size="large"
                onClick={openPack}
                sx={{
                    borderRadius: "10px",
                    textTransform: "none",
                    fontWeight: "bold",
                    backgroundColor: "#240053",
                    border: "2px solid #4900A9",
                    "&:hover": {
                        backgroundColor: "#240053",
                        borderColor: "#f760e7",
                    },
                }}
            >
                Open Pack
            </Button>
        </div>
    );
};
export default PackShowcase;