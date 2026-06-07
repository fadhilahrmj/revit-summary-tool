import { buildItem, mergeMarks } from "./itemBuilder";
import { normalizeFloor, sortFloors } from "./floorBuilder";

export function buildSummary(rows, mapping) {
  const summary = {};

  const floors = new Set();

  rows.forEach((row) => {
    const floor = normalizeFloor(row[mapping.floor]);

    const comment = row[mapping.comment];
    const filter = row[mapping.filter];
    const mark = row[mapping.mark];
    const count = Number(row[mapping.count] || 0);

    const item = buildItem(comment, filter);

    floors.add(floor);

    if (!summary[item]) {
      summary[item] = {
        item,
        marks: [],
        floors: {},
      };
    }

    summary[item].marks.push(mark);

    if (!summary[item].floors[floor]) {
      summary[item].floors[floor] = 0;
    }

    summary[item].floors[floor] += count;
  });

  const floorList = sortFloors([...floors]);

  const result = Object.values(summary).map((row) => {
    const output = {
      項目: row.item,
      MARK: mergeMarks(row.marks),
    };

    let total = 0;

    floorList.forEach((floor) => {
      const value = row.floors[floor] || 0;

      output[floor] = value;

      total += value;
    });

    output.TOTAL = total;

    return output;
  });

  return {
    floors: floorList,
    rows: result,
  };
}