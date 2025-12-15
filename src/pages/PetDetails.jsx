export default function PetDetails() {
  return (
    <div className="max-w-4xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      <img
        src="https://placedog.net/600"
        className="rounded-2xl shadow-lg"
        alt="pet"
      />

      <div>
        <h2 className="text-3xl font-bold mb-2">Buddy</h2>
        <p className="text-gray-600 mb-4">
          Friendly, vaccinated, and ready for adoption.
        </p>

        <ul className="space-y-2">
          <li>🐕 Type: Dog</li>
          <li>🎂 Age: 2 Years</li>
          <li>📍 Location: Bangalore</li>
        </ul>

        <button className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700">
          Adopt Me ❤️
        </button>
      </div>
    </div>
  );
}
