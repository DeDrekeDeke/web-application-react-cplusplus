import './NavBar.css';
import { NavLink } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.css";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

const NavBar = () => {
    return (
        <>
            <nav className='navbar'>
                <div className='nav-links '>
                    <Row>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../'>Home</NavLink></Col>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../getpack'>Get Pack</NavLink></Col>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../shop'>Shop</NavLink></Col>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../profile'>Profile</NavLink></Col>
                    </Row>
                </div>
            </nav>
        </>
    )
};
export default NavBar;