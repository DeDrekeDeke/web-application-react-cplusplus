import './NavBar.css';
import Button from '@mui/material/Button';
import NavBar from './NavBar';
import {useNavigate} from "react-router-dom";
import {useLayoutEffect} from "react";
import {GetToken, VerifyToken} from "./TokenVerifier";

const Profile = () => {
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
            <div className='container'>
                <Button style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginRight: '1vh', borderRadius: '60px'}}  href='../inventory'>Go to inventory</Button>
                <Button style={{maxHeight: 'max-content', backgroundColor: '#4F0063', border: 'solid #DB00FF 2px', borderRadius: '60px'}}  href='../login'>Log Out</Button>
            </div>
        </>
    );
}

export default Profile;