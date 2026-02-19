import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getForfaits } from "../services/forfaitService";

const ForfaitDetail = () => {
  const { id } = useParams();
  const [forfait, setForfait] = useState(null);

  useEffect(() => {
    getForfaits().then((data) => {
      const found = data.find((f) => f.id == id);
      setForfait(found);
    });
  }, [id]);

  if (!forfait) {
    return <p className="p-6">Forfait introuvable</p>;
  }

  return (
    <div className="p-6 max-w-xl mx-auto border rounded">
      <h1 className="text-2xl font-bold text-blue-900 mb-4">{forfait.nom}</h1>

      <p className="mb-2 text-blue-900">{forfait.description}</p>
      <p className="font-semibold text-red-600">Prix : {forfait.prix} $</p>
      <p className="text-blue-900">Catégorie : {forfait.categorie}</p>

      <Link
        to="/forfaits"
        className="inline-block mt-4 text-blue-600 cursor-pointer hover:underline"
      >
        ← Retour aux forfaits
      </Link>
    </div>
  );
};

export default ForfaitDetail;
