import { useEffect, useState } from "react";
import "./PetList.css";

export default function PetList() {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/pets")
      .then(res => res.json())
      .then(data => setPets(data));
  }, []);

  return (
    <div className="pets">
      {pets.map((pet, index) => (
        <div className="pet-card" key={index}>
          <h3>{pet.name}</h3>
          <p>{pet.type}</p>
        </div>
      ))}
    </div>
  );
}
