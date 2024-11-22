import {useLayoutEffect, useState} from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import './Login.css';
import './Home.css';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { Button } from "@mui/material";
import { CheckCircle2, XCircle } from 'lucide-react'
import bcrypt from "bcryptjs";
import {GetToken, VerifyToken} from "./TokenVerifier";

function SignUp() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false)
    const togglePasswordVisibility = () => {setShowPassword(!showPassword)}
    const [showRepeatPassword, setShowRepeatPassword] = useState(false)
    const toggleRepeatPasswordVisibility = () => {setShowRepeatPassword(!showRepeatPassword)}
    const [nickname, setNickname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [repeat_password, setRepeatPassword] = useState("");
    const [errors, setErrors] = useState({
        nickname: "",
        email: "",
        password: "",
        repeat_password: "",
    })
    const [NicknameIsValid, setNicknameIsValid] = useState(true)
    const [EmailIsValid, setEmailIsValid] = useState(true)
    const [PasswordIsValid, setPasswordIsValid] = useState(true)
    const [RepeatPasswordIsValid, setRepeatPasswordIsValid] = useState(true)
    const handleNicknameChange = (e) => {
        const nickname = e.target.value
        setNickname(nickname)
        setNicknameIsValid(/^[a-zA-Z0-9]*$/.test(nickname))
    }
    const handleEmailChange = (e) => {
        const email = e.target.value
        setEmail(email)
        setEmailIsValid(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))

    }
    const handlePasswordChange = (e) => {
        const password = e.target.value
        setPassword(password)
        setPasswordIsValid(password.length >= 8)

    }
    const handleRepeatPasswordChange = (e) => {
        const repeat_password = e.target.value
        setRepeatPassword(repeat_password)
        setRepeatPasswordIsValid(repeat_password.length >= 8)

    }
    const handleSubmit = (event) => {
        event.preventDefault();
        let serviceAddress = "http://127.0.0.1:8080/";
        const hashedPassword = bcrypt.hashSync(password, "$2y$12$Nihh5UG6VTBjJxt0ChP8ieMnwML1LG3q/cgQoNkbf8SZkAERx7ksC")
        const signup = async () => {
            try {
                const response = await fetch(serviceAddress + 'signup/0', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        'operation' : 'signup',
                        'nickname' : nickname,
                        'email' : email,
                        'password' : hashedPassword,
                    }),
                });
                if (!response.ok) {
                    alert('Access was: yay');
                    return;
                }
                const data = await response.json();
                alert(`Access was: ${data['result']}`);
            } catch (error) {
                alert('Access was: Failed to connect');
            }
        };
        const validateForm = () => {
            let isValid = true
            const newErrors = {
                nickname: "",
                email: "",
                password: "",
                repeat_password: "",
            }
            if (!nickname.trim()) {
                newErrors.nickname = "Nickname is required"
                isValid = false
            }
          
            if (!email.trim()) {
                newErrors.email = "Email is required"
                isValid = false
            }
    
            if (!password) {
                newErrors.password = "Password is required"
                isValid = false
            } 
    
            if (!repeat_password) {
                newErrors.repeat_password = "Please repeat your password"
                isValid = false
            } else if (password !== repeat_password) {
                newErrors.repeat_password = "Passwords do not match"
                isValid = false
            }
            setErrors(newErrors)
            return isValid
        }
        if (validateForm()) {
            signup().then();
            navigate("../login")
        }
    
    }
    
    return (
        <>
        <form className="forms" onSubmit={handleSubmit}>
            <div className="w-full max-w-sm space-y-4 ">
                <div className="space-y-2">
                    <label htmlFor="alphanumeric-input">Nickname</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Enter nickname"
                                value={nickname}
                                onChange={handleNicknameChange}
                                className={`input_field ${!NicknameIsValid && nickname !== '' ? 'border-2 border-red-500' : ''}`}
                            />
                            {nickname !== '' && (
                                <div className="inline-block content-center">
                                    {NicknameIsValid ? (
                                        <CheckCircle2 className="h-5 w-5 text-green-500 ml-2" />
                                    ) : (
                                        <XCircle className="h-5 w-5 text-red-500 ml-2" />
                                    )}
                                </div>
                            )}
                    </div>
                </div>
                {!NicknameIsValid && nickname !== '' && (<p className="text-sm text-red-500 mt-0.5" role="alert">Nickname must contain only numbers and letters.</p>)}
                {errors.nickname && <p className="text-red-500 text-sm">{errors.nickname}</p>}
            </div>
            <br/>
            <div className="w-full max-w-sm space-y-4 ">
                <div className="space-y-2">
                    <label htmlFor="alphanumeric-input">Enter email</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="uni-id@taltech.ee"
                                value={email}
                                onChange={handleEmailChange}
                                className={`input_field ${!EmailIsValid && email !== '' ? 'border-2 border-red-500' : ''}`}
                            />
                            {email !== '' && (
                                <div className="inline-block content-center">
                                    {EmailIsValid ? (
                                        <CheckCircle2 className="h-5 w-5 text-green-500 ml-2" />
                                    ) : (
                                        <XCircle className="h-5 w-5 text-red-500 ml-2" />
                                    )}
                                </div>
                            )}
                    </div>
                </div>
                {!EmailIsValid && email !== '' && (<p className="text-sm text-red-500 mt-0.5" role="alert">Invalid email format</p>)}
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div> 
        <br/>
            <div className="w-full max-w-sm space-y-4 ">
                <div className="space-y-2">
                    <label htmlFor="alphanumeric-input">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your password"
                                value={password}
                                onChange={handlePasswordChange}
                                className={`input_field ${!PasswordIsValid && password !== '' ? 'border-2 border-red-500' : ''}`}
                            /> 
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={togglePasswordVisibility}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? (
                                    <VisibilityOffIcon className="h-4 w-4 text-gray-500" />
                                ) : (
                                    <VisibilityIcon className="h-4 w-4 text-gray-500" />
                                )}
                            </Button>
                    </div>
                </div>
                {!PasswordIsValid && password !== '' && (<p className="text-sm text-red-500 mt-0.5" role="alert">Password must be at least 8 characters long</p>)}
                {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
            </div> 
        <br/>
        <div className="w-full max-w-sm space-y-4 ">
                <div className="space-y-2">
                    <label htmlFor="alphanumeric-input">Repeat Password</label>
                        <div className="relative">
                            <input
                                type={showRepeatPassword ? 'text' : 'password'}
                                placeholder="Repeat your password"
                                value={repeat_password}
                                onChange={handleRepeatPasswordChange}
                                className={`input_field ${!RepeatPasswordIsValid && repeat_password !== '' ? 'border-2 border-red-500' : ''}`}
                            /> 
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={toggleRepeatPasswordVisibility}
                                aria-label={showRepeatPassword ? 'Hide password' : 'Show password'}
                            >
                                {showRepeatPassword ? (
                                    <VisibilityOffIcon className="h-4 w-4 text-gray-500" />
                                ) : (
                                    <VisibilityIcon className="h-4 w-4 text-gray-500" />
                                )}
                            </Button>
                    </div>
                </div>
                {!RepeatPasswordIsValid && repeat_password !== '' && (<p className="text-sm text-red-500 mt-0.5" role="alert">Password must be at least 8 characters long</p>)}
                {errors.repeat_password && <p className="text-red-500 text-sm">{errors.repeat_password}</p>}
        </div>
        <p><input className="submit" type="submit" value="Register account"/></p>
        <NavLink to="../login">Log In</NavLink>
        </form>
        <NavLink style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginTop: '2vh'}} className={({isActive}) => (isActive ? "active" : "nav-links")} to='../'>Go to Home</NavLink>
        </>

    )
}
  
export default SignUp;