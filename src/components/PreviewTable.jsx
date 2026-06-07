function PreviewTable({ data }) {
  if (!data || data.length === 0) {
    return null;
  }

  const headers = Object.keys(data[0]);

  return (
    <div
      style={{
        width: "100%",
        marginTop: "30px",
        borderRadius: "16px",
        overflow: "hidden",
        background: "#161b2e",
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
      }}
    >
      <div
        style={{
          padding: "16px",
          fontSize: "20px",
          fontWeight: "bold",
          borderBottom: "1px solid #2a3152",
        }}
      >
        Summary Preview
      </div>

      <div
        style={{
          overflowX: "auto",
          maxHeight: "700px",
          overflowY: "auto",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            minWidth: "1200px",
          }}
        >
          <thead
            style={{
              position: "sticky",
              top: 0,
              zIndex: 10,
            }}
          >
            <tr
              style={{
                background: "#202847",
              }}
            >
              {headers.map((header) => (
                <th
                  key={header}
                  style={{
                    padding: "12px",
                    border: "1px solid #313a63",
                    whiteSpace: "nowrap",
                    textAlign: "center",
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                style={{
                  background:
                    rowIndex % 2 === 0
                      ? "#161b2e"
                      : "#1a2037",
                }}
              >
                {headers.map((header) => (
                  <td
                    key={header}
                    style={{
                      padding: "10px",
                      border: "1px solid #313a63",
                      textAlign:
                        header === "項目" || header === "MARK"
                          ? "left"
                          : "center",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row[header] ?? 0}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PreviewTable;