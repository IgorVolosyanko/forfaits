import { useEffect, useState } from "react";

const ForfaitForm = ({ onSubmit, forfait }) => {
  const [form, setForm] = useState({
    nom: "",
    description: "",
    prix: "",
    categorie: "",
  });

  useEffect(() => {
    if (forfait) setForm(forfait);
  }, [forfait]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ nom: "", description: "", prix: "", categorie: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mb-6">
      <input
        name="nom"
        placeholder="Nom du forfait"
        value={form.nom}
        onChange={handleChange}
        className="input-form"
      />

      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="input-form"
      />

      <input
        name="prix"
        type="number"
        placeholder="Prix"
        value={form.prix}
        onChange={handleChange}
        className="input-form"
      />

      <input
        name="categorie"
        placeholder="Catégorie"
        value={form.categorie}
        onChange={handleChange}
        className="input-form"
      />

      <button className="bg-green-500 text-white px-4 py-2 rounded">
        {forfait ? "Modifier" : "Ajouter"}
      </button>
    </form>
  );
};

export default ForfaitForm;
