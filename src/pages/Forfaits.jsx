import { useEffect, useState } from "react";
import { BsToggleOn } from "react-icons/bs";
import {
  getForfaits,
  addForfait,
  deleteForfait,
} from "../services/forfaitService";

import ForfaitForm from "../components/ForfaitForm";
import ForfaitItem from "../components/ForfaitItem";

const Forfaits = () => {
  const [forfaits, setForfaits] = useState([]);
  const [showForm, setShowForm] = useState(true);
  const [forfaitEnEdition, setForfaitEnEdition] = useState(null);

  const loadForfaits = async () => {
    const data = await getForfaits();
    setForfaits(data);
  };

  useEffect(() => {
    loadForfaits();
  }, []);

  const handleAdd = async (forfait) => {
    await addForfait(forfait);
    loadForfaits();
  };

  const handleDelete = async (id) => {
    await deleteForfait(id);
    loadForfaits();
  };

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <h1 className="text-xl text-blue-900 font-bold">
          Gestion des forfaits
        </h1>

        <BsToggleOn
          size={26}
          onClick={() => setShowForm(!showForm)}
          className={`cursor-pointer transition-transform ${
            showForm ? "text-green-600" : "text-gray-400 rotate-180"
          }`}
        />
      </div>

      {showForm && (
        <ForfaitForm onSubmit={handleAdd} forfait={forfaitEnEdition} />
      )}

      <div className="mt-6">
        {forfaits.map((f) => (
          <ForfaitItem
            // key={f.id}
            key={forfaitEnEdition ? forfaitEnEdition.id : f.id}
            forfait={f}
            onDelete={handleDelete}
            onEdit={() => setForfaitEnEdition(f)}
          />
        ))}
      </div>
    </div>
  );
};

export default Forfaits;
