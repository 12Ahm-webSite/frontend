import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./i18n";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import SignUp from "./pages/SignUp";
import FieldGuidesPage from "./pages/FieldGuides";
import GeologyPage from "./pages/Geology";
import PlansPage from "./pages/Plans";
import LiveTourPage from "./pages/LiveTour";
import GrainVignette, { GeologyMarquee } from "./components/Enhancements";

function App() {
  return (
    <BrowserRouter>
      <GrainVignette />
      <Nav />
      <GeologyMarquee />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/field-guides" element={<FieldGuidesPage />} />
        <Route path="/geology" element={<GeologyPage />} />
        <Route path="/plans" element={<PlansPage />} />
        <Route path="/live-tour" element={<LiveTourPage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<Hero />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;