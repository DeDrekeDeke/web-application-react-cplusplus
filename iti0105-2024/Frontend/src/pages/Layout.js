import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/iti0105-2024/public">Home</Link>
          </li>
          <li>
            <Link to="/GetPack">Get Pack</Link>
          </li>
          <li>
            <Link to="/Shop">Shop</Link>
          </li>
          <li>
            <Link to="/Profile">Profile</Link>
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

export default Layout;