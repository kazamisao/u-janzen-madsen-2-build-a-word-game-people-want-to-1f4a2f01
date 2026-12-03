// Doubletake — round data.
//
// Every round is one sentence the player builds from phrase tiles. The
// sentence reads correctly TWO ways because one tile holds a hinge word:
// a word with two meanings, and the rest of the sentence fits both. The
// tiles list is the full tray (answer tiles plus decoys); `answer` is the
// exact tile order that forms the sentence; `hinge` is the tile whose
// word carries both readings, explained by the two `meanings`.

const ROUNDS = [
  {
    clue: "Maria's lunch-break errand",
    tiles: ["After lunch,", "Maria", "went to", "the BANK", "and came back", "smiling.", "the office", "by bus"],
    answer: [0, 1, 2, 3, 4, 5],
    hinge: 3,
    meanings: [
      { tag: "MONEY", icon: "bank", text: "She visited the financial bank and withdrew some cash." },
      { tag: "RIVER", icon: "river", text: "She sat on the river bank and enjoyed the quiet." },
    ],
  },
  {
    clue: "A garden everyone admires",
    tiles: ["The", "SPRING", "in the garden", "was beautiful", "this year.", "the river", "last winter"],
    answer: [0, 1, 2, 3, 4],
    hinge: 1,
    meanings: [
      { tag: "SEASON", icon: "flower", text: "Springtime filled the garden with flowers." },
      { tag: "WATER", icon: "spring", text: "A natural spring bubbled up among the flowers." },
    ],
  },
  {
    clue: "Morning at the building site",
    tiles: ["A", "CRANE", "stood motionless", "by the", "half-built tower.", "busy workers", "the river"],
    answer: [0, 1, 2, 3, 4],
    hinge: 1,
    meanings: [
      { tag: "BIRD", icon: "bird", text: "A tall crane bird stood still, watching the site." },
      { tag: "MACHINE", icon: "crane", text: "The lifting crane stood idle beside the tower." },
    ],
  },
  {
    clue: "Something quiet hangs in the barn",
    tiles: ["The old", "BAT", "hung", "in the corner", "of the barn.", "flew away", "the attic"],
    answer: [0, 1, 2, 3, 4],
    hinge: 1,
    meanings: [
      { tag: "ANIMAL", icon: "bat", text: "A bat slept upside down in the dark corner." },
      { tag: "SPORT", icon: "baseball", text: "An old baseball bat hung stored on the wall." },
    ],
  },
  {
    clue: "A big night at the stadium",
    tiles: ["The", "STAR", "shone brightly", "over", "the stadium.", "the moon", "the ocean"],
    answer: [0, 1, 2, 3, 4],
    hinge: 1,
    meanings: [
      { tag: "SKY", icon: "star", text: "A star in the night sky glowed above the stadium." },
      { tag: "FAME", icon: "spotlight", text: "The star player shone in the big match." },
    ],
  },
  {
    clue: "At the clinic front desk",
    tiles: ["The", "PATIENT", "doctor", "explained", "the schedule", "twice.", "the nurse", "the medicine"],
    answer: [0, 1, 2, 3, 4, 5],
    hinge: 1,
    meanings: [
      { tag: "CALM", icon: "calm", text: "The doctor, calm and unhurried, explained it twice." },
      { tag: "SICK", icon: "cross", text: "The doctor, a patient himself that day, explained it twice." },
    ],
  },
];
