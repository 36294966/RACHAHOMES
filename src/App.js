import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import BookUs from "./Components/BookUs";
import ContactUs from "./Components/ContactUs";
import LearningMaterial from "./Components/LearningMaterial";
import HomePage from "./Components/HomePage";
import Footer from "./Components/Footer";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        {/* Main content area */}
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bookus" element={<BookUs />} />
            <Route path="/book-us" element={<BookUs />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/learning-material" element={<LearningMaterial />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
