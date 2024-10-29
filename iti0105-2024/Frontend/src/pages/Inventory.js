import './NavBar.css';
import { NavLink } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.css";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

const Inventory = () => {
    return (
      <>
      <nav className='navbar'>
          <div className='nav-links'>
            <Row>
              <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../'>Home</NavLink></Col>
              <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../getpack'>Get Pack</NavLink></Col>
              <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../shop'>Shop</NavLink></Col>
              <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../inventory'>Inventory</NavLink></Col>
            </Row>
          </div>
      </nav>
      <h1 style={{color: 'white'}}>Inventory</h1> 
      <NavLink style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px'}} className={({isActive}) => (isActive ? "active" : "nav-links")} to='../profile'>Profile</NavLink>
      </>
    );
  };
  
  export default Inventory;