import { useState } from "react";
import ReactDOM from 'react-dom/client';
import { NavLink } from 'react-router-dom';
import './SignUp_LogIn.css';

function SignUpLogIn() {
    const [name, setName] = useState("");
    const handleSubmit = (event) => {
        event.preventDefault();
    //alert(`The name you entered was: ${name}`)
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
root.render(<SignUpLogIn />);
  
export default SignUpLogIn;