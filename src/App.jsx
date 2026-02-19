import "./App.css";
import Laugth from "./pages/LaugthPage/Laugth";
import Home from "./pages/HomePage/Home";
import About from "./pages/AboutPage/About";
import Contact from "./pages/ContactPage/Contact";
import Container from "./Components/Container/Container";
import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Container>
            <Home />
          </Container>
        }
      />
      <Route
        path="laugh"
        element={
          <Container>
            <Laugth />
          </Container>
        }
      />
      <Route
        path="/contact"
        element={
          <Container>
            <Contact />
          </Container>
        }
      />
      <Route
        path="/about"
        element={
          <Container>
            <About />
          </Container>
        }
      />
    </Routes>
  );
};

export default App;
