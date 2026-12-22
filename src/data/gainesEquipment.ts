// Display values are pedagogical, not sizing instructions. Four apartments share two column pairs.
export const GAINES_APARTMENTS = [
  { id: "A1", label: "Logement 1", meter: { x: 467, y: 266 }, frame: "325 122 300 218", beforeFlow: 352, afterFlow: 351, beforeSetting: "3,5", afterSetting: "3,5" },
  { id: "A2", label: "Logement 2", meter: { x: 1208, y: 266 }, frame: "1060 122 300 218", beforeFlow: 348, afterFlow: 349, beforeSetting: "3,5", afterSetting: "3,5" },
  { id: "A3", label: "Logement 3", meter: { x: 467, y: 598 }, frame: "325 454 300 218", beforeFlow: 10, afterFlow: 350, beforeSetting: "0,1", afterSetting: "3,5" },
  { id: "A4", label: "Logement 4", meter: { x: 1208, y: 598 }, frame: "1060 454 300 218", beforeFlow: 362, afterFlow: 352, beforeSetting: "3,5", afterSetting: "3,5" },
] as const;

export const GAINES_EQUIPMENT_COUNTS = { columnPairs: 2, apartmentMeters: 4, branchValves: 4, measuringCasesBefore: 0, measuringCasesDuringStudy: 1, measuringCasesAfter: 0 } as const;
