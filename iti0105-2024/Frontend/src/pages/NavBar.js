import { Outlet, Link } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/iti0105-2024/public">Home page</Link>
          </li>
          <li>
            <Link to="/GetPack">Get Pack page</Link>
          </li>
          <li>
            <Link to="/Shop">Shop page</Link>
          </li>
          <li>
            <Link to="/Profile">Profile page</Link>
            <li>
            <Link to="/Inventory">Inventory page</Link>
            </li>
          </li>
        </ul>
      </nav>

      <Outlet />
    </>
  )
};

export default NavBar;