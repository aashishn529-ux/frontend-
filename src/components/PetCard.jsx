import { Link } from "react-router-dom";

export default function PetCard({ pet }) {
  return (
    <div className="bg-white shadow p-4 rounded">
      <h3 className="text-xl font-bold">{pet.name}</h3>
      <p>{pet.breed}</p>
      <Link to={`/pets/${pet._id}`} className="text-blue-600">
        View Details
      </Link>
    </div>
  );
}
