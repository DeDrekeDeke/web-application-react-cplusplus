import { useState, useEffect } from "react";
import ReactDOM from 'react-dom/client';
import { NavLink } from 'react-router-dom';
import './Login.css';
const useLoginAPI = (value, serviceAddress) =>  {
    const [val, setVal] = useState("");
    const makeURL = (value) => {
        const resource = "login/" + value;
        return new URL(resource, serviceAddress);
    };
    useEffect(() => {
        const login = async () => {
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
        login();
    }, [value, serviceAddress]);
    return val
}
function Login() {
    const [name, setName] = useState("");
    const changed = useLoginAPI(name, "http://127.0.0.1:8080")
    const handleSubmit = (event) => {
        event.preventDefault();
        alert(`Access was: ${changed}`)
    }
    return (
        <>
        <form className="forms" onSubmit={handleSubmit}>
        <p>Enter data</p>
            <label>
                <input className="input_field" type="text" value={name} onChange={(e) => setName(e.target.value)}/>
            </label>
            <p><input className="submit" type="submit" /></p>
        </form>
        <NavLink style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginTop: '2vh'}} className={({isActive}) => (isActive ? "active" : "nav-links")} to='../'>Go to Home</NavLink>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Login />);
  
export default Login;