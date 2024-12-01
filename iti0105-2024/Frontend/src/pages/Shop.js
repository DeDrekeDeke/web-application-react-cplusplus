import './NavBar.css';
import "bootstrap/dist/css/bootstrap.css";
import NavBar from "./NavBar";
import {useNavigate} from "react-router-dom";
import {useLayoutEffect, useRef} from "react";
import {GetToken, VerifyToken} from "./TokenVerifier";

const Shop = () => {
    const navigate = useNavigate();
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
    return (
        <>
            <NavBar />
            <h1 style={{color: 'white'}}>Shop</h1>
        </>
    );
};
export default Shop;