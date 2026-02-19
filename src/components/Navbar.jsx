import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4 text-white flex gap-6">
      <Link to="/">Accueil</Link>
      <Link to="/forfaits">Forfaits</Link>
      <Link to="/apropos">À propos</Link>
    </nav>
  );
};

export default Navbar;
