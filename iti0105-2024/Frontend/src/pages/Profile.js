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
            <div className='flex items-center justify-center relative w-fit ml-auto mr-auto p-4 backdrop-blur-sm rounded-xl border-current border-2 mt-4'>
                <div className="flex space-x-20">
                <div className='text-sm text-left text-white'>
                    <p>UNI-ID: </p>
                    <p>Account-ID: </p>
                    <p>Created: </p>
                    <p>KarBux: </p>
                </div>
                <div className='profile_pic'>

                </div>
                </div>
                </div>
            <div className='container'>
                <Button style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginRight: '1vh', borderRadius: '60px'}}  href='../inventory'>Go to inventory</Button>
                <Button style={{maxHeight: 'max-content', backgroundColor: '#4F0063', border: 'solid #DB00FF 2px', borderRadius: '60px'}}  href='../login'>Log Out</Button>
            </div>
        </>
    );
}

export default Profile;