import { useState } from "react";
import { NavLink } from 'react-router-dom';
import './Login.css';
import './Home.css';


function SignUp() {
    const [nickname, setNickname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [repeat_password, setRepeatPassword] = useState("");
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
        if (password === repeat_password) {
            signup().then();
        } else {
            alert("Repeated Password doesnt equal Password");
        }
    }
    return (
        <>
        <form className="forms" onSubmit={handleSubmit}>
        <label>Nickname
            <input placeholder="Nickname" className="input_field" type="text" value={nickname} onChange={(e) => setNickname(e.target.value)}/>
        </label>
        <br/>
        <label>Email
            <input placeholder="uni-id@taltech.ee" className="input_field" type="text" value={email} onChange={(e) => setEmail(e.target.value)}/>
        </label>    
        <br/>
        <label>Password
            <input placeholder="Password" className="input_field" type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
        </label> 
        <br/>
        <label>Repeat password
            <input placeholder="Repeat password" className="input_field" type="password" value={repeat_password} onChange={(e) => setRepeatPassword(e.target.value)}/>
        </label> 
        <p><input className="submit" type="submit" value="Register account"/></p>
        <a href="login">Sign in</a>
        </form>
        <NavLink style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginTop: '2vh'}} className={({isActive}) => (isActive ? "active" : "nav-links")} to='../'>Go to Home</NavLink>
        </>
    )
}
  
export default SignUp;