import { useState } from "react";
import Papa from "papaparse";
import PreviewTable from "./PreviewTable";
import { exportExcel } from "../services/excelExporter";

function UploadZone() {
  const [fileName, setFileName] = useState("");
  const [summaryData, setSummaryData] = useState([]);
  const [floorCount, setFloorCount] = useState(0);

  function buildItem(comment, filter) {
    const suffix =
      filter && String(filter).trim() !== ""
        ? String(filter).trim().toUpperCase()
        : "B";

    return `${comment} (${suffix})`;
  }

  function floorSort(a, b) {
    const getValue = (floor) => {
      const f = String(floor).replace("F", "");

      if (f.startsWith("R")) {
        return 100 + Number(f.replace("R", ""));
      }

      return Number(f);
    };

    return getValue(a) - getValue(b);
  }

  const processCSV = (file) => {
    if (!file) return;

    setFileName(file.name);

    Papa.parse(file, {
      skipEmptyLines: true,

      complete: (results) => {
        const allRows = results.data;

        const headerIndex = allRows.findIndex(
          (row) =>
            Array.isArray(row) &&
            row.some(
              (cell) =>
                String(cell).includes("Comment") ||
                String(cell).includes("Comments") ||
                String(cell).includes("Count")
            )
        );

        if (headerIndex < 0) {
          alert("Header not found");
          return;
        }

        const headers = allRows[headerIndex];

        const rows = allRows
          .slice(headerIndex + 1)
          .filter((row) => row.length > 0)
          .map((row) => {
            const obj = {};

            headers.forEach((header, i) => {
              obj[header] = row[i];
            });

            return obj;
          });

        const grouped = {};
        const floorSet = new Set();

        rows.forEach((row) => {
          const floor = String(
            row["Level(Filter)"] || ""
          ).trim();

          // Ignore Grand Total row
          if (
            floor.startsWith(
              "Grand total"
            )
          ) {
            return;
          }

          const comment =
            row["Comments"] ||
            row["Comment"] ||
            "";

          const filter =
            row["Filter"] || "";

          const mark =
            row["Mark"] || "";

          const count =
            Number(row["Count"] || 0);

          if (!comment || !mark) return;

          floorSet.add(floor);

          const item =
            buildItem(comment, filter);

          const key =
            item + "|" + mark;

          if (!grouped[key]) {
            grouped[key] = {
              項目: item,
              MARK: mark,
              floors: {},
            };
          }

          if (!grouped[key].floors[floor]) {
            grouped[key].floors[floor] = 0;
          }

          grouped[key].floors[floor] += count;
        });

        const floorColumns = [...floorSet]
          .filter(Boolean)
          .sort(floorSort);

        const result = Object.values(grouped).map(
          (item) => {
            const row = {
              項目: item.項目,
              MARK: item.MARK,
            };

            let rowTotal = 0;

            floorColumns.forEach((floor) => {
              const value =
                item.floors[floor] || 0;

              row[
                floor.endsWith("F")
                  ? floor
                  : `${floor}F`
              ] = value;

              rowTotal += value;
            });

            row.TOTAL = rowTotal;

            return row;
          }
        );

        result.sort((a, b) =>
          a.項目.localeCompare(
            b.項目,
            undefined,
            { numeric: true }
          )
        );

        setSummaryData(result);
        setFloorCount(
          floorColumns.length
        );
      },
    });
  };

  const downloadExcel = async () => {
    if (!summaryData.length) {
      alert("No data found");
      return;
    }

    await exportExcel(summaryData);
  };

  const totalQuantity =
    summaryData.reduce(
      (sum, row) =>
        sum + (row.TOTAL || 0),
      0
    );

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1400px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "24px",
      }}
    >
      <label
        style={{
          width: "100%",
          maxWidth: "1100px",
          height: "220px",
          border:
            "4px dashed #5f7cff",
          borderRadius: "32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          background:
            "linear-gradient(145deg,#1d264d,#28345f)",
          color: "white",
          fontSize: "30px",
          fontWeight: "700",
          boxShadow:
            "0 20px 60px rgba(0,0,0,.35)",
        }}
      >
        <input
          type="file"
          accept=".csv"
          style={{ display: "none" }}
          onChange={(e) =>
            processCSV(
              e.target.files[0]
            )
          }
        />

        {fileName
          ? `✅ ${fileName}`
          : "📁 Select Revit CSV"}
      </label>

      <button
        onClick={downloadExcel}
        style={{
          padding: "16px 40px",
          border: "none",
          borderRadius: "16px",
          background:
            "linear-gradient(135deg,#4c66ff,#7989ff)",
          color: "white",
          cursor: "pointer",
          fontWeight: "700",
          fontSize: "18px",
        }}
      >
        ⬇ Download Excel
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(3,250px)",
          gap: "24px",
        }}
      >
        <div className="stat-card">
          <div>Total Items</div>
          <div
            style={{
              fontSize: "52px",
              fontWeight: "bold",
            }}
          >
            {summaryData.length}
          </div>
        </div>

        <div className="stat-card">
          <div>Total Quantity</div>
          <div
            style={{
              fontSize: "52px",
              fontWeight: "bold",
            }}
          >
            {totalQuantity.toLocaleString()}
          </div>
        </div>

        <div className="stat-card">
          <div>Floors</div>
          <div
            style={{
              fontSize: "52px",
              fontWeight: "bold",
            }}
          >
            {floorCount}
          </div>
        </div>
      </div>

      <PreviewTable data={summaryData} />
    </div>
  );
}

export default UploadZone;