import './NavBar.css';
import { NavLink } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.css";
import NavBar from './NavBar';

const Profile = () => {
  return (
    <>
    <NavBar />
    <h1 style={{color: 'white'}}>Profile</h1> 
    <NavLink style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px'}} className={({isActive}) => (isActive ? "active" : "nav-links")} to='../inventory'>Go to inventory</NavLink>
    <NavLink style={{marginTop: '6vh', maxHeight: 'max-content', backgroundColor: '#4F0063', border: 'solid #DB00FF 2px'}} className={({isActive}) => (isActive ? "active" : "nav-links")} to='../signup_login'>Log Out</NavLink>
    </>
  );
  }
  
  export default Profile;