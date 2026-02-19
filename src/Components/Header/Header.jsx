import { Link } from "react-router-dom";
import classes from "./header.module.css";
import Container from "../Container/Container";
const Header = () => {
  return (
    <Container>
      <nav className={classes.nav}>
        <h1 className={classes.Logo}>Jokers</h1>
        <ul className={classes.menu}>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/laugh">Laugth</Link>
          </li>
          <li>
            <Link to="/contact">Contact us</Link>
          </li>
        </ul>
      </nav>
    </Container>
  );
};
export default Header;
