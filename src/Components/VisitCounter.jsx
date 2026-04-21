import { useEffect, useState } from "react";

const VisitCounter = () => {
  const [count, setCount] = useState(null);

  useEffect(() => {
    fetch("https://api.countapi.xyz/hit/maniharshith-portfolio/homepage_visits")
      .then((response) => response.json())
      .then((data) => setCount(data.value))
      .catch((error) => console.error("Error fetching visit count:", error));
  }, []);

  return (
    <div>
      <h1 className="text-white">Welcome to My Portfolio</h1>
      <p className="text-white">This page has been viewed <strong>{count !== null ? count : "..."}</strong> times.</p>
    </div>
  );
};

export default VisitCounter;