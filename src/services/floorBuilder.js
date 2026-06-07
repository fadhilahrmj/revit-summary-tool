export function normalizeFloor(floor) {
  if (!floor) return "";

  let value = String(floor).trim();

  if (value.startsWith("R")) {
    return value + "F";
  }

  if (!value.endsWith("F")) {
    return value + "F";
  }

  return value;
}

export function sortFloors(floors) {
  return [...floors].sort((a, b) => {
    const getValue = (floor) => {
      const value = floor.replace("F", "");

      if (value.startsWith("R")) {
        return 1000 + parseInt(value.replace("R", ""));
      }

      return parseInt(value);
    };

    return getValue(a) - getValue(b);
  });
}