import { useState, useEffect } from "react";
import { NavLink } from 'react-router-dom';
import './Login.css';
import './Home.css';

const useLoginAPI = (value, serviceAddress) =>  {
    const [val, setVal] = useState("");
    const makeURL = (value) => {
        const resource = "signup/" + value;
        return new URL(resource, serviceAddress);
    };
    useEffect(() => {
        const signup = async () => {
            try {
                const response = await fetch(makeURL(value));
                if (!response.ok) {
                    throw new Error('NETWORK RESPONSE WAS INCORRECT');
                }
                const data = await response.json();
                setVal(data["result"]);
            } catch (error) {
                setVal("Failed to connect")
            }
        };
        signup();
    }, [value, serviceAddress]);
    return val
}
function SignUp() {
    const [nickname, setNickname] = useState("");
    const changed_nickname = useLoginAPI(nickname, "http://127.0.0.1:8080")
    const [email, setEmail] = useState("");
    const changed_email = useLoginAPI(email, "http://127.0.0.1:8080")
    const [password, setPassword] = useState("");
    const changed_password = useLoginAPI(password, "http://127.0.0.1:8080")
    const handleSubmit = (event) => {
        event.preventDefault();
        alert(`Access was: ${changed_nickname}, ${changed_email}, ${changed_password}`)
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
            <input placeholder="Password" className="input_field" type="text" value={password} onChange={(e) => setPassword(e.target.value)}/>
        </label> 
        <br/>
        <label>Repeat password
            <input placeholder="Repeat password" className="input_field" type="text"/>
        </label> 
        <p><input className="submit" type="submit" value="Register account"/></p>
        <a href="login">Sign in</a>
        </form>
        <NavLink style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginTop: '2vh'}} className={({isActive}) => (isActive ? "active" : "nav-links")} to='../'>Go to Home</NavLink>
        </>
    )
}
  
export default SignUp;