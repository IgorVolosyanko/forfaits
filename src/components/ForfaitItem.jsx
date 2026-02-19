import { FaTimes, FaEye, FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";

const ForfaitItem = ({ forfait, onDelete, onEdit }) => (
  <div className="border rounded text-blue-900 p-3 mt-3">
    <div className="flex justify-between items-center">
      <h3 className="font-bold">{forfait.nom}</h3>

      <div className="flex gap-3">
        <Link to={`/forfait/${forfait.id}`} className="text-blue-900">
          <FaEye />
        </Link>
        <FaEdit className="text-blue-600 cursor-pointer" onClick={onEdit} />
        <FaTimes
          className="text-red-600 cursor-pointer"
          onClick={() => onDelete(forfait.id)}
        />
      </div>
    </div>

    <p>{forfait.description}</p>
    <p>{forfait.prix} $</p>
    <p>{forfait.categorie}</p>
  </div>
);

export default ForfaitItem;
