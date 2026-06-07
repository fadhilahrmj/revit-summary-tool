import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

export async function exportExcel(data) {
  if (!data || data.length === 0) {
    alert("No data to export");
    return;
  }

  const workbook = new ExcelJS.Workbook();

  workbook.creator = "Revit Summary Tool";
  workbook.created = new Date();

  const worksheet =
    workbook.addWorksheet("Summary");

  const floorColumns = Object.keys(data[0]).filter(
    (key) =>
      key !== "項目" &&
      key !== "MARK" &&
      key !== "TOTAL"
  );

  worksheet.columns = [
    {
      header: "項目",
      key: "項目",
      width: 30,
    },
    {
      header: "MARK",
      key: "MARK",
      width: 12,
    },

    ...floorColumns.map((floor) => ({
      header: floor,
      key: floor,
      width: 10,
    })),

    {
      header: "TOTAL",
      key: "TOTAL",
      width: 12,
    },
  ];

  // =========================
  // HEADER
  // =========================

  const headerRow =
    worksheet.getRow(1);

  headerRow.height = 24;

  headerRow.font = {
    name: "Times New Roman",
    size: 12,
    bold: true,
  };

  headerRow.alignment = {
    horizontal: "center",
    vertical: "middle",
  };

  headerRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: "D9EAF7",
    },
  };

  // =========================
  // DATA
  // =========================

  data.forEach((row) => {
    worksheet.addRow(row);
  });

  // =========================
  // MERGE ITEM CELLS
  // =========================

  let startRow = 2;

  for (
    let i = 0;
    i < data.length;
    i++
  ) {
    const currentItem =
      data[i].項目;

    const nextItem =
      data[i + 1]?.項目;

    if (
      currentItem !== nextItem
    ) {
      const endRow = i + 2;

      if (endRow > startRow) {
        worksheet.mergeCells(
          `A${startRow}:A${endRow}`
        );

        worksheet.getCell(
          `A${startRow}`
        ).alignment = {
          horizontal: "center",
          vertical: "middle",
          wrapText: true,
        };
      }

      startRow = endRow + 1;
    }
  }

  // =========================
  // TOTAL ROW
  // =========================

  const totalRow = {
    項目: "TOTAL",
    MARK: "",
  };

  floorColumns.forEach((floor) => {
    totalRow[floor] = data.reduce(
      (sum, row) =>
        sum +
        Number(
          row[floor] || 0
        ),
      0
    );
  });

  totalRow.TOTAL = data.reduce(
    (sum, row) =>
      sum +
      Number(
        row.TOTAL || 0
      ),
    0
  );

  worksheet.addRow(totalRow);

  // =========================
  // STYLING
  // =========================

  worksheet.eachRow(
    (row, rowNumber) => {
      row.alignment = {
        horizontal: "center",
        vertical: "middle",
      };

      row.font = {
        name: "Times New Roman",
        size: 11,
      };

      row.eachCell(
        (cell, colNumber) => {
          cell.border = {
            top: {
              style: "thin",
            },
            bottom: {
              style: "thin",
            },
            left: {
              style: "thin",
            },
            right: {
              style: "thin",
            },
          };

          if (colNumber === 1) {
            cell.font = {
              name: "Times New Roman",
              size: 11,
              bold: true,
            };
          }

          if (
            rowNumber > 1 &&
            colNumber > 2 &&
            colNumber <
              worksheet.columnCount &&
            Number(cell.value) > 0
          ) {
            cell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: {
                argb: "D9D9D9",
              },
            };
          }
        }
      );
    }
  );

  // =========================
  // TOTAL ROW STYLE
  // =========================

  const lastRow =
    worksheet.lastRow;

  lastRow.font = {
    name: "Times New Roman",
    bold: true,
    size: 12,
  };

  lastRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: "FFF2CC",
    },
  };

  // =========================
  // FREEZE HEADER
  // =========================

  worksheet.views = [
    {
      state: "frozen",
      ySplit: 1,
    },
  ];

  // =========================
  // AUTO FILTER
  // =========================

  worksheet.autoFilter = {
    from: "A1",
    to: worksheet.getCell(
      1,
      worksheet.columnCount
    ).address,
  };

  // =========================
  // AUTO WIDTH
  // =========================

  worksheet.columns.forEach(
    (column) => {
      let maxLength = 10;

      column.eachCell(
        {
          includeEmpty: true,
        },
        (cell) => {
          const length = String(
            cell.value ?? ""
          ).length;

          if (
            length > maxLength
          ) {
            maxLength = length;
          }
        }
      );

      column.width =
        maxLength + 3;
    }
  );

  // =========================
  // PAGE SETUP
  // =========================

  worksheet.pageSetup = {
    orientation:
      "landscape",
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0,
    paperSize: 9,
  };

  worksheet.headerFooter = {
    differentFirst: false,
    oddFooter:
      "&LRevit Summary&RPage &P of &N",
  };

  // =========================
  // EXPORT
  // =========================

  const buffer =
    await workbook.xlsx.writeBuffer();

  saveAs(
    new Blob([buffer]),
    "Revit_Summary.xlsx"
  );
}