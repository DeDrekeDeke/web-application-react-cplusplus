import {useNavigate} from "react-router-dom";
import {useLayoutEffect} from "react";
import {GetToken, VerifyToken} from "./TokenVerifier";

const NoPage = () => {
    const navigate = useNavigate();
    useLayoutEffect(()  => {
        const check = async () => {
            if (await VerifyToken(GetToken()).then() === false) {
                navigate("../login")
            }
        }
        check().then()
    }, [navigate]);
    return <h1>404!</h1>;
};
export default NoPage;