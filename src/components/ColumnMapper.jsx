function ColumnMapper({ columns }) {
  return (
    <div style={{ marginTop: "20px", width: "500px" }}>
      <h3>Column Mapping</h3>

      <div>
        Floor Column
        <select style={{ width: "100%" }}>
          {columns.map((col) => (
            <option key={col}>{col}</option>
          ))}
        </select>
      </div>

      <div>
        Item Column
        <select style={{ width: "100%", marginTop: "10px" }}>
          {columns.map((col) => (
            <option key={col}>{col}</option>
          ))}
        </select>
      </div>

      <div>
        Count Column
        <select style={{ width: "100%", marginTop: "10px" }}>
          {columns.map((col) => (
            <option key={col}>{col}</option>
          ))}
        </select>
      </div>

      <div>
        Mark Column
        <select style={{ width: "100%", marginTop: "10px" }}>
          {columns.map((col) => (
            <option key={col}>{col}</option>
          ))}
        </select>
      </div>

      <div>
        Filter Column
        <select style={{ width: "100%", marginTop: "10px" }}>
          {columns.map((col) => (
            <option key={col}>{col}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default ColumnMapper;