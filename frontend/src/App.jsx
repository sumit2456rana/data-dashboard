import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { getUniqueFilters } from "./utils/parseFilters";
import ChartPanel from "./components/ChartPanel";

function App() {
  const [allData, setAllData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filters, setFilters] = useState({});
  const [selectedFilters, setSelectedFilters] = useState({
    "End Year": "All",
    Topics: "All",
    Sector: "All",
    Region: "All",
    PEST: "All",
    Source: "All",
    City: "All",
    Country: "All",
  });

  const fetchData = async () => {
    try {
      const resp = await fetch("http://localhost:8000/api/data");
      const jsonData = await resp.json();
      setAllData(jsonData);
      setFilteredData(jsonData);
      setFilters(getUniqueFilters(jsonData));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const filtered = allData.filter((item) => {
      return Object.entries(selectedFilters).every(([label, value]) => {
        if (value === "All") return true;
        const keyMap = {
          "End Year": "end_year",
          Topics: "topic",
          Sector: "sector",
          Region: "region",
          PEST: "pestle",
          Source: "source",
          City: "city",
          Country: "country",
        };
        return item[keyMap[label]] === value;
      });
    });
    setFilteredData(filtered);
  }, [selectedFilters, allData]);

  const handleFilterChange = (key, value) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
  };
  return (
    <div className="p-3.5 bg-gray-950 text-white">
      <Navbar />
      <div className="min-h-screen flex mt-3.5">
        <aside className="w-1/4">
          <Sidebar
            filters={filters}
            selected={selectedFilters}
            onChange={handleFilterChange}
          />
        </aside>
        <main className="w-3/4 grid grid-cols-2 gap-3.5 ml-3.5">
          <ChartPanel data={filteredData} />
        </main>
      </div>
    </div>
  );
}

export default App;
