import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Forfaits from "./pages/Forfaits";
import ForfaitDetail from "./components/ForfaitDetail";
import Apropos from "./pages/Apropos";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/forfaits" element={<Forfaits />} />
            <Route path="/forfait/:id" element={<ForfaitDetail />} />
            <Route path="/apropos" element={<Apropos />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
