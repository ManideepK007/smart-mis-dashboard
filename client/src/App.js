import { useEffect, useState } from "react";
import { getData } from "./services/api";
import Upload from "./components/Upload";
import DataTable from "./components/DataTable";
import SearchBar from "./components/SearchBar";
import Stats from "./components/Stats";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await getData();
    setData(res.data.data || res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center">MIS Dashboard</h2>

      <Stats />
      <Upload refresh={fetchData} />
      <SearchBar setData={setData} />
      <DataTable data={data} />
    </div>
  );
}

export default App;