const holidayList = [
  { img: "/images/arjun.jpg", name: "Diwali", date: "12-09-2025" },
  { img: "/images/arjun.jpg", name: "Diwali", date: "12-09-2025" },
  { img: "/images/arjun.jpg", name: "Diwali", date: "12-09-2025" },
  { img: "/images/arjun.jpg", name: "Diwali", date: "12-09-2025" },
  { img: "/images/arjun.jpg", name: "Diwali", date: "12-09-2025" },
  { img: "/images/arjun.jpg", name: "Diwali", date: "12-09-2025" },
  { img: "/images/arjun.jpg", name: "Diwali", date: "12-09-2025" },
  { img: "/images/arjun.jpg", name: "Diwali", date: "12-09-2025" },
  { img: "/images/arjun.jpg", name: "Diwali", date: "12-09-2025" },
];

export default function Holiday() {
  return (
    <div className="border rounded-lg p-4 h-full bg-white">
      <h2 className="text-lg mb-6 font-semibold text-gray-800">
        Holidays
      </h2>

      {/* Scrollable list */}
      <div className="max-h-68 overflow-y-auto pr-1">
        {holidayList.map((person, idx) => (
          <div key={idx} className="flex items-center mb-3 last:mb-0">
            <img
              src={person.img}
              alt={person.name}
              className="w-10 h-10 rounded-full object-cover border"
            />
            <div className="ml-3">
              <div className="text-sm font-medium text-gray-800">
                {person.name}
              </div>
              <div className="text-xs text-gray-500">{person.date}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
