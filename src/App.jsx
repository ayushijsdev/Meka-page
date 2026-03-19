import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Industry from "./components/Industry/Industry";
import Toolkit from "./Components/Toolkit/Toolkit";
import Partners from "./Components/partners/partners";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <div className="page">

      <div className="hero-wrapper">
        <div className="hero-box">
          <Navbar />
          <Hero />
        </div>
      </div>

      <Services />
      <Industry />
      <Toolkit />
      <Partners />
      <About />
      <Contact />
      <Footer />

    </div>
  );
}

export default App;