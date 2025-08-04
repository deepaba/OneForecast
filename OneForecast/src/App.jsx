import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import Services from "./components/Services";
import Contact from "./components/Contact";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
       <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contactus" element={<Contact />} />
          <Route path="/aboutus" className="flex flex-grow" element={<About />} />
        </Routes>
      </main>
      <Footer />
      </div>
    </Router>
  );
}

export default App;