function DataTable({ data }) {
  if (!data.length) return <p>No data available</p>;

  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          {Object.keys(data[0].data || {}).map((key) => (
            <th key={key}>{key}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            {Object.values(row.data || {}).map((val, i) => (
              <td key={i}>{val}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;