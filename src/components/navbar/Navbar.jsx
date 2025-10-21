import { Link } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => {
  return (
    <div className="navbar">
      <h2>Logo</h2>
      <ul>
        <li>
          <Link to={"all-user"}>AllUser</Link>
        </li>
        <li>
          <Link to={"create-user"}>Create user</Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;

const data = [{ name: "user" }];

console.log([...data, { name: "Salom" }]);
