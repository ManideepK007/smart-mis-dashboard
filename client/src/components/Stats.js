import { useEffect, useState } from "react";
import { getStats } from "../services/api";

function Stats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getStats().then((res) => setStats(res.data));
  }, []);

  return (
    <div className="card p-3 mb-3">
      <h5>Total Records: {stats?.totalRecords || 0}</h5>
    </div>
  );
}

export default Stats;