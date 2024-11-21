import { useState } from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import './Login.css';
import './Home.css';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { Button} from "@mui/material";
import { CheckCircle2, XCircle } from 'lucide-react'
import bcrypt from 'bcryptjs'
import { VerifyToken, SaveToken } from './TokenVerifier'

function Login() {
    const [showPassword, setShowPassword] = useState(false)
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword)
    }
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({
        nickname: "",
        email: "",
        password: "",
        repeat_password: "",
    })
    const [EmailIsValid, setEmailIsValid] = useState(true)
    const [PasswordIsValid, setPasswordIsValid] = useState(true)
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
    const handleSubmit = (event) => {
        event.preventDefault();
        let serviceAddress = "http://127.0.0.1:8080/"
        const hashedPassword = bcrypt.hashSync(password, "$2y$12$Nihh5UG6VTBjJxt0ChP8ieMnwML1LG3q/cgQoNkbf8SZkAERx7ksC")
        const login = async () => {
            try {
                const response = await fetch(serviceAddress + 'login/0', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        'operation' : 'login',
                        'email' : email,
                        'password' : hashedPassword,
                    }),
                });
                if (!response.ok) {
                    alert('Access was: "Failed to connect');
                    return
                }
                const data = await response.json();
                const answer = data['result']
                console.log("answer is " + answer)
                if (await VerifyToken(answer) === true) {
                    SaveToken(answer)
                    navigate("../")
                }
            } catch (error) {
                alert('Access was: "Failed to connect');
            }
        };
        const validateForm = () => {
            let isValid = true
            const newErrors = {
                email: "",
                password: "",
            }
            if (!email.trim()) {
                newErrors.email = "Email is required"
                isValid = false
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                newErrors.email = "Invalid email format"
                isValid = false
            }
            if (!password) {
                newErrors.password = "Password is required"
                isValid = false
            } else if (password.length < 8) {
                newErrors.password = "Password must be at least 8 characters long"
                isValid = false
            }
            setErrors(newErrors)
            return isValid
        }
        if (validateForm()) {
            login().then();
        }
    }
    return (
        <>
        <form className="forms" onSubmit={handleSubmit}>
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
        <p><input className="submit" type="submit" value="Sign in"/></p>
        <NavLink to="../signup">Sign Up</NavLink>
        </form>
        <NavLink style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginTop: '2vh'}} className={({isActive}) => (isActive ? "active" : "nav-links")} to='../'>Go to Home</NavLink>
        </>
    )
}
  
export default Login;