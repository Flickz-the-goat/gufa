import type { Practice } from "./types";
import { devi_stuti_translated } from "./devi-stuti-translation";

export const additionalPractices: Practice[] = [
  {
    id: "ganesh_pooja",
    name: "Ganesh Pooja",
    desc: "The pooja for ganesh ji",
    steps: [
      {
        name: "Pooja video",
        action: "",
        yt_link: "https://www.youtube.com/watch?v=Yuex2EnsGiY",
      },
    ],
  },
  {
    id: "devi_stuti",
    name: "Devi Mahamaya Stuti",
    desc: "Devi Mahamaya Stuti sung by the Vedas",
    steps: [
      {
        name: "Stuti Video",
        action: "",
        yt_link: "https://www.youtube.com/watch?v=ZRrgkMcMIIg",
        mantra: devi_stuti_translated,
      },
    ],
  },
  {
    id: "navagraha_mantra",
    name: "Navagraha Mantra",
    desc: "Get the blessings of the grahas",
    steps: [
      {
        name: "Ved Vyasa Prayer",
        action: "",
        mantra: "ॐ वेद व्यास महर्षये नमः",
      },
      {
        name: "Surya",
        action: "",
        mantra: "जपा कुसुमा संकाशं काशयपं महाध्योतिं तमोरिं सर्व पप अग्नं प्राणतोस्मि दिवाकरं",
      },
      {
        name: "Chandra",
        action: "",
        mantra: "दधि शंक तुषाराभं श्रीरोधर नव सम्भवं नमामि शशिनं सोमं शम्भोर मुकुट भूषणम्",
      },
      {
        name: "Mangal",
        action: "",
        mantra: "धरणी गर्भ सम्भूतं विद्युत् कान्ति समप्रभं कुमारं शक्ति हस्तं तं मंगलं प्राणमयहं",
      },
    ],
  },
  {
    id: "yogamaya_kriya",
    name: "Yogamaya Kriay",
    listName: "Yogamaya Kriya",
    desc: "Do this before sleep",
    steps: [
      {
        name: "Non-verbal Prayer",
        action: "Get in vajrasana, put head on ground, and extend hands forward in shishu mudra, breathe and count backwards 20 times",
        count: 20,
      },
      {
        name: "Yogamaya Pati Kriya",
        action: "Lie down, relax full body, pick up hand and legs in 90 degree angle, and shake like a wet dog and relax",
      },
    ],
  },
];
