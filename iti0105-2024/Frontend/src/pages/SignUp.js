import { useState } from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import './Login.css';
import './Home.css';


function SignUp() {
    const navigate = useNavigate();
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

    const handleSubmit = (event) => {
        event.preventDefault();
        let serviceAddress = "http://127.0.0.1:8080";
        const makeURL = () => {
            const resource = "signup/" + email + "$" + password + "$" + nickname;
            return new URL(resource, serviceAddress);
        };
        const signup = async () => {
            try {
                const response = await fetch(makeURL());
                if (!response.ok) {
                    alert('Access was: "Failed to connect');
                    return;
                }
                const data = await response.json();
                alert(`Access was: ${data['result']}`);
            } catch (error) {
                alert('Access was: "Failed to connect');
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
            navigate("/confirmation")
        }
    
    }
    return (
        <>
        <form className="forms" onSubmit={handleSubmit}>
        <label>Nickname
            <input placeholder="Nickname" className="input_field" type="text" value={nickname} onChange={(e) => setNickname(e.target.value)}/>
            {errors.nickname && <p className="text-red-500 text-sm">{errors.nickname}</p>}
        </label>
        <br/>
        <label>Email
            <input placeholder="uni-id@taltech.ee" className="input_field" type="text" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="current-password"/>
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </label>    
        <br/>
        <label>Password
            <input placeholder="Password" className="input_field" type="text" value={password} onChange={(e) => setPassword(e.target.value)}/>
            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
        </label> 
        <br/>
        <label>Repeat password
            <input placeholder="Repeat password" className="input_field" type="text" value={repeat_password} onChange={(e) => setRepeatPassword(e.target.value)}/>
            {errors.repeat_password && <p className="text-red-500 text-sm">{errors.repeat_password}</p>}
        </label> 
        <p><input  className="submit" type="submit" value="Register account"/></p>
        <a href="login">Sign in</a>
        </form>
        <NavLink style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginTop: '2vh'}} className={({isActive}) => (isActive ? "active" : "nav-links")} to='../'>Go to Home</NavLink>
        </>

    )
}
  
export default SignUp;