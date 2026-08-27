export type OrunFormId = "gold" | "teal" | "violet";

export type OrunFormDefinition = {
  id: OrunFormId;
  color: string;
  motion: "sharp" | "flowing" | "pulsing";
  position: [number, number, number];
  closeUpPosition: [number, number, number];
  closeUpLookAt: [number, number, number];
  revealAt: number;
  praiseName: string;
  praiseContext: string;
  proverb: string;
  translation: string;
  meaning: string;
};

/** Approved contextual material supplied by the project owner for the clickable Òrun presences. */
export const orunForms: OrunFormDefinition[] = [
  {
    id: "gold",
    color: "#f4d35e",
    motion: "sharp",
    position: [-2.25, 8.15, -3.45],
    closeUpPosition: [-2.46, 8.47, -1.42],
    closeUpLookAt: [-2.25, 8.15, -3.45],
    revealAt: 0.73,
    praiseName: "Àjàgùnmàlè",
    praiseContext: "A powerful and respected person, often used to praise someone seen as strong or formidable.",
    proverb: "Bí agbadò bá gbóná, àgbàdo ò leè ta",
    translation: "If the frying pan is not hot, the corn cannot pop.",
    meaning: "Success takes hard work and endurance.",
  },
  {
    id: "teal",
    color: "#4fd1c5",
    motion: "flowing",
    position: [0, 8.62, -4.15],
    closeUpPosition: [0, 8.92, -2.04],
    closeUpLookAt: [0, 8.62, -4.15],
    revealAt: 0.82,
    praiseName: "Àríké",
    praiseContext: "Someone precious and cherished.",
    proverb: "Ilé la ti n ko eso re ode",
    translation: "Charity begins at home.",
    meaning: "Your behavior outside is a reflection of your family background.",
  },
  {
    id: "violet",
    color: "#c65ce3",
    motion: "pulsing",
    position: [2.25, 9.05, -4.85],
    closeUpPosition: [2.42, 9.25, -2.68],
    closeUpLookAt: [2.25, 9.05, -4.85],
    revealAt: 0.91,
    praiseName: "Àjàlá",
    praiseContext: "Associated with greatness and distinction.",
    proverb: "Ile oba t'o jo, ewa lo busi",
    translation: "When a king's palace burns down, the rebuilt palace is more beautiful.",
    meaning: "Good things can come out of bad situations; creativity grows after hard times.",
  },
];

export function getOrunForm(id: OrunFormId | null) {
  return id ? orunForms.find((form) => form.id === id) ?? null : null;
}
