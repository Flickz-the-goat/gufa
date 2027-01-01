import type { Practice } from "./types";

export const primaryPractices: Practice[] = [
  {
    id: "panchabhuta_kriya",
    name: "Panchabuta Kriya",
    listName: "Panchabhuta Kriya",
    desc: "Align the pachabutas in the body, Total 20 mins",
    steps: [
      {
        name: "Padmasana (Earth) I",
        action: "Put both feet on thighs, Hands grab opposite leg toe",
        timers: 2,
      },
      {
        name: "Padmasana (Earth) II",
        action: "Switch feet",
        count: null,
        timers: 2,
      },
      {
        name: "Swastikasana (Water) I",
        action:
          "One feet pinkie in between thigh, and other feet toe same, Right hand on top of left hand",
        timers: 2,
      },
      {
        name: "Swastikasana (Water) II",
        action: "Switch feet",
        timers: 2,
      },
      {
        name: "Bhadrasana (Fire)",
        action:
          "Go on your toes, and touch heels to muladhara, three fingers of hand on respective foot",
        timers: 4,
      },
      {
        name: "Vajrasana (Wind)",
        action:
          "Sit in muslim pray position, hands wrapped around each other and in between thighs",
        timers: 4,
      },
      {
        name: "Akashasana (Akasha) I",
        action: "one left on top of thigh other bottom, hands palm up on thigh",
        timers: 2,
      },
      {
        name: "Akashasana (Akasha) II",
        action: "Switch feet",
        timers: 2,
      },
      {
        name: "Agni Sara I",
        action: "exhale fully, then move stomach in and out",
        count: 20,
      },
      {
        name: "Agni Sara II",
        action: "exhale fully, then move stomach in and out",
        count: 20,
      },
    ],
  },
  {
    id: "ganesh_tapasya",
    name: "Ganesh Tapasya",
    desc: "Vignaharta Tapasya, Face West while sitting",
    steps: [
      {
        name: "Shower",
        action: "Take a bath, and sit facing WEST",
        compass: true,
      },
      {
        name: "Guru mantra",
        action: "Om Bhrama Shree Guru Pashupati Baba Namah",
        count: 3,
      },
      {
        name: "Stillness Dhyan",
        action: "Stay still",
        timers: 5,
      },
      {
        name: "Pranayama",
        action: "Do the pranayama, left Om Hreem Ureem, right Om Am Heem",
        count: 5,
        timers: null,
      },
      {
        name: "Mantra Jaap",
        action: "Chant the secret mantra",
        count: 5000,
        timers: 35,
      },
      {
        name: "Pardakshina, and Squats",
        action: "On ganesh ji murti",
        count: 10,
      },
    ],
  },
];
