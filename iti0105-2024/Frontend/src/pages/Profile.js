import './NavBar.css';
import NavBar from './NavBar';
import {NavLink, useNavigate} from "react-router-dom";
import {useState, useLayoutEffect, useRef} from "react";
import {GetToken, VerifyToken, RemoveToken} from "./TokenVerifier";
import profile from "../images/KARTECH Logo.png"

const Profile = () => {
    const navigate = useNavigate();
    const [nickname, setNickname] = useState("");
    const [created, setCreated] = useState("");
    const [karbux, setKarbux] = useState(0);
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
            const token = GetToken();
            let serviceAddress = "http://127.0.0.1:8080/"
            const get_info = async () => {
                try {
                    const response = await fetch(serviceAddress + 'nexus/0', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            'operation' : 'get_account_info',
                            'token' : token,
                        }),
                    });
                    if (!response.ok) {
                        navigate('../login')
                        return
                    }
                    const data = await response.json();
                    setNickname(data['Nickname'])
                    setCreated(data['Created'])
                    setKarbux(data['Karbux'])
                } catch (error) {
                    navigate('../login')
                }
            };
            get_info().then()
        }
    }, [navigate]);
    const handleButtonClick = () => {
        const token = GetToken();
        let serviceAddress = "http://127.0.0.1:8080/"
        const logoff = async () => {
            try {
                const response = await fetch(serviceAddress + 'nexus/0', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        'operation' : 'log_off',
                        'token' : token,
                    }),
                });
                if (!response.ok) {
                    RemoveToken()
                    return
                }
                RemoveToken()
            } catch (error) {
                RemoveToken()
            }
        };
        logoff().then()
        navigate("../login");
    };
    return (
        <>
            <NavBar />
            <div className='flex items-center justify-center relative w-fit ml-auto mr-auto p-4 backdrop-blur-sm rounded-xl border-current border-2 mt-4'>
                <div className="flex space-x-20">
                    <div className='text-sm text-left text-white'>
                        <p>Nickname: {nickname}</p>
                        <p>Created: {created}</p>
                        <p>KarBux: {karbux}</p>
                    </div>
                    <div className="profile_pic relative overflow-hidden rounded-full">
                        <img 
                            src={profile} 
                            style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            }}
                        />
                    </div>
                </div>
                </div>
            <div className='nav-links'>
                <NavLink className='nav-links' style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginRight: '1vh', borderRadius: '60px'}}  to='../inventory'>Go to inventory</NavLink>
                <button className='nav-links' style={{maxHeight: 'max-content', backgroundColor: '#4F0063', border: 'solid #DB00FF 2px', borderRadius: '60px'}}  onClick={handleButtonClick}>Log Out</button>
            </div>
        </>
    );
}

export default Profile;