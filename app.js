/* ==========================================================================
   LOVE, LANGAR & PAN MASALA - CORE APP & COMIC ENGINE (REVAMPED)
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. REVAMPED COMIC PANEL DATABASE (38 Panels)
// --------------------------------------------------------------------------
const DEFAULT_PANELS = [
  // PAGE 1 – THE BHANDARA (Hindu Temple Courtyard)
  {
    id: 1,
    page: 1,
    title: "PAGE 1 – THE BHANDARA",
    description: "Vipaksha sits in traditional wear in an organized line on the floor carpet at a Hindu temple, waiting for prashad (puri).",
    bg: "bhandara",
    captionTop: "Every legendary love story starts somewhere... some at a temple bhandara.",
    captionBottom: "Some start with flowers.",
    sfx: "",
    rajesh: { show: false, pose: "neutral", outfit: "traditional", x: 20, y: 10, scale: 85, text: "", bubble: "none" },
    vipaksha: { show: true, pose: "sitting", outfit: "traditional", x: 65, y: 5, scale: 85, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 2,
    page: 1,
    title: "PAGE 1 – THE BHANDARA",
    description: "Others start with destiny. Rajesh notices her from another line and instantly falls for her.",
    bg: "bhandara",
    captionTop: "Others start with destiny.",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "nervous", outfit: "traditional", x: 15, y: 10, scale: 90, text: "Who is she?\nAnd why did everything suddenly become slow motion?", bubble: "thought" },
    vipaksha: { show: true, pose: "sitting", outfit: "traditional", x: 65, y: 5, scale: 80, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 3,
    page: 1,
    title: "PAGE 1 – THE BHANDARA",
    description: "Rajesh stands in a queue, gets extra puris, and nervously approaches her row.",
    bg: "bhandara",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "running", outfit: "traditional", x: 30, y: 10, scale: 90, text: "Wait... I got some extra puris.\nHere is my chance.", bubble: "thought" },
    vipaksha: { show: true, pose: "sitting", outfit: "traditional", x: 70, y: 5, scale: 85, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 4,
    page: 1,
    title: "PAGE 1 – THE BHANDARA",
    description: "Rajesh nervously offers the puri. Vipaksha smiles and accepts.",
    bg: "bhandara",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "traditional", x: 25, y: 10, scale: 90, text: "Excuse me... would you like one more?", bubble: "speech" },
    vipaksha: { show: true, pose: "sitting_smiling", outfit: "traditional", x: 65, y: 5, scale: 85, text: "Thank you.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "Yep. My heart is gone.", bubble: "thought" } // afterthought
  },

  // PAGE 2 – GURUDWARA REUNION
  {
    id: 5,
    page: 2,
    title: "PAGE 2 – GURUDWARA REUNION",
    description: "Gurudwara langar hall. Everyone has head coverings. Rajesh is serving food.",
    bg: "gurudwara",
    captionTop: "A spiritual reunion.",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "running", outfit: "traditional", x: 20, y: 8, scale: 90, text: "No way... it's her again!", bubble: "thought" },
    vipaksha: { show: true, pose: "sitting", outfit: "traditional", x: 68, y: 5, scale: 85, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 6,
    page: 2,
    title: "PAGE 2 – GURUDWARA REUNION",
    description: "Rajesh reaches Vipaksha, both smiling.",
    bg: "gurudwara",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "traditional", x: 25, y: 8, scale: 90, text: "I was about to say the same thing.", bubble: "speech" },
    vipaksha: { show: true, pose: "sitting_smiling", outfit: "traditional", x: 68, y: 5, scale: 85, text: "You again. Looks like we keep meeting.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 7,
    page: 2,
    title: "PAGE 2 – GURUDWARA REUNION",
    description: "Rajesh serves hot halwa. Vipaksha eats it carelessly, burning her tongue.",
    bg: "gurudwara",
    captionTop: "",
    captionBottom: "",
    sfx: "AHHH!",
    rajesh: { show: true, pose: "shocked", outfit: "traditional", x: 22, y: 8, scale: 90, text: "Oh no! It was steaming hot!", bubble: "speech" },
    vipaksha: { show: true, pose: "eating", outfit: "traditional", x: 68, y: 5, scale: 90, text: "AHHH!\nMy tongue is on fire!", bubble: "exclam" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 8,
    page: 2,
    title: "PAGE 2 – GURUDWARA REUNION",
    description: "Rajesh rushes back with a water bottle. Vipaksha drinks, blushing.",
    bg: "gurudwara",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "running", outfit: "traditional", x: 28, y: 8, scale: 90, text: "Emergency water delivery! Drink this!", bubble: "speech" },
    vipaksha: { show: true, pose: "sitting_smiling", outfit: "traditional", x: 68, y: 5, scale: 85, text: "Thank you...", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "Why was that actually sweet?", bubble: "thought" } // extra bubble
  },

  // PAGE 3 – SLEEPLESS NIGHT
  {
    id: 9,
    page: 3,
    title: "PAGE 3 – SLEEPLESS NIGHT",
    description: "Rajesh lying on his bed staring at the ceiling, smiling like an idiot.",
    bg: "bedroom_rajesh",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 50, y: 2, scale: 90, text: "Why am I smiling like an idiot?", bubble: "speech" },
    vipaksha: { show: false, pose: "neutral", outfit: "casual", x: 70, y: 10, scale: 90, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 10,
    page: 3,
    title: "PAGE 3 – SLEEPLESS NIGHT",
    description: "Rajesh has flashbacks of bhandara and water rescue, blushing at the pillow.",
    bg: "bedroom_rajesh",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "nervous", outfit: "casual", x: 50, y: 2, scale: 90, text: "That smile...\nThe water...\nI have to take a step tomorrow.", bubble: "thought" },
    vipaksha: { show: false, pose: "neutral", outfit: "casual", x: 70, y: 10, scale: 90, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 11,
    page: 3,
    title: "PAGE 3 – SLEEPLESS NIGHT",
    description: "Vipaksha hugging a pillow in her room, blushing.",
    bg: "bedroom_vipaksha",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: false, pose: "neutral", outfit: "casual", x: 20, y: 10, scale: 90, text: "", bubble: "none" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 50, y: 2, scale: 90, text: "Why am I thinking about him?", bubble: "thought" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 12,
    page: 3,
    title: "PAGE 3 – SLEEPLESS NIGHT",
    description: "Split-screen showing both awake, blushing and making plans.",
    bg: "bedroom_rajesh",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 20, y: 2, scale: 85, text: "Tomorrow, I'm talking to her.", bubble: "speech" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 75, y: 2, scale: 85, text: "I hope I meet him again.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },

  // PAGE 4 – UNIVERSITY PARKING & CAFÉ
  {
    id: 13,
    page: 4,
    title: "PAGE 4 – UNIVERSITY PARKING & CAFÉ",
    description: "University parking area. Rajesh spots Vipaksha, realizing she studies here.",
    bg: "parking",
    captionTop: "A pleasant shock.",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "shocked", outfit: "casual", x: 20, y: 10, scale: 90, text: "Wait...\nSHE STUDIES HERE?!", bubble: "thought" },
    vipaksha: { show: true, pose: "neutral", outfit: "casual", x: 75, y: 10, scale: 70, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 14,
    page: 4,
    title: "PAGE 4 – UNIVERSITY PARKING & CAFÉ",
    description: "Rajesh nervous, approaching in panic.",
    bg: "parking",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "nervous", outfit: "casual", x: 32, y: 10, scale: 90, text: "Excuse me... may i...\nmay I know your name?", bubble: "speech" },
    vipaksha: { show: true, pose: "neutral", outfit: "casual", x: 75, y: 10, scale: 90, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 15,
    page: 4,
    title: "PAGE 4 – UNIVERSITY PARKING & CAFÉ",
    description: "Vipaksha answers. Rajesh asks about the tongue event.",
    bg: "parking",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 28, y: 10, scale: 90, text: "That's a beautiful name.\nIs your tongue okay?", bubble: "speech" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 70, y: 10, scale: 90, text: "Vipaksha.\nYes, recovering and better than yesterday.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 16,
    page: 4,
    title: "PAGE 4 – UNIVERSITY PARKING & CAFÉ",
    description: "Rajesh offers cold coffee at 2 o'clock, she agrees and bunks her lecture.",
    bg: "parking",
    captionTop: "A shared prescription.",
    captionBottom: "She bunks her lecture.",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 25, y: 10, scale: 90, text: "I know a scientific treatment: cold coffee at 2.", bubble: "speech" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 68, y: 10, scale: 90, text: "Deal! Let's bunk.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },

  // PAGE 5 – THE CAFÉ DATE & NIGHT CHATS
  {
    id: 17,
    page: 5,
    title: "PAGE 5 – THE CAFÉ DATE",
    description: "At the coffee shop at 2 PM. Jokes and laughs.",
    bg: "cafe",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 25, y: 10, scale: 90, text: "I'm basically a doctor.", bubble: "speech" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 70, y: 10, scale: 90, text: "So this is your treatment plan?", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 18,
    page: 5,
    title: "PAGE 5 – THE CAFÉ DATE",
    description: "Laughing and exchanging numbers.",
    bg: "cafe",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "nervous", outfit: "casual", x: 25, y: 10, scale: 90, text: "Can I get your number?", bubble: "speech" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 70, y: 10, scale: 90, text: "Only if you promise not to call every five minutes.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 19,
    page: 5,
    title: "PAGE 5 – THE CAFÉ DATE",
    description: "Passing smiles daily on campus.",
    bg: "parking",
    captionTop: "Day smiles...",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 20, y: 10, scale: 85, text: "", bubble: "none" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 75, y: 10, scale: 85, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 20,
    page: 5,
    title: "PAGE 5 – THE CAFÉ DATE",
    description: "Daily night chats. Chemistry builds.",
    bg: "bedroom_vipaksha",
    captionTop: "Days became weeks...",
    captionBottom: "Messages became memories.",
    sfx: "",
    rajesh: { show: false, pose: "smiling", outfit: "casual", x: 20, y: 10, scale: 85, text: "", bubble: "none" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 50, y: 2, scale: 90, text: "He is actually so sweet.", bubble: "thought" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },

  // PAGE 6 – THE BIRTHDAY MASTERPIECE
  {
    id: 21,
    page: 6,
    title: "PAGE 6 – THE BIRTHDAY MASTERPIECE",
    description: "Rajesh holding packets of Vimal Pan Masala, explaining his artistic plan to a friend.",
    bg: "wall",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 20, y: 10, scale: 90, text: "I am planning an art masterpiece.", bubble: "speech" },
    vipaksha: { show: false, pose: "neutral", outfit: "casual", x: 70, y: 10, scale: 90, text: "", bubble: "none" },
    extra: { show: true, x: 65, y: 10, scale: 85, text: "What exactly are you planning with those pan masala packets?", bubble: "speech" }
  },
  {
    id: 22,
    page: 6,
    title: "PAGE 6 – THE BIRTHDAY MASTERPIECE",
    description: "Rajesh chewing and spitting Vimal Pan Masala on the university wall to create a giant heart. Friend is shocked.",
    bg: "wall",
    captionTop: "A strange love language.",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "spitting", outfit: "casual", x: 25, y: 10, scale: 90, text: "*Ptoo!*", bubble: "speech" },
    vipaksha: { show: false, pose: "neutral", outfit: "casual", x: 70, y: 10, scale: 90, text: "", bubble: "none" },
    extra: { show: true, x: 70, y: 10, scale: 85, text: "This is the strangest love language I've ever witnessed!", bubble: "speech" }
  },
  {
    id: 23,
    page: 6,
    title: "PAGE 6 – THE BIRTHDAY MASTERPIECE",
    description: "Vipaksha arrives and sees the red heart. Her eyes glitter.",
    bg: "wall",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "nervous", outfit: "casual", x: 22, y: 10, scale: 90, text: "Happy Birthday.", bubble: "speech" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 68, y: 10, scale: 90, text: "You made this... for me?", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 24,
    page: 6,
    title: "PAGE 6 – THE BIRTHDAY MASTERPIECE",
    description: "Close-up of the heart artwork. Love multiplies.",
    bg: "wall",
    captionTop: "",
    captionBottom: "Their love multiplied after this.",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 25, y: 10, scale: 90, text: "I know it's weird.", bubble: "speech" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 70, y: 10, scale: 90, text: "I love it!", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },

  // PAGE 7 – THE EXAM & LUNCH
  {
    id: 25,
    page: 7,
    title: "PAGE 7 – THE EXAM & LUNCH",
    description: "Leaving the exam center.",
    bg: "classroom",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 25, y: 10, scale: 90, text: "Freedom!", bubble: "speech" },
    vipaksha: { show: true, pose: "neutral", outfit: "casual", x: 70, y: 10, scale: 90, text: "Temporary freedom.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 26,
    page: 7,
    title: "PAGE 7 – THE EXAM & LUNCH",
    description: "Lunch together. Ordering rice and curry. Rajesh chews pan masala and spits it directly on the food.",
    bg: "cafe",
    captionTop: "Lunch date.",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "spitting", outfit: "casual", x: 25, y: 10, scale: 90, text: "*Ptoo!* Adding chemistry.", bubble: "speech" },
    vipaksha: { show: true, pose: "neutral", outfit: "casual", x: 70, y: 10, scale: 90, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 27,
    page: 7,
    title: "PAGE 7 – THE EXAM & LUNCH",
    description: "Rajesh feeds her with his hands. Vipaksha eats it, realizing he is the one she will marry.",
    bg: "cafe",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 25, y: 10, scale: 90, text: "Taste this.", bubble: "speech" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 70, y: 10, scale: 90, text: "(thinking) He is the only one I am going to marry.", bubble: "thought" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 28,
    page: 7,
    title: "PAGE 7 – THE EXAM & LUNCH",
    description: "Walking beside the lake at sunset.",
    bg: "lake_sunset",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 20, y: 10, scale: 85, text: "Remember the first puri?\nThe tongue incident?", bubble: "speech" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 65, y: 10, scale: 85, text: "Remember the hot halwa?\nPlease never call it that.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },

  // PAGE 8 – THE PLOT TWIST (Betrayal & Drowning)
  {
    id: 29,
    page: 8,
    title: "PAGE 8 – THE PLOT TWIST",
    description: "Sunset over the lake. Rajesh becomes serious and proposes.",
    bg: "lake_sunset",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "neutral", outfit: "casual", x: 25, y: 10, scale: 90, text: "Vipaksha...\nI love you. Will you be mine?", bubble: "speech" },
    vipaksha: { show: true, pose: "neutral", outfit: "casual", x: 70, y: 10, scale: 90, text: "Yes.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 30,
    page: 8,
    title: "PAGE 8 – THE PLOT TWIST",
    description: "Vipaksha smiles. Tells him to close his eyes.",
    bg: "lake_sunset",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "smiling", outfit: "casual", x: 30, y: 10, scale: 85, text: "Really?", bubble: "speech" },
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 65, y: 10, scale: 95, text: "Really. But first... close your eyes.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 31,
    page: 8,
    title: "PAGE 8 – THE PLOT TWIST",
    description: "Rajesh closes his eyes.",
    bg: "lake_sunset",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "neutral", outfit: "casual", x: 30, y: 10, scale: 90, text: "I can't believe this is happening.", bubble: "thought" }, // eyes closed
    vipaksha: { show: true, pose: "smiling", outfit: "casual", x: 70, y: 10, scale: 90, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 32,
    page: 8,
    title: "PAGE 8 – THE PLOT TWIST",
    description: "Suddenly, Vipaksha kicks him!",
    bg: "lake_sunset",
    captionTop: "",
    captionBottom: "",
    sfx: "THUD!",
    rajesh: { show: true, pose: "shocked", outfit: "casual", x: 15, y: 12, scale: 95, text: "WHAT?!", bubble: "exclam" },
    vipaksha: { show: true, pose: "kicking", outfit: "casual", x: 58, y: 10, scale: 95, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 33,
    page: 8,
    title: "PAGE 8 – THE PLOT TWIST",
    description: "Rajesh falls into the lake with a giant splash.",
    bg: "lake_sunset",
    captionTop: "",
    captionBottom: "",
    sfx: "SPLASH!",
    rajesh: { show: true, pose: "falling", outfit: "casual", x: 20, y: 0, scale: 90, text: "", bubble: "none" },
    vipaksha: { show: true, pose: "standing", outfit: "casual", x: 75, y: 10, scale: 85, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 34,
    page: 8,
    title: "PAGE 8 – THE PLOT TWIST",
    description: "Rajesh, drowning and unable to swim, asks why.",
    bg: "lake_sunset",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "drowning", outfit: "casual", x: 20, y: -12, scale: 75, text: "Why?! Why did you do so?!", bubble: "speech" },
    vipaksha: { show: true, pose: "standing", outfit: "casual", x: 75, y: 10, scale: 85, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 35,
    page: 8,
    title: "PAGE 8 – THE PLOT TWIST",
    description: "Vipaksha stands at the edge, revealing she loves someone else.",
    bg: "lake_sunset",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: true, pose: "drowning", outfit: "casual", x: 20, y: -12, scale: 70, text: "", bubble: "none" },
    vipaksha: { show: true, pose: "standing", outfit: "casual", x: 72, y: 10, scale: 90, text: "Because I love someone else.\nYou were a thorn between me and my lover.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 36,
    page: 8,
    title: "PAGE 8 – THE PLOT TWIST",
    description: "Rajesh dying of shock and drowning. Speaks his last words.",
    bg: "lake_sunset",
    captionTop: "",
    captionBottom: "Rajesh died before her actual speech finished.",
    sfx: "",
    rajesh: { show: true, pose: "drowning", outfit: "casual", x: 20, y: -15, scale: 65, text: "You... could have...\njust blocked my number...", bubble: "speech" },
    vipaksha: { show: true, pose: "standing", outfit: "casual", x: 72, y: 10, scale: 85, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 37,
    page: 8,
    title: "PAGE 8 – THE PLOT TWIST",
    description: "Vipaksha pauses at the edge.",
    bg: "lake_sunset",
    captionTop: "",
    captionBottom: "",
    sfx: "",
    rajesh: { show: false, pose: "neutral", outfit: "casual", x: 20, y: 10, scale: 90, text: "", bubble: "none" },
    vipaksha: { show: true, pose: "neutral", outfit: "casual", x: 70, y: 10, scale: 90, text: "You know...\nthat's actually a fair point.", bubble: "speech" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  },
  {
    id: 38,
    page: 8,
    title: "PAGE 8 – THE PLOT TWIST",
    description: "Sunset over empty lake. Tragic ending.",
    bg: "lake_sunset",
    captionTop: "Some stories end in marriage.",
    captionBottom: "This one ended with a splash... and poor life choices.\nTHE END",
    sfx: "",
    rajesh: { show: false, pose: "neutral", outfit: "casual", x: 20, y: 10, scale: 90, text: "", bubble: "none" },
    vipaksha: { show: false, pose: "neutral", outfit: "casual", x: 70, y: 10, scale: 90, text: "", bubble: "none" },
    extra: { show: false, x: 50, y: 10, scale: 80, text: "", bubble: "none" }
  }
];

let panels = [...DEFAULT_PANELS];

// Initialize localStorage copy
if (localStorage.getItem("comic_panels_custom")) {
  try {
    panels = JSON.parse(localStorage.getItem("comic_panels_custom"));
  } catch(e) {
    console.error("Error reading customized panels, using defaults");
  }
}

// --------------------------------------------------------------------------
// 2. VECTOR SVG GENERATOR: BACKGROUNDS (REVAMPED HINDU TEMPLE & GURUDWARA)
// --------------------------------------------------------------------------
function drawBackground(bgType, container, panelId = 0) {
  let svgContent = '';
  
  switch(bgType) {
    case 'bhandara':
      // Bhandara: A Hindu temple courtyard with traditional Shikhar, dome, and orange flags (Pataka)
      svgContent = `
        <svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <!-- Sunset/Morning sky -->
          <rect width="400" height="300" fill="url(#bhandara-sky)" />
          
          <defs>
            <linearGradient id="bhandara-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fdba74" /> <!-- light orange -->
              <stop offset="100%" stop-color="#ffedd5" /> <!-- warm yellow -->
            </linearGradient>
          </defs>
          
          <!-- Hindu Temple Spire (Shikhar) in distance -->
          <path d="M 120 220 L 160 50 L 200 220 Z" fill="#ea580c" stroke="#9a3412" stroke-width="2"/>
          <path d="M 140 220 L 160 50 L 180 220 Z" fill="#c2410c" opacity="0.7"/>
          
          <!-- Kalash (Golden pot structure at top of shikhar) -->
          <circle cx="160" cy="45" r="7" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
          <path d="M 160 38 L 160 25 L 180 30 Z" fill="#ea580c" stroke="#9a3412" stroke-width="1.5"/> <!-- Orange flag waving (Pataka) -->
          
          <!-- Temple main entrance pillars and arches -->
          <path d="M 30,220 L 30,100 Q 110,60 190,100 L 190,220 Z" fill="#fdba74" stroke="#9a3412" stroke-width="3" opacity="0.9"/>
          <path d="M 50,220 L 50,120 Q 110,80 170,120 L 170,220 Z" fill="#ffedd5" stroke="#9a3412" stroke-width="2"/>
          
          <!-- Hanging Temple Bells -->
          <line x1="110" y1="85" x2="110" y2="105" stroke="#9a3412" stroke-width="2"/>
          <path d="M 102 105 L 118 105 L 114 117 L 106 117 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
          <circle cx="110" cy="119" r="2" fill="#78350f"/>
          
          <!-- Marigold Flower Garlands (Toran) hanging from ceiling -->
          <path d="M 0,20 Q 50,45 100,20 Q 150,45 200,20 Q 250,45 300,20 Q 350,45 400,20" fill="none" stroke="#f59e0b" stroke-width="6" stroke-dasharray="8 4" stroke-linecap="round"/>
          <path d="M 0,25 Q 50,50 100,25 Q 150,50 200,25 Q 250,50 300,25 Q 350,50 400,25" fill="none" stroke="#ef4444" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round"/>

          <!-- Servings Floor and carpets -->
          <rect y="220" width="400" height="80" fill="#78350f" />
          <rect y="228" width="400" height="72" fill="#b91c1c" /> <!-- Red carpet sitting mats -->
          
          <!-- Carpet border designs -->
          <line x1="0" y1="228" x2="400" y2="228" stroke="#ca8a04" stroke-width="3"/>
          <line x1="0" y1="234" x2="400" y2="234" stroke="#ca8a04" stroke-width="1" stroke-dasharray="10 5"/>
          <line x1="0" y1="290" x2="400" y2="290" stroke="#ca8a04" stroke-width="2"/>
          
          <!-- Crowd silhouettes in lines -->
          <g fill="#451a03" opacity="0.35">
            <circle cx="310" cy="190" r="12"/>
            <path d="M 295 202 Q 310 197 325 202 L 325 230 L 295 230 Z"/>
            <circle cx="360" cy="188" r="12"/>
            <path d="M 345 200 Q 360 195 375 200 L 375 230 L 345 230 Z"/>
          </g>
        </svg>
      `;
      break;

    case 'gurudwara':
      // Gurudwara Langar Hall: Traditional domes and pilgrims with head coverings
      svgContent = `
        <svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <!-- Soft golden lighting wall -->
          <rect width="400" height="300" fill="#fef3c7" />
          
          <!-- Golden Domes visible through arch window -->
          <rect x="120" y="40" width="160" height="110" fill="#bae6fd" stroke="#d97706" stroke-width="4"/>
          <!-- Dome silhouettes -->
          <path d="M 150,110 Q 200,45 250,110 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
          <rect x="195" y="55" width="10" height="20" fill="#facc15"/>
          <line x1="200" y1="55" x2="200" y2="35" stroke="#ca8a04" stroke-width="2"/>
          
          <!-- Elegant arches in corridor -->
          <path d="M -10,0 Q 80,60 170,0 L 190,0 Q 80,80 -10,0 Z" fill="#d97706" opacity="0.25"/>
          <path d="M 210,0 Q 300,60 390,0 L 410,0 Q 300,80 210,0 Z" fill="#d97706" opacity="0.25"/>
          
          <!-- Grand marble pillars -->
          <rect x="2" y="0" width="28" height="225" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <rect x="370" y="0" width="28" height="225" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          
          <!-- Pilgrims in background lines sitting (with head coverings) -->
          <g fill="#451a03" opacity="0.4">
            <circle cx="60" cy="190" r="10"/>
            <path d="M 45,200 Q 60,195 75,200 L 75,225 L 45,225 Z"/>
            <path d="M 50,182 L 70,182 L 60,174 Z" fill="#f59e0b"/> <!-- orange headcover -->
            
            <circle cx="110" cy="192" r="10"/>
            <path d="M 95,202 Q 110,197 125,202 L 125,225 L 95,225 Z"/>
            <path d="M 100,184 L 120,184 L 110,176 Z" fill="#3b82f6"/> <!-- blue headcover -->

            <circle cx="310" cy="190" r="10"/>
            <path d="M 295,200 Q 310,195 325,200 L 325,225 L 295,225 Z"/>
            <path d="M 300,182 L 320,182 L 310,174 Z" fill="#f59e0b"/>
          </g>

          <!-- Floors and striped seating carpets (Durries) -->
          <rect y="220" width="400" height="80" fill="#a16207" />
          <rect y="226" width="400" height="74" fill="#0369a1" /> <!-- Blue seating strips -->
          <!-- Striped pattern on carpets -->
          <rect y="235" width="400" height="6" fill="#0284c7" />
          <rect y="255" width="400" height="6" fill="#0284c7" />
          <rect y="275" width="400" height="6" fill="#0284c7" />
          <line x1="0" y1="226" x2="400" y2="226" stroke="#f8fafc" stroke-width="2"/>
        </svg>
      `;
      break;

    case 'bedroom_rajesh':
      svgContent = `
        <svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#0b0f19" />
          <rect width="400" height="300" fill="url(#grad-bed-r)" opacity="0.75"/>
          <defs>
            <radialGradient id="grad-bed-r" cx="50%" cy="100%" r="80%">
              <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.3" />
              <stop offset="100%" stop-color="#0b0f19" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect x="50" y="30" width="100" height="110" fill="#02040a" stroke="#1e293b" stroke-width="4"/>
          <line x1="100" y1="30" x2="100" y2="140" stroke="#1e293b" stroke-width="2"/>
          <line x1="50" y1="85" x2="150" y2="85" stroke="#1e293b" stroke-width="2"/>
          <circle cx="120" cy="55" r="9" fill="#fef08a"/>
          <circle cx="116" cy="51" r="9" fill="#02040a"/>
          <circle cx="70" cy="50" r="1.2" fill="#fff"/>
          <circle cx="90" cy="110" r="1" fill="#fff" opacity="0.6"/>
          <!-- Bed frame -->
          <rect x="0" y="230" width="400" height="70" fill="#18181b"/>
          <rect x="10" y="195" width="380" height="40" fill="#27272a" rx="10"/>
          <!-- Pillow -->
          <rect x="40" y="175" width="120" height="40" fill="#e4e4e7" rx="8" stroke="#52525b" stroke-width="2"/>
        </svg>
      `;
      break;

    case 'bedroom_vipaksha':
      svgContent = `
        <svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#180f2b" />
          <rect width="400" height="300" fill="url(#grad-bed-v)" opacity="0.75"/>
          <defs>
            <radialGradient id="grad-bed-v" cx="50%" cy="100%" r="80%">
              <stop offset="0%" stop-color="#db2777" stop-opacity="0.3" />
              <stop offset="100%" stop-color="#180f2b" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect x="250" y="30" width="100" height="110" fill="#02040a" stroke="#1e293b" stroke-width="4"/>
          <line x1="300" y1="30" x2="300" y2="140" stroke="#1e293b" stroke-width="2"/>
          <line x1="250" y1="85" x2="350" y2="85" stroke="#1e293b" stroke-width="2"/>
          <circle cx="280" cy="55" r="9" fill="#fef08a"/>
          <circle cx="276" cy="51" r="9" fill="#02040a"/>
          <circle cx="330" cy="60" r="1.2" fill="#fff"/>
          <!-- Bed frame -->
          <rect x="0" y="230" width="400" height="70" fill="#2d0a27"/>
          <rect x="10" y="195" width="380" height="40" fill="#4d1042" rx="10"/>
          <!-- Pillow -->
          <rect x="240" y="175" width="120" height="40" fill="#fbcfe8" rx="8" stroke="#db2777" stroke-width="2"/>
        </svg>
      `;
      break;

    case 'parking':
      svgContent = `
        <svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#bae6fd" />
          <!-- Delhi university banner -->
          <rect x="50" y="60" width="300" height="120" fill="#f8fafc" stroke="#94a3b8" stroke-width="3" rx="4"/>
          <polygon points="50,60 200,20 350,60" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
          <rect x="90" y="80" width="220" height="25" fill="#1e3a8a" rx="2"/>
          <text x="200" y="97" font-family="sans-serif" font-size="11" font-weight="900" fill="#ffffff" text-anchor="middle">DELHI UNIVERSITY</text>
          
          <rect x="80" y="120" width="30" height="40" fill="#7dd3fc"/>
          <rect x="150" y="120" width="30" height="40" fill="#7dd3fc"/>
          <rect x="220" y="120" width="30" height="40" fill="#7dd3fc"/>
          <rect x="290" y="120" width="30" height="40" fill="#7dd3fc"/>
          
          <g fill="#16a34a" stroke="#14532d" stroke-width="1.5">
            <circle cx="20" cy="180" r="30"/>
            <circle cx="380" cy="180" r="30"/>
          </g>
          <rect y="200" width="400" height="100" fill="#475569" />
          <line x1="0" y1="200" x2="400" y2="200" stroke="#1e293b" stroke-width="4"/>
          <line x1="100" y1="200" x2="70" y2="300" stroke="#eab308" stroke-width="3" stroke-dasharray="15 10"/>
          <line x1="200" y1="200" x2="200" y2="300" stroke="#eab308" stroke-width="3" stroke-dasharray="15 10"/>
          <line x1="300" y1="200" x2="330" y2="300" stroke="#eab308" stroke-width="3" stroke-dasharray="15 10"/>
        </svg>
      `;
      break;

    case 'cafe':
      svgContent = `
        <svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#fdfbf7" />
          <rect width="400" height="300" fill="url(#cafe-grad)" opacity="0.3"/>
          <defs>
            <radialGradient id="cafe-grad" cx="50%" cy="0%" r="80%">
              <stop offset="0%" stop-color="#7c2d12" />
              <stop offset="100%" stop-color="#fdfbf7" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect x="50" y="40" width="180" height="120" fill="#bae6fd" stroke="#451a03" stroke-width="5" rx="3"/>
          <circle cx="100" cy="100" r="25" fill="#22c55e" opacity="0.4"/>
          <line x1="140" y1="40" x2="140" y2="160" stroke="#451a03" stroke-width="2"/>
          <rect y="210" width="400" height="90" fill="#451a03" />
          <rect y="200" width="400" height="12" fill="#d97706" rx="4"/>
          <!-- Coffee cups -->
          <path d="M100,185 L116,185 L112,200 L104,200 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
          <path d="M116,188 A3,3 0 0,1 116,196" fill="none" stroke="#475569" stroke-width="1.5"/>
          <path d="M280,185 L296,185 L292,200 L284,200 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="1.5"/>
          <path d="M296,188 A3,3 0 0,1 296,196" fill="none" stroke="#be185d" stroke-width="1.5"/>
          <!-- Steam -->
          <path d="M108,178 Q112,172 108,168" fill="none" stroke="#94a3b8" stroke-width="1.5" opacity="0.6"/>
          <path d="M288,178 Q292,172 288,168" fill="none" stroke="#f472b6" stroke-width="1.5" opacity="0.6"/>
        </svg>
      `;
      break;

    case 'wall':
      // Brick wall backdrop
      let heartSpitArt = '';
      if (panelId === 22 || panelId === 23 || panelId === 24) {
        // Heart painted with spit Vimal Pan Masala (Red/Maroon textured paint)
        heartSpitArt = `
          <!-- Giant spit heart -->
          <path d="M 200 130 C 130 50, 100 160, 200 230 C 300 160, 270 50, 200 130 Z" fill="none" stroke="#991b1b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 200 130 C 130 50, 100 160, 200 230 C 300 160, 270 50, 200 130 Z" fill="#fee2e2" opacity="0.4" />
          
          <!-- Spit drips and splatters -->
          <circle cx="140" cy="180" r="3" fill="#991b1b"/>
          <circle cx="250" cy="200" r="4" fill="#991b1b"/>
          <circle cx="205" cy="245" r="3.5" fill="#991b1b"/>
          <path d="M 200 230 L 200 250" stroke="#991b1b" stroke-width="3" stroke-linecap="round"/> <!-- Drip -->
          
          <!-- Text inside -->
          <text x="200" y="145" font-family="'Bangers', cursive" font-size="22" text-anchor="middle" fill="#7f1d1d" letter-spacing="1">RAJESH</text>
          <text x="200" y="168" font-family="'Bangers', cursive" font-size="18" text-anchor="middle" fill="#7f1d1d">+</text>
          <text x="200" y="195" font-family="'Bangers', cursive" font-size="22" text-anchor="middle" fill="#7f1d1d" letter-spacing="1">VIPAKSHA</text>
        `;
      }
      
      svgContent = `
        <svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#fca5a5" />
          <rect width="400" height="300" fill="#dc2626" opacity="0.12" />
          <!-- Brick mortar layout -->
          <g stroke="#991b1b" stroke-width="2" opacity="0.3">
            <line x1="0" y1="35" x2="400" y2="35"/><line x1="0" y1="70" x2="400" y2="70"/><line x1="0" y1="105" x2="400" y2="105"/><line x1="0" y1="140" x2="400" y2="140"/><line x1="0" y1="175" x2="400" y2="175"/><line x1="0" y1="210" x2="400" y2="210"/><line x1="0" y1="245" x2="400" y2="245"/>
            <!-- Staggered vertical joints -->
            <line x1="50" y1="0" x2="50" y2="35"/><line x1="250" y1="0" x2="250" y2="35"/>
            <line x1="150" y1="35" x2="150" y2="70"/><line x1="350" y1="35" x2="350" y2="70"/>
            <line x1="100" y1="70" x2="100" y2="105"/><line x1="300" y1="70" x2="300" y2="105"/>
            <line x1="200" y1="105" x2="200" y2="140"/>
            <line x1="80" y1="140" x2="80" y2="175"/><line x1="280" y1="140" x2="280" y2="175"/>
            <line x1="180" y1="175" x2="180" y2="210"/>
            <line x1="110" y1="210" x2="110" y2="245"/><line x1="310" y1="210" x2="310" y2="245"/>
          </g>
          <rect y="235" width="400" height="65" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>
          <line x1="0" y1="235" x2="400" y2="235" stroke="#475569" stroke-width="3"/>
          ${heartSpitArt}
        </svg>
      `;
      break;

    case 'classroom':
      svgContent = `
        <svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#f8fafc" />
          <rect y="180" width="400" height="120" fill="#e2e8f0" />
          <line x1="0" y1="180" x2="400" y2="180" stroke="#94a3b8" stroke-width="4"/>
          <!-- Door -->
          <rect x="70" y="40" width="100" height="210" fill="#a16207" stroke="#78350f" stroke-width="4"/>
          <rect x="80" y="55" width="80" height="75" fill="#bae6fd" stroke="#78350f" stroke-width="2"/>
          <circle cx="155" cy="150" r="5" fill="#fbbf24"/>
          <rect x="80" y="12" width="80" height="22" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
          <text x="120" y="27" font-family="sans-serif" font-size="8" font-weight="900" fill="#ef4444" text-anchor="middle">EXAM HALL</text>
          <!-- Clock -->
          <circle cx="320" cy="50" r="16" fill="#fff" stroke="#475569" stroke-width="2"/>
          <line x1="320" y1="50" x2="320" y2="40" stroke="#000" stroke-width="2"/>
          <line x1="320" y1="50" x2="330" y2="50" stroke="#000" stroke-width="2"/>
        </svg>
      `;
      break;

    case 'lake_sunset':
      let splashGraphics = '';
      if (panelId === 33) {
        // Falls in lake splash vectors
        splashGraphics = `
          <path d="M 60 250 C 30 150, 110 120, 110 250 Z" fill="#e0f2fe" opacity="0.8"/>
          <path d="M 120 250 C 150 140, 80 120, 70 250 Z" fill="#bae6fd" opacity="0.9"/>
          <circle cx="45" cy="170" r="12" fill="#e0f2fe"/>
          <circle cx="105" cy="140" r="14" fill="#bae6fd"/>
          <circle cx="145" cy="190" r="9" fill="#bae6fd" opacity="0.6"/>
        `;
      } else if (panelId === 34 || panelId === 35 || panelId === 36) {
        // Ripples around drowning Rajesh
        splashGraphics = `
          <ellipse cx="100" cy="245" rx="35" ry="8" fill="none" stroke="#bae6fd" stroke-width="2" opacity="0.8"/>
          <ellipse cx="100" cy="245" rx="20" ry="5" fill="none" stroke="#bae6fd" stroke-width="1.5" opacity="0.6"/>
        `;
      }
      
      svgContent = `
        <svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <!-- Sunset gradient sky -->
          <rect width="400" height="300" fill="url(#lake-sunset)" />
          <defs>
            <linearGradient id="lake-sunset" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#4a044e" />    <!-- Purple -->
              <stop offset="40%" stop-color="#be185d" />   <!-- Deep Pink -->
              <stop offset="80%" stop-color="#f97316" />   <!-- Orange -->
              <stop offset="100%" stop-color="#fef08a" />  <!-- Yellow -->
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="50" fill="#fef08a" opacity="0.85"/>
          <!-- Mountains -->
          <path d="M -50,200 L 60,140 L 190,200 Z" fill="#3b0764" opacity="0.75"/>
          <path d="M 110,200 L 250,120 L 390,200 Z" fill="#3b0764" opacity="0.55"/>
          <path d="M 280,200 L 360,150 L 450,200 Z" fill="#3b0764" opacity="0.8"/>
          <!-- Lake water -->
          <rect y="200" width="400" height="100" fill="#0f172a" />
          <rect y="200" width="400" height="100" fill="url(#water-sunset)" opacity="0.45" />
          <defs>
            <linearGradient id="water-sunset" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#be185d" />
              <stop offset="100%" stop-color="#0f172a" />
            </linearGradient>
          </defs>
          <!-- Ripples -->
          <line x1="40" y1="215" x2="160" y2="215" stroke="#fef08a" stroke-width="1.5" opacity="0.6" stroke-dasharray="35 15 5 10"/>
          <line x1="220" y1="230" x2="370" y2="230" stroke="#be185d" stroke-width="1" opacity="0.4" stroke-dasharray="40 20"/>
          <!-- Wooden deck edge -->
          <path d="M 240,200 L 400,200 L 400,300 L 210,300 Z" fill="#1e293b" stroke="#020617" stroke-width="2"/>
          <polygon points="240,200 400,200 400,206 238,206" fill="#475569"/>
          ${splashGraphics}
        </svg>
      `;
      break;
  }

  container.innerHTML = svgContent;
}

// --------------------------------------------------------------------------
// 3. VECTOR SVG GENERATOR: CHARACTERS (REVAMPED RAJESH & VIPAKSHA DETAILS)
// --------------------------------------------------------------------------
function drawCharacter(charId, pose, outfit, container, panelId = 0) {
  let svgContent = '';
  
  if (charId === 'rajesh') {
    let headAndFace = '';
    let clothes = '';
    let bodyTransform = '';
    
    // Skin Tone: Medium-dark skin tone `#b58259` as requested
    let skinColor = '#b58259';
    let shirtColor = (outfit === 'traditional') ? '#ea580c' : '#2563eb'; // Saffron vs Blue Denim Jacket
    let pantColor = (outfit === 'traditional') ? '#f8fafc' : '#1e293b'; // White Dhoti/Pajama vs Dark Jeans
    
    // Facial elements: MESSY HAIR & FULL-GROWN BEARD details as requested
    let beardPath = `
      <!-- Full-grown beard along jawline, chin, and cheeks -->
      <path d="M 76 75 C 76 96, 85 106, 100 106 C 115 106, 124 96, 124 75 Q 120 90 100 90 Q 80 90 76 75 Z" fill="#18181b"/>
      <!-- Mustache -->
      <path d="M 88 86 Q 100 92 112 86 C 105 84, 95 84, 88 86 Z" fill="#18181b"/>
    `;
    
    let messyHair = `
      <!-- Back hair outline -->
      <path d="M 74,70 Q 64,30 100,35 Q 136,30 126,70 Z" fill="#18181b" stroke="#000" stroke-width="2.5"/>
      <!-- Messy hair spikes -->
      <path d="M 70,55 L 78,38 L 84,48 L 94,32 L 102,46 L 114,35 L 122,50 L 128,42 L 130,60 L 122,66 Z" fill="#18181b" stroke="#000" stroke-width="1.5"/>
    `;

    // Expressions depending on pose
    switch(pose) {
      case 'smiling':
        headAndFace = `
          <!-- Head -->
          <ellipse cx="100" cy="76" rx="22" ry="26" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${beardPath}
          <!-- Blush -->
          <ellipse cx="88" cy="84" rx="4" ry="2.5" fill="#f43f5e" opacity="0.4"/>
          <ellipse cx="112" cy="84" rx="4" ry="2.5" fill="#f43f5e" opacity="0.4"/>
          <!-- Happy closed eyes -->
          <path d="M 83,72 Q 88,67 93,72" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M 107,72 Q 112,67 117,72" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Mouth -->
          <path d="M 90,85 Q 100,96 110,85" fill="#fff" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
        `;
        break;
      case 'nervous':
        headAndFace = `
          <ellipse cx="100" cy="76" rx="22" ry="26" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${beardPath}
          <ellipse cx="88" cy="84" rx="7" ry="4" fill="#ef4444" opacity="0.6"/>
          <ellipse cx="112" cy="84" rx="7" ry="4" fill="#ef4444" opacity="0.6"/>
          <!-- Nervous eyes sideways -->
          <circle cx="88" cy="72" r="3.5" fill="#fff" stroke="#000" stroke-width="1.5"/>
          <circle cx="86" cy="72" r="1.8" fill="#000"/>
          <circle cx="112" cy="72" r="3.5" fill="#fff" stroke="#000" stroke-width="1.5"/>
          <circle cx="110" cy="72" r="1.8" fill="#000"/>
          <!-- Sweat drop -->
          <path d="M 72,58 Q 70,52 74,52 Q 78,52 76,58 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1"/>
          <!-- Wobbly smile -->
          <path d="M 91,87 Q 95,84 100,87 Q 105,90 109,87" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
        `;
        break;
      case 'shocked':
        headAndFace = `
          <ellipse cx="100" cy="76" rx="22" ry="26" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${beardPath}
          <!-- Shocked wide eyes -->
          <circle cx="88" cy="70" r="6" fill="#fff" stroke="#000" stroke-width="2"/>
          <circle cx="88" cy="70" r="2" fill="#000"/>
          <circle cx="112" cy="70" r="6" fill="#fff" stroke="#000" stroke-width="2"/>
          <circle cx="112" cy="70" r="2" fill="#000"/>
          <path d="M 80,60 Q 88,54 95,60" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M 105,60 Q 112,54 120,60" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <circle cx="100" cy="89" r="6" fill="#7f1d1d" stroke="#000" stroke-width="2"/>
        `;
        break;
      case 'spitting':
        // Chewing / spitting Pan Masala
        headAndFace = `
          <ellipse cx="100" cy="76" rx="22" ry="26" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${beardPath}
          <!-- Left-facing/winking action eye -->
          <circle cx="88" cy="72" r="3.5" fill="#000"/>
          <path d="M 108,72 Q 113,69 117,73" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Mouth spitting out red liquid stream -->
          <circle cx="100" cy="88" r="4" fill="#991b1b" stroke="#000" stroke-width="2"/>
          <path d="M 100,88 L 130,96" stroke="#991b1b" stroke-width="4" stroke-linecap="round"/> <!-- Red spit path -->
          <circle cx="134" cy="97" r="2.5" fill="#991b1b"/>
        `;
        break;
      case 'falling':
        headAndFace = `
          <ellipse cx="100" cy="76" rx="22" ry="26" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${beardPath}
          <!-- Squeezed eyes -->
          <path d="M 83,68 L 93,74 M 83,74 L 93,68" stroke="#000" stroke-width="3" stroke-linecap="round"/>
          <path d="M 107,68 L 117,74 M 107,74 L 117,68" stroke="#000" stroke-width="3" stroke-linecap="round"/>
          <path d="M 88,85 Q 100,105 112,85 Z" fill="#7f1d1d" stroke="#000" stroke-width="2.5"/>
        `;
        bodyTransform = 'transform="rotate(-45 100 150)"';
        break;
      case 'drowning':
        // Head only visible, body submerged under water
        headAndFace = `
          <ellipse cx="100" cy="180" rx="22" ry="26" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${beardPath.replace(/cy="80"/g, 'cy="184"').replace(/cy="86"/g, 'cy="190"').replace(/cy="88"/g, 'cy="192"').replace(/cy="94"/g, 'cy="198"').replace(/cy="75"/g, 'cy="179"').replace(/cy="76"/g, 'cy="180"').replace(/cy="90"/g, 'cy="194"')}
          <!-- Wide panic eyes -->
          <circle cx="88" cy="174" r="5" fill="#fff" stroke="#000" stroke-width="2"/> <circle cx="88" cy="174" r="2" fill="#000"/>
          <circle cx="112" cy="174" r="5" fill="#fff" stroke="#000" stroke-width="2"/> <circle cx="112" cy="174" r="2" fill="#000"/>
          <circle cx="100" cy="192" r="5" fill="#7f1d1d" stroke="#000" stroke-width="2"/>
        `;
        messyHair = messyHair.replace(/cy="70"/g, 'cy="174"').replace(/cy="60"/g, 'cy="164"').replace(/cy="66"/g, 'cy="170"').replace(/cy="50"/g, 'cy="154"').replace(/cy="42"/g, 'cy="146"').replace(/cy="35"/g, 'cy="139"').replace(/cy="46"/g, 'cy="150"').replace(/cy="32"/g, 'cy="136"').replace(/cy="48"/g, 'cy="152"').replace(/cy="38"/g, 'cy="142"').replace(/y="70"/g, 'y="174"').replace(/y="60"/g, 'y="164"').replace(/y="66"/g, 'y="170"').replace(/y="50"/g, 'y="154"').replace(/y="42"/g, 'y="146"').replace(/y="35"/g, 'y="139"').replace(/y="46"/g, 'y="150"').replace(/y="32"/g, 'y="136"').replace(/y="48"/g, 'y="152"').replace(/y="38"/g, 'y="142"').replace(/cy="76"/g, 'cy="180"').replace(/cy="74"/g, 'cy="178"').replace(/cy="75"/g, 'cy="179"').replace(/cy="76"/g, 'cy="180"').replace(/cy="80"/g, 'cy="184"').replace(/L74/g, 'L174').replace(/L82/g, 'L182').replace(/L92/g, 'L192').replace(/L106/g, 'L206').replace(/L120/g, 'L220').replace(/L128/g, 'L228').replace(/L130/g, 'L230');
        // Let's redefine messyHair for drowning manually to avoid offset bugs
        messyHair = `
          <path d="M 74,170 Q 64,130 100,135 Q 136,130 126,170 Z" fill="#18181b" stroke="#000" stroke-width="2.5"/>
          <path d="M 70,155 L 78,138 L 84,148 L 94,132 L 102,146 L 114,135 L 122,150 L 128,142 L 130,160 L 122,166 Z" fill="#18181b" stroke="#000" stroke-width="1.5"/>
        `;
        break;
      case 'sitting':
      case 'sitting_smiling':
      default:
        headAndFace = `
          <ellipse cx="100" cy="76" rx="22" ry="26" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${beardPath}
          <circle cx="88" cy="72" r="3.5" fill="#000"/>
          <circle cx="112" cy="72" r="3.5" fill="#000"/>
          <path d="M 91,86 Q 100,92 109,86" fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round"/>
        `;
        break;
    }

    // Sitting Posture details vs Standing Postures as requested
    if (pose === 'sitting' || pose === 'sitting_smiling') {
      // Lowered sitting body coordinate maps (Head at Y=120, Torso from 130 to 200, crossed legs at bottom)
      // Recalculating Y offsets manually for sitting pose
      clothes = `
        <!-- Sitting Torso (Orange or blue shirt) -->
        <path d="M 75,140 L 125,140 L 122,205 L 78,205 Z" fill="${shirtColor}" stroke="#000" stroke-width="3"/>
        
        <!-- Folded/Crossed legs at the bottom -->
        <ellipse cx="100" cy="225" rx="55" ry="18" fill="${pantColor}" stroke="#000" stroke-width="3"/>
        <path d="M 50,225 Q 100,240 150,225" stroke="#000" stroke-width="2.5" fill="none"/>
        <ellipse cx="65" cy="226" rx="15" ry="8" fill="${shirtColor}" stroke="#000" stroke-width="1.5" opacity="0.3"/> <!-- knee highlight -->
        <ellipse cx="135" cy="226" rx="15" ry="8" fill="${shirtColor}" stroke="#000" stroke-width="1.5" opacity="0.3"/>
        
        <!-- Arms resting on lap holding steel serving plate -->
        <path d="M 68,140 L 60,185 L 85,200" fill="none" stroke="${shirtColor}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 68,140 L 60,185 L 85,200" fill="none" stroke="#000" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" style="z-index:-1;"/>
        
        <path d="M 132,140 L 140,185 L 115,200" fill="none" stroke="${shirtColor}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
        
        <!-- Serving plate held on lap -->
        <ellipse cx="100" cy="205" rx="26" ry="7" fill="#cbd5e1" stroke="#000" stroke-width="2"/>
        <circle cx="95" cy="204" r="5" fill="#fcd34d" stroke="#b45309" stroke-width="0.5"/> <!-- puri -->
        <circle cx="104" cy="204" r="5" fill="#fcd34d" stroke="#b45309" stroke-width="0.5"/>
      `;
      // Overriding head positions for sitting pose
      headAndFace = headAndFace.replace(/cy="76"/g, 'cy="116"').replace(/cy="84"/g, 'cy="124"').replace(/cy="72"/g, 'cy="112"').replace(/cy="85"/g, 'cy="125"').replace(/cy="70"/g, 'cy="110"').replace(/cy="89"/g, 'cy="129"').replace(/cy="87"/g, 'cy="127"').replace(/cy="88"/g, 'cy="128"').replace(/y="76"/g, 'y="116"').replace(/y="84"/g, 'y="124"').replace(/y="72"/g, 'y="112"').replace(/y="85"/g, 'y="125"').replace(/y="70"/g, 'y="110"').replace(/y="89"/g, 'y="129"').replace(/y="87"/g, 'y="127"').replace(/y="88"/g, 'y="128"');
      // Replacing beard coordinates for sitting
      headAndFace = headAndFace.replace(/76 75/g, '76 115').replace(/85 106/g, '85 142').replace(/100 106/g, '100 142').replace(/115 106/g, '115 142').replace(/124 96/g, '124 132').replace(/124 75/g, '124 115').replace(/120 90/g, '120 126').replace(/100 90/g, '100 126').replace(/80 90/g, '80 126').replace(/88 86/g, '88 122').replace(/100 92/g, '100 128').replace(/112 86/g, '112 122').replace(/105 84/g, '105 120').replace(/95 84/g, '95 120');
      messyHair = messyHair.replace(/cy="70"/g, 'cy="110"').replace(/cy="60"/g, 'cy="100"').replace(/cy="66"/g, 'cy="106"').replace(/cy="50"/g, 'cy="90"').replace(/cy="42"/g, 'cy="82"').replace(/cy="35"/g, 'cy="75"').replace(/cy="46"/g, 'cy="86"').replace(/cy="32"/g, 'cy="72"').replace(/cy="48"/g, 'cy="88"').replace(/cy="38"/g, 'cy="78"').replace(/y="70"/g, 'y="110"').replace(/y="60"/g, 'y="100"').replace(/y="66"/g, 'y="106"').replace(/y="50"/g, 'y="90"').replace(/y="42"/g, 'y="82"').replace(/y="35"/g, 'y="75"').replace(/y="46"/g, 'y="86"').replace(/y="32"/g, 'y="72"').replace(/y="48"/g, 'y="88"').replace(/y="38"/g, 'y="78"').replace(/L74/g, 'L110').replace(/L82/g, 'L118').replace(/L92/g, 'L128').replace(/L106/g, 'L142').replace(/L120/g, 'L156').replace(/L128/g, 'L164').replace(/L130/g, 'L166');
      
      // Let's redefine messyHair for sitting manually
      messyHair = `
        <path d="M 74,106 Q 64,66 100,71 Q 136,66 126,106 Z" fill="#18181b" stroke="#000" stroke-width="2.5"/>
        <path d="M 70,91 L 78,74 L 84,84 L 94,68 L 102,82 L 114,71 L 122,86 L 128,78 L 130,96 L 122,102 Z" fill="#18181b" stroke="#000" stroke-width="1.5"/>
      `;
    } else if (pose === 'falling') {
      clothes = `
        <rect x="75" y="160" width="16" height="60" fill="${pantColor}" stroke="#000" stroke-width="3" transform="rotate(-30 75 160)"/>
        <rect x="105" y="160" width="16" height="60" fill="${pantColor}" stroke="#000" stroke-width="3" transform="rotate(25 105 160)"/>
        <path d="M 75,100 L 125,100 L 115,170 L 85,170 Z" fill="${shirtColor}" stroke="#000" stroke-width="3"/>
        <rect x="50" y="90" width="14" height="60" fill="${shirtColor}" stroke="#000" stroke-width="3" transform="rotate(60 50 90)"/>
        <rect x="135" y="90" width="14" height="60" fill="${shirtColor}" stroke="#000" stroke-width="3" transform="rotate(-75 135 90)"/>
      `;
    } else if (pose === 'running') {
      clothes = `
        <rect x="70" y="160" width="16" height="50" fill="${pantColor}" stroke="#000" stroke-width="3" transform="rotate(30 70 160)"/>
        <rect x="110" y="160" width="16" height="55" fill="${pantColor}" stroke="#000" stroke-width="3" transform="rotate(-20 110 160)"/>
        <path d="M 75,100 L 125,100 L 115,170 L 85,170 Z" fill="${shirtColor}" stroke="#000" stroke-width="3"/>
        <rect x="120" y="105" width="45" height="15" fill="${shirtColor}" stroke="#000" stroke-width="3" transform="rotate(-25 120 105)"/>
        <!-- Steel Thali bucket or serving plate -->
        <ellipse cx="165" cy="85" rx="18" ry="6" fill="#cbd5e1" stroke="#000" stroke-width="2"/>
        <circle cx="160" cy="84" r="5" fill="#fcd34d" stroke="#ca8a04"/>
      `;
    } else if (pose === 'drowning') {
      // Body is completely hidden underwater
      clothes = '';
    } else {
      // Standing casual / traditional
      clothes = `
        <rect x="78" y="160" width="18" height="80" fill="${pantColor}" stroke="#000" stroke-width="3"/>
        <rect x="104" y="160" width="18" height="80" fill="${pantColor}" stroke="#000" stroke-width="3"/>
        <path d="M 75,100 L 125,100 L 120,170 L 80,170 Z" fill="${shirtColor}" stroke="#000" stroke-width="3"/>
        <rect x="62" y="102" width="14" height="65" fill="${shirtColor}" stroke="#000" stroke-width="3" transform="rotate(10 62 102)" rx="5"/>
        <rect x="124" y="102" width="14" height="65" fill="${shirtColor}" stroke="#000" stroke-width="3" transform="rotate(-10 124 102)" rx="5"/>
      `;
    }
    
    // Head coverings for Rajesh in Gurudwara (Page 2)
    let headCover = '';
    if (panelId >= 5 && panelId <= 8) {
      // Yellow head covering (Rumaal/headscarf tied at back)
      let headCoverY = (pose === 'sitting' || pose === 'sitting_smiling') ? 104 : 64;
      headCover = `
        <path d="M 76 ${headCoverY} Q 100 ${headCoverY-25} 124 ${headCoverY} L 120 ${headCoverY+12} L 80 ${headCoverY+12} Z" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
        <circle cx="100" cy="${headCoverY-8}" r="4" fill="#fbbf24"/> <!-- Knot at top/back -->
      `;
    }

    svgContent = `
      <svg viewBox="0 0 200 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g id="rajesh-group" ${bodyTransform}>
          <!-- Render Messy Hair -->
          ${pose === 'drowning' ? '' : messyHair}
          
          <!-- Neck -->
          ${pose === 'drowning' ? '' : `<rect x="94" y="90" width="12" height="20" fill="${skinColor}" stroke="#000" stroke-width="3"/>`}

          <!-- Render Body & Clothes -->
          ${clothes}
          
          <!-- Render Head & Face -->
          ${headAndFace}
          
          <!-- Head covering for Gurudwara -->
          ${headCover}
        </g>
      </svg>
    `;
  }
  else if (charId === 'vipaksha') {
    let headAndFace = '';
    let clothes = '';
    let bodyTransform = '';
    
    // Skin Tone: White and clear `#ffeedd` as requested
    let skinColor = '#ffeedd';
    let suitColor = (outfit === 'traditional') ? '#db2777' : '#ec4899'; // Deep pink vs lighter pink
    let pantsColor = (outfit === 'traditional') ? '#be185d' : '#2563eb'; // Salwar vs casual bell-bottom jeans
    let scarfColor = '#22c55e'; // Green dupatta/scarf

    // Ponytail (pony-hair) details as requested
    let ponyHair = `
      <!-- High ponytail coming out from top-back -->
      <path d="M 120,60 C 145,55 165,75 160,110 C 150,110 140,85 120,70 Z" fill="#1e1b4b" stroke="#000" stroke-width="2"/>
      <circle cx="121" cy="64" r="3.5" fill="#ef4444"/> <!-- Red hair tie -->
      <!-- Main head hair -->
      <path d="M 78,65 Q 100,38 122,65 C 130,50 70,50 78,65" fill="#1e1b4b" stroke="#000" stroke-width="3"/>
    `;
    
    // Eyebrows: SHARP EYEBROWS as requested
    let sharpEyebrows = `
      <path d="M 80,68 Q 86,63 92,67" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 108,67 Q 114,63 120,68" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
    `;

    // Expressions depending on pose
    switch(pose) {
      case 'smiling':
        headAndFace = `
          <ellipse cx="100" cy="78" rx="20" ry="24" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${sharpEyebrows}
          <!-- Eyes -->
          <ellipse cx="88" cy="75" rx="3.5" ry="4.5" fill="#fff" stroke="#000" stroke-width="1.5"/>
          <circle cx="89" cy="75" r="1.8" fill="#000"/>
          <ellipse cx="112" cy="75" rx="3.5" ry="4.5" fill="#fff" stroke="#000" stroke-width="1.5"/>
          <circle cx="111" cy="75" r="1.8" fill="#000"/>
          <!-- Sweet Smile -->
          <path d="M 90,88 Q 100,98 110,88" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
        `;
        break;
      case 'sitting_smiling':
        headAndFace = `
          <ellipse cx="100" cy="78" rx="20" ry="24" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${sharpEyebrows}
          <ellipse cx="88" cy="75" rx="3.5" ry="4.5" fill="#fff" stroke="#000" stroke-width="1.5"/> <circle cx="89" cy="75" r="1.8" fill="#000"/>
          <ellipse cx="112" cy="75" rx="3.5" ry="4.5" fill="#fff" stroke="#000" stroke-width="1.5"/> <circle cx="111" cy="75" r="1.8" fill="#000"/>
          <ellipse cx="86" cy="83" rx="4" ry="2.5" fill="#f43f5e" opacity="0.4"/>
          <ellipse cx="114" cy="83" rx="4" ry="2.5" fill="#f43f5e" opacity="0.4"/>
          <path d="M 90,88 Q 100,98 110,88" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
        `;
        break;
      case 'eating':
        // Hot Halwa burn (face turns pink, steam, shouting mouth)
        headAndFace = `
          <ellipse cx="100" cy="78" rx="20" ry="24" fill="#fca5a5" stroke="#000" stroke-width="3"/>
          ${sharpEyebrows}
          <!-- Eyes squeezed > < -->
          <path d="M 84,72 L 92,78 M 84,78 L 92,72" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M 108,72 L 116,78 M 108,78 L 116,72" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Shouting mouth -->
          <ellipse cx="100" cy="92" rx="9" ry="11" fill="#7f1d1d" stroke="#000" stroke-width="2.5"/>
          <ellipse cx="100" cy="96" rx="6" ry="5" fill="#ef4444"/> <!-- Burning tongue -->
          <!-- Steam curves -->
          <path d="M 98,58 Q 101,48 98,43" fill="none" stroke="#94a3b8" stroke-width="1.5" opacity="0.7"/>
          <path d="M 104,58 Q 107,48 104,43" fill="none" stroke="#94a3b8" stroke-width="1.5" opacity="0.7"/>
        `;
        break;
      case 'kicking':
        headAndFace = `
          <ellipse cx="100" cy="78" rx="20" ry="24" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${sharpEyebrows}
          <!-- Confident combat eyes -->
          <path d="M 84,72 L 94,76" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M 116,72 L 106,76" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="89" cy="78" r="2.2" fill="#000"/>
          <circle cx="111" cy="78" r="2.2" fill="#000"/>
          <!-- Smug smile -->
          <path d="M 92,90 Q 100,94 108,88" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
        `;
        bodyTransform = 'transform="rotate(12 100 150)"';
        break;
      case 'standing':
        headAndFace = `
          <ellipse cx="100" cy="78" rx="20" ry="24" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${sharpEyebrows}
          <circle cx="88" cy="75" r="3.5" fill="#000"/>
          <circle cx="112" cy="75" r="3.5" fill="#000"/>
          <circle cx="100" cy="90" r="3.5" fill="#be185d" stroke="#000" stroke-width="2"/>
        `;
        break;
      case 'sitting':
      default:
        headAndFace = `
          <ellipse cx="100" cy="78" rx="20" ry="24" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          ${sharpEyebrows}
          <circle cx="88" cy="75" r="3" fill="#000"/>
          <circle cx="112" cy="75" r="3" fill="#000"/>
          <path d="M 92,88 Q 100,92 108,88" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>
        `;
        break;
    }

    // Sitting Posture details vs Standing Postures as requested
    if (pose === 'sitting' || pose === 'sitting_smiling') {
      clothes = `
        <!-- Sitting body structures (Salwar or jeans folded) -->
        <path d="M 78,140 L 122,140 L 118,205 L 82,205 Z" fill="${suitColor}" stroke="#000" stroke-width="3"/>
        
        <!-- Folded legs at bottom -->
        <ellipse cx="100" cy="225" rx="50" ry="16" fill="${pantsColor}" stroke="#000" stroke-width="3"/>
        <path d="M 55,225 Q 100,238 145,225" stroke="#000" stroke-width="2" fill="none"/>
        <ellipse cx="68" cy="225" rx="12" ry="7" fill="${suitColor}" stroke="#000" stroke-width="1.5" opacity="0.3"/>
        <ellipse cx="132" cy="225" rx="12" ry="7" fill="${suitColor}" stroke="#000" stroke-width="1.5" opacity="0.3"/>

        <!-- Scarf (Dupatta) wrapped around lap -->
        <path d="M 78,140 Q 100,165 122,140 C 115,190 85,190 78,140" fill="${scarfColor}" stroke="#15803d" stroke-width="1.5" opacity="0.85"/>
        
        <!-- Arms resting on knees holding thali plate -->
        <path d="M 70,140 L 62,185 L 85,198" fill="none" stroke="${suitColor}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 130,140 L 138,185 L 115,198" fill="none" stroke="${suitColor}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
        
        <!-- Steel thali containing prashad halwa -->
        <ellipse cx="100" cy="202" rx="24" ry="6" fill="#cbd5e1" stroke="#000" stroke-width="2"/>
        <circle cx="100" cy="201" r="5" fill="#ca8a04" stroke="#78350f" stroke-width="0.5"/> <!-- halwa -->
      `;
      // Overriding head coordinates for sitting pose
      headAndFace = headAndFace.replace(/cy="78"/g, 'cy="118"').replace(/cy="83"/g, 'cy="123"').replace(/cy="75"/g, 'cy="115"').replace(/cy="88"/g, 'cy="128"').replace(/cy="72"/g, 'cy="112"').replace(/cy="92"/g, 'cy="132"').replace(/cy="96"/g, 'cy="136"').replace(/cy="90"/g, 'cy="130"').replace(/y="78"/g, 'y="118"').replace(/y="83"/g, 'y="123"').replace(/y="75"/g, 'y="115"').replace(/y="88"/g, 'y="128"').replace(/y="72"/g, 'y="112"').replace(/y="92"/g, 'y="132"').replace(/y="96"/g, 'y="136"').replace(/y="90"/g, 'y="130"');
      // Replacing eyebrows and ponytail coordinates for sitting
      headAndFace = headAndFace.replace(/80,68/g, '80,108').replace(/86,63/g, '86,103').replace(/92,67/g, '92,107').replace(/108,67/g, '108,107').replace(/114,63/g, '114,103').replace(/120,68/g, '120,108');
      ponyHair = ponyHair.replace(/120,60/g, '120,100').replace(/165,75/g, '165,115').replace(/160,110/g, '160,150').replace(/150,110/g, '150,150').replace(/140,85/g, '140,125').replace(/120,70/g, '120,110').replace(/121" cy="64"/g, '121" cy="104"').replace(/78,65/g, '78,105').replace(/100,38/g, '100,78').replace(/122,65/g, '122,105').replace(/130,50/g, '130,90').replace(/70,50/g, '70,90').replace(/78,65/g, '78,105');
    } else if (pose === 'kicking') {
      clothes = `
        <!-- Kick extended leg to the left -->
        <rect x="20" y="130" width="75" height="20" fill="${pantsColor}" stroke="#000" stroke-width="3" transform="rotate(-20 20 130)" rx="4"/>
        <rect x="12" y="120" width="16" height="26" fill="#18181b" stroke="#000" stroke-width="3"/> <!-- shoe -->
        <rect x="100" y="160" width="18" height="80" fill="${pantsColor}" stroke="#000" stroke-width="3" transform="rotate(10 100 160)"/>
        <path d="M 80,102 L 120,102 L 115,170 L 85,160 Z" fill="${suitColor}" stroke="#000" stroke-width="3"/>
        <path d="M 10,120 L 35,123 M 5,140 L 30,140" stroke="#f43f5e" stroke-width="3" stroke-linecap="round"/> <!-- Action lines -->
      `;
    } else {
      // Standing standard
      clothes = `
        <rect x="80" y="165" width="16" height="75" fill="${pantsColor}" stroke="#000" stroke-width="3"/>
        <rect x="104" y="165" width="16" height="75" fill="${pantsColor}" stroke="#000" stroke-width="3"/>
        <path d="M 78,102 L 122,102 L 130,175 L 70,175 Z" fill="${suitColor}" stroke="#000" stroke-width="3"/>
        <path d="M 78,102 Q 100,120 122,102 Q 115,155 98,170 Q 85,138 78,102" fill="${scarfColor}" stroke="#15803d" stroke-width="1.5" opacity="0.85"/>
        <rect x="64" y="103" width="12" height="60" fill="${suitColor}" stroke="#000" stroke-width="3" transform="rotate(8 64 103)" rx="4"/>
        <rect x="124" y="103" width="12" height="60" fill="${suitColor}" stroke="#000" stroke-width="3" transform="rotate(-8 124 103)" rx="4"/>
      `;
    }

    // Gurudwara head covering (draped Dupatta over head)
    let headCover = '';
    if (panelId >= 5 && panelId <= 8) {
      let coverY = (pose === 'sitting' || pose === 'sitting_smiling') ? 104 : 64;
      headCover = `
        <!-- Dupatta draped over head -->
        <path d="M 74 ${coverY+12} Q 100 ${coverY-15} 126 ${coverY+12} C 132 ${coverY+25} 126 ${coverY+40} 124 ${coverY+55} C 114 ${coverY+42} 86 ${coverY+42} 76 ${coverY+55} C 74 ${coverY+40} 68 ${coverY+25} 74 ${coverY+12} Z" fill="${scarfColor}" stroke="#15803d" stroke-width="2" opacity="0.95"/>
      `;
    }

    svgContent = `
      <svg viewBox="0 0 200 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g id="vipaksha-group" ${bodyTransform}>
          <!-- Render Ponytail (behind neck) -->
          ${ponyHair}
          
          <!-- Neck -->
          <rect x="94" y="90" width="12" height="15" fill="${skinColor}" stroke="#000" stroke-width="3"/>
          
          <!-- Clothes -->
          ${clothes}
          
          <!-- Head & Face -->
          ${headAndFace}
          
          <!-- Gurudwara head drape overlay -->
          ${headCover}
        </g>
      </svg>
    `;
  }
  else if (charId === 'extra') {
    // Rajesh's Friend details
    svgContent = `
      <svg viewBox="0 0 200 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g id="friend-group">
          <path d="M 72,70 Q 65,40 100,38 Q 135,40 128,70 Z" fill="#78350f" stroke="#000" stroke-width="3"/>
          <path d="M 70,62 L 74,48 L 82,58 L 92,42 L 106,53 L 120,44 L 128,62 Z" fill="#78350f" stroke="#000" stroke-width="2"/>
          <rect x="94" y="90" width="12" height="20" fill="#ffedd5" stroke="#000" stroke-width="3"/>
          <rect x="78" y="160" width="18" height="80" fill="#3f3f46" stroke="#000" stroke-width="3"/>
          <rect x="104" y="160" width="18" height="80" fill="#3f3f46" stroke="#000" stroke-width="3"/>
          <path d="M 75,100 L 125,100 L 120,170 L 80,170 Z" fill="#16a34a" stroke="#000" stroke-width="3"/>
          <rect x="62" y="102" width="14" height="65" fill="#16a34a" stroke="#000" stroke-width="3" transform="rotate(8 62 102)" rx="5"/>
          <rect x="124" y="102" width="14" height="65" fill="#16a34a" stroke="#000" stroke-width="3" transform="rotate(-8 124 102)" rx="5"/>
          <ellipse cx="100" cy="80" rx="22" ry="26" fill="#ffedd5" stroke="#000" stroke-width="3"/>
          <rect x="75" y="70" width="20" height="15" fill="none" stroke="#000" stroke-width="3" rx="3"/>
          <rect x="105" y="70" width="20" height="15" fill="none" stroke="#000" stroke-width="3" rx="3"/>
          <line x1="95" y1="78" x2="105" y2="78" stroke="#000" stroke-width="3"/>
          <circle cx="85" cy="77" r="2" fill="#000"/> <circle cx="115" cy="77" r="2" fill="#000"/>
          <path d="M 93,92 Q 100,98 107,92" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }
  
  container.innerHTML = svgContent;
}

// --------------------------------------------------------------------------
// 4. SPEECH BUBBLE COMPILER (WITH DYNAMIC BUBBLE WRAPPERS)
// --------------------------------------------------------------------------
function compileSpeechBubbles(panel, container) {
  container.innerHTML = '';
  
  const charSlots = [
    { char: 'rajesh', data: panel.rajesh },
    { char: 'vipaksha', data: panel.vipaksha },
    { char: 'extra', data: panel.extra }
  ];
  
  charSlots.forEach(slot => {
    if (slot.data && slot.data.show && slot.data.bubble !== 'none' && slot.data.text.trim() !== '') {
      const bubbleWrapper = document.createElement('div');
      // Added class 'bubble-wrapper-${slot.char}' to target in JS measurement calculations
      bubbleWrapper.className = `speech-bubble-wrapper bubble-${slot.data.bubble} bubble-wrapper-${slot.char}`;
      
      // ALIGNED HIGH TO PREVENT FACE OVERLAPS (10% to 15% top bounds)
      let bubbleLeft = slot.data.x;
      let bubbleTop = 10; // Default high placement
      
      if (slot.char === 'rajesh') {
        bubbleLeft = Math.max(5, slot.data.x - 8);
        bubbleTop = 8;
      } else if (slot.char === 'vipaksha') {
        bubbleLeft = Math.max(10, slot.data.x - 18);
        bubbleTop = 12;
      } else {
        bubbleLeft = Math.max(10, slot.data.x - 10);
        bubbleTop = 18;
      }
      
      bubbleWrapper.style.left = `${bubbleLeft}%`;
      bubbleWrapper.style.top = `${bubbleTop}%`;
      
      const content = document.createElement('div');
      content.className = 'speech-bubble-content';
      
      const lines = slot.data.text.split('\n');
      lines.forEach((line, idx) => {
        content.appendChild(document.createTextNode(line));
        if (idx < lines.length - 1) {
          content.appendChild(document.createElement('br'));
        }
      });
      
      bubbleWrapper.appendChild(content);
      container.appendChild(bubbleWrapper);
    }
  });
}

// --------------------------------------------------------------------------
// 5. DYNAMIC SPEECH BUBBLE TAIL VECTOR BUILDER (PREVENTS FACE OVERLAPS)
// --------------------------------------------------------------------------
function renderSpeechBubbleTails(panel, stageElement) {
  let svgOverlay = stageElement.querySelector('.bubble-tails-svg-layer');
  if (!svgOverlay) {
    svgOverlay = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svgOverlay.setAttribute('class', 'bubble-tails-svg-layer');
    svgOverlay.style.position = 'absolute';
    svgOverlay.style.top = '0';
    svgOverlay.style.left = '0';
    svgOverlay.style.width = '100%';
    svgOverlay.style.height = '100%';
    svgOverlay.style.zIndex = '4'; // Over character layers, under bubbles
    svgOverlay.style.pointerEvents = 'none';
    stageElement.appendChild(svgOverlay);
  }
  
  svgOverlay.innerHTML = '';
  
  const charSlots = [
    { char: 'rajesh', data: panel.rajesh },
    { char: 'vipaksha', data: panel.vipaksha },
    { char: 'extra', data: panel.extra }
  ];
  
  const stageW = stageElement.offsetWidth || 760;
  const stageH = stageElement.offsetHeight || 570;
  
  charSlots.forEach(slot => {
    if (slot.data && slot.data.show && slot.data.bubble !== 'none' && slot.data.text.trim() !== '') {
      const bubbleEl = stageElement.querySelector(`.bubble-wrapper-${slot.char}`);
      if (bubbleEl) {
        // Measure bubble positions in pixels
        const bubLeft = bubbleEl.offsetLeft;
        const bubTop = bubbleEl.offsetTop;
        const bubWidth = bubbleEl.offsetWidth;
        const bubHeight = bubbleEl.offsetHeight;
        
        // Calculate bubble bottom connection point
        let bubX = bubLeft + bubWidth * 0.5;
        let bubY = bubTop + bubHeight - 2;
        
        // Set side offset to fit standard tails
        if (slot.char === 'rajesh') {
          bubX = bubLeft + bubWidth * 0.35;
        } else if (slot.char === 'vipaksha') {
          bubX = bubLeft + bubWidth * 0.65;
        }
        
        // Calculate character mouth position based on pose/coordinates in pixels
        let mouthX = 0;
        let mouthY = 0;
        
        const isSitting = (slot.data.pose === 'sitting' || slot.data.pose === 'sitting_smiling');
        
        if (slot.char === 'rajesh') {
          // Rajesh X/Y parameters
          mouthX = (slot.data.x + 22.5) * stageW / 100;
          if (isSitting) {
            mouthY = stageH - (slot.data.y + 44) * stageH / 100;
          } else if (slot.data.pose === 'falling') {
            mouthX = (slot.data.x + 24) * stageW / 100;
            mouthY = stageH - (slot.data.y + 55) * stageH / 100;
          } else if (slot.data.pose === 'drowning') {
            mouthX = (slot.data.x + 22.5) * stageW / 100;
            mouthY = stageH - (slot.data.y + 22) * stageH / 100;
          } else {
            // standing
            mouthY = stageH - (slot.data.y + 60) * stageH / 100;
          }
        } 
        else if (slot.char === 'vipaksha') {
          // Vipaksha X/Y parameters
          mouthX = (slot.data.x + 22.5) * stageW / 100;
          if (isSitting) {
            mouthY = stageH - (slot.data.y + 44) * stageH / 100;
          } else if (slot.data.pose === 'kicking') {
            mouthX = (slot.data.x + 10) * stageW / 100; // Face shifts left on kick
            mouthY = stageH - (slot.data.y + 59) * stageH / 100;
          } else {
            mouthY = stageH - (slot.data.y + 60) * stageH / 100;
          }
        } 
        else {
          // Friend
          mouthX = (slot.data.x + 22.5) * stageW / 100;
          mouthY = stageH - (slot.data.y + 58) * stageH / 100;
        }
        
        // Draw the curved vector tail (hand-drawn comic shape)
        const cpX = (bubX + mouthX) / 2;
        const cpY = (bubY + mouthY) / 2 + 15; // lower control point for elegant sag
        
        const baseWidth = 14;
        const p1x = bubX - baseWidth / 2;
        const p2x = bubX + baseWidth / 2;
        
        const pathD = `M ${p1x} ${bubY} Q ${cpX} ${cpY} ${mouthX} ${mouthY} Q ${cpX + 4} ${cpY} ${p2x} ${bubY} Z`;
        
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pathD);
        path.setAttribute('fill', slot.data.bubble === 'exclam' ? '#fef08a' : '#ffffff');
        path.setAttribute('stroke', '#000000');
        path.setAttribute('stroke-width', '3.5');
        path.setAttribute('stroke-linejoin', 'round');
        svgOverlay.appendChild(path);
      }
    }
  });
}

// --------------------------------------------------------------------------
// 6. RENDER CURRENT ACTIVE PANEL
// --------------------------------------------------------------------------
let activePanelIdx = 0;

function renderActivePanel(idx) {
  activePanelIdx = idx;
  const panel = panels[idx];
  
  document.getElementById('scene-title').innerText = panel.title;
  document.getElementById('scene-badge').innerText = `Panel ${panel.id} / 38`;
  document.getElementById('scene-description').innerText = panel.description;
  
  const bgLayer = document.getElementById('stage-bg-layer');
  drawBackground(panel.bg, bgLayer, panel.id);
  
  // Specific lake splash / zoom animation trigger
  if (panel.id === 33) {
    bgLayer.style.transform = 'scale(1.15)';
  } else {
    bgLayer.style.transform = 'scale(1)';
  }
  
  const stageLeft = document.getElementById('stage-char-left');
  const stageRight = document.getElementById('stage-char-right');
  const stageExtra = document.getElementById('stage-char-extra');
  
  stageLeft.className = "stage-char-layer char-left breathing";
  stageRight.className = "stage-char-layer char-right breathing";
  stageExtra.className = "stage-char-layer char-extra breathing";
  
  // Left Character: Rajesh
  if (panel.rajesh.show) {
    stageLeft.classList.remove('hide');
    stageLeft.style.left = `${panel.rajesh.x}%`;
    stageLeft.style.bottom = `${panel.rajesh.y}%`;
    stageLeft.style.width = `${45 * (panel.rajesh.scale / 100)}%`;
    stageLeft.style.height = `${90 * (panel.rajesh.scale / 100)}%`;
    drawCharacter('rajesh', panel.rajesh.pose, panel.rajesh.outfit, stageLeft);
    
    if (panel.rajesh.pose === 'falling') {
      stageLeft.className = "stage-char-layer char-left shaking";
      stageLeft.style.transform = 'translateY(20px) rotate(-20deg)';
    } else if (panel.rajesh.pose === 'shocked' || panel.rajesh.pose === 'drowning') {
      stageLeft.className = "stage-char-layer char-left shaking";
    }
  } else {
    stageLeft.classList.add('hide');
    stageLeft.innerHTML = '';
  }
  
  // Right Character: Vipaksha
  if (panel.vipaksha.show) {
    stageRight.classList.remove('hide');
    stageRight.style.left = `${panel.vipaksha.x}%`;
    stageRight.style.bottom = `${panel.vipaksha.y}%`;
    stageRight.style.width = `${45 * (panel.vipaksha.scale / 100)}%`;
    stageRight.style.height = `${90 * (panel.vipaksha.scale / 100)}%`;
    drawCharacter('vipaksha', panel.vipaksha.pose, panel.vipaksha.outfit, stageRight);
    
    if (panel.vipaksha.pose === 'eating') {
      stageRight.className = "stage-char-layer char-right shaking";
    } else if (panel.vipaksha.pose === 'kicking') {
      stageRight.className = "stage-char-layer char-right";
      stageRight.style.transform = 'scaleX(-1) translateX(-30px)'; // Flip kick to direct Rajeshwards
    }
  } else {
    stageRight.classList.add('hide');
    stageRight.innerHTML = '';
  }
  
  // Extra Character: Friend
  if (panel.extra.show) {
    stageExtra.classList.remove('hide');
    stageExtra.style.left = `${panel.extra.x}%`;
    stageExtra.style.bottom = `${panel.extra.y}%`;
    stageExtra.style.width = `${45 * (panel.extra.scale / 100)}%`;
    stageExtra.style.height = `${80 * (panel.extra.scale / 100)}%`;
    drawCharacter('extra', 'neutral', 'casual', stageExtra);
  } else {
    stageExtra.classList.add('hide');
    stageExtra.innerHTML = '';
  }
  
  // Sleepless Night Split screen
  const stage = document.getElementById('comic-panel-stage');
  if (panel.id === 12) {
    stage.style.background = 'linear-gradient(to right, #0a0e17 49.5%, #db2777 49.5%, #db2777 50.5%, #220f30 50.5%)';
    drawBackground('bedroom_rajesh', bgLayer, panel.id);
    bgLayer.innerHTML += `
      <rect x="200" y="0" width="200" height="300" fill="#180f2b" opacity="0.9" />
      <line x1="200" y1="0" x2="200" y2="300" stroke="#db2777" stroke-width="5" />
    `;
  } else {
    stage.style.background = '#000';
  }
  
  // Render Speech bubbles
  const bubbleContainer = document.getElementById('stage-bubble-container');
  compileSpeechBubbles(panel, bubbleContainer);
  
  // Call speech bubble vector tail calculations after DOM layout settles
  setTimeout(() => {
    renderSpeechBubbleTails(panel, stage);
  }, 40);
  
  // Narrative Captions
  const capTop = document.getElementById('stage-caption-top');
  const capBottom = document.getElementById('stage-caption-bottom');
  
  if (panel.captionTop && panel.captionTop.trim() !== '') {
    capTop.classList.remove('hide');
    capTop.innerText = panel.captionTop;
  } else {
    capTop.classList.add('hide');
  }
  
  if (panel.captionBottom && panel.captionBottom.trim() !== '') {
    capBottom.classList.remove('hide');
    capBottom.innerText = panel.captionBottom;
  } else {
    capBottom.classList.add('hide');
  }
  
  // Graphic Sound FX
  const sfxOverlay = document.getElementById('stage-sfx-overlay');
  sfxOverlay.className = "stage-sfx-overlay";
  if (panel.sfx && panel.sfx.trim() !== '') {
    sfxOverlay.innerText = panel.sfx;
    sfxOverlay.classList.add('active');
    
    if (panel.sfx === 'THUD!') {
      stage.classList.add('kick-effect');
      setTimeout(() => stage.classList.remove('kick-effect'), 500);
    }
    
    triggerAudioSFX(panel.sfx);
  } else {
    sfxOverlay.innerText = '';
  }
  
  // Sync slider
  document.getElementById('player-progress-bar').value = panel.id;
  document.getElementById('player-time-current').innerText = `Panel ${panel.id}`;
}

// --------------------------------------------------------------------------
// 7. BUILD BOOK LAYOUT (PRINT / PDF GRID SHEET)
// --------------------------------------------------------------------------
function renderBookLayoutGrid() {
  const container = document.getElementById('comic-book-container');
  container.innerHTML = '';
  
  const totalPages = 8;
  
  for(let pageNum = 1; pageNum <= totalPages; pageNum++) {
    const pagePanels = panels.filter(p => p.page === pageNum);
    
    const pageElement = document.createElement('div');
    pageElement.className = 'comic-book-page';
    pageElement.id = `comic-page-${pageNum}`;
    
    let pageTitleStr = `PAGE ${pageNum} – `;
    if (pageNum === 1) pageTitleStr += "THE BHANDARA";
    else if (pageNum === 2) pageTitleStr += "GURUDWARA REUNION";
    else if (pageNum === 3) pageTitleStr += "SLEEPLESS NIGHT";
    else if (pageNum === 4) pageTitleStr += "UNIVERSITY PARKING & CAFÉ";
    else if (pageNum === 5) pageTitleStr += "THE CAFÉ DATE";
    else if (pageNum === 6) pageTitleStr += "THE BIRTHDAY MASTERPIECE";
    else if (pageNum === 7) pageTitleStr += "THE EXAM & LUNCH";
    else if (pageNum === 8) pageTitleStr += "THE PLOT TWIST";
    
    const pageHeader = document.createElement('div');
    pageHeader.className = 'book-page-header';
    pageHeader.innerHTML = `
      <h2>${pageTitleStr}</h2>
      <div class="page-number">Page ${pageNum} of 8</div>
    `;
    pageElement.appendChild(pageHeader);
    
    const gridElement = document.createElement('div');
    if (pageNum === 8) {
      gridElement.className = 'book-page-grid-10'; // Page 8 has 10 panels
    } else {
      gridElement.className = 'book-page-grid-4';
    }
    
    pagePanels.forEach(panel => {
      const panelDiv = document.createElement('div');
      panelDiv.className = 'book-panel';
      panelDiv.id = `book-panel-${panel.id}`;
      
      const numBadge = document.createElement('div');
      numBadge.className = 'book-panel-title';
      numBadge.innerText = `P${panel.id}`;
      panelDiv.appendChild(numBadge);
      
      const bgLayer = document.createElement('div');
      bgLayer.className = 'stage-bg-layer';
      drawBackground(panel.bg, bgLayer, panel.id);
      panelDiv.appendChild(bgLayer);
      
      if (panel.rajesh.show) {
        const leftChar = document.createElement('div');
        leftChar.className = 'stage-char-layer char-left';
        leftChar.style.left = `${panel.rajesh.x}%`;
        leftChar.style.bottom = `${panel.rajesh.y}%`;
        leftChar.style.width = `${45 * (panel.rajesh.scale / 100)}%`;
        leftChar.style.height = `${90 * (panel.rajesh.scale / 100)}%`;
        drawCharacter('rajesh', panel.rajesh.pose, panel.rajesh.outfit, leftChar);
        if (panel.rajesh.pose === 'falling') {
          leftChar.style.transform = 'translateY(15px) rotate(-15deg)';
        }
        panelDiv.appendChild(leftChar);
      }
      
      if (panel.vipaksha.show) {
        const rightChar = document.createElement('div');
        rightChar.className = 'stage-char-layer char-right';
        rightChar.style.left = `${panel.vipaksha.x}%`;
        rightChar.style.bottom = `${panel.vipaksha.y}%`;
        rightChar.style.width = `${45 * (panel.vipaksha.scale / 100)}%`;
        rightChar.style.height = `${90 * (panel.vipaksha.scale / 100)}%`;
        drawCharacter('vipaksha', panel.vipaksha.pose, panel.vipaksha.outfit, rightChar);
        if (panel.vipaksha.pose === 'kicking') {
          rightChar.style.transform = 'scaleX(-1) translateX(-20px)';
        }
        panelDiv.appendChild(rightChar);
      }
      
      if (panel.extra.show) {
        const extraChar = document.createElement('div');
        extraChar.className = 'stage-char-layer char-extra';
        extraChar.style.left = `${panel.extra.x}%`;
        extraChar.style.bottom = `${panel.extra.y}%`;
        extraChar.style.width = `${45 * (panel.extra.scale / 100)}%`;
        extraChar.style.height = `${80 * (panel.extra.scale / 100)}%`;
        drawCharacter('extra', 'neutral', 'casual', extraChar);
        panelDiv.appendChild(extraChar);
      }
      
      const bubbleContainer = document.createElement('div');
      bubbleContainer.className = 'stage-bubble-container';
      compileSpeechBubbles(panel, bubbleContainer);
      panelDiv.appendChild(bubbleContainer);
      
      // Narrative captions
      if (panel.captionTop && panel.captionTop.trim() !== '') {
        const cTop = document.createElement('div');
        cTop.className = 'stage-caption narrative-caption top-caption';
        cTop.innerText = panel.captionTop;
        panelDiv.appendChild(cTop);
      }
      if (panel.captionBottom && panel.captionBottom.trim() !== '') {
        const cBottom = document.createElement('div');
        cBottom.className = 'stage-caption narrative-caption bottom-caption';
        cBottom.innerText = panel.captionBottom;
        panelDiv.appendChild(cBottom);
      }
      
      if (panel.sfx && panel.sfx.trim() !== '') {
        const sfxOverlay = document.createElement('div');
        sfxOverlay.className = 'stage-sfx-overlay active';
        sfxOverlay.innerText = panel.sfx;
        panelDiv.appendChild(sfxOverlay);
      }
      
      if (panel.id === 12) {
        panelDiv.style.background = 'linear-gradient(to right, #0a0e17 49.5%, #db2777 49.5%, #db2777 50.5%, #220f30 50.5%)';
        bgLayer.innerHTML += `
          <rect x="200" y="0" width="200" height="300" fill="#180f2b" opacity="0.9"/>
          <line x1="200" y1="0" x2="200" y2="300" stroke="#db2777" stroke-width="5"/>
        `;
      }
      
      gridElement.appendChild(panelDiv);
      
      // Render bubble tails in book view after DOM attaches
      setTimeout(() => {
        renderSpeechBubbleTails(panel, panelDiv);
      }, 80);
    });
    
    pageElement.appendChild(gridElement);
    container.appendChild(pageElement);
  }
}

// --------------------------------------------------------------------------
// 8. CREATOR STUDIO EDITOR LOGIC
// --------------------------------------------------------------------------
let editorPanelIdx = 0;

function populateEditorPanelSelector() {
  const select = document.getElementById('edit-panel-selector');
  select.innerHTML = '';
  panels.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id - 1;
    opt.innerText = `Panel ${p.id} (${p.bg})`;
    select.appendChild(opt);
  });
}

function loadPanelToEditor(idx) {
  editorPanelIdx = idx;
  const panel = panels[idx];
  
  const editBg = document.getElementById('edit-bg-layer');
  drawBackground(panel.bg, editBg, panel.id);
  
  const editLeft = document.getElementById('edit-char-left');
  const editRight = document.getElementById('edit-char-right');
  const editExtra = document.getElementById('edit-char-extra');
  
  editLeft.className = "stage-char-layer char-left breathing";
  editRight.className = "stage-char-layer char-right breathing";
  editExtra.className = "stage-char-layer char-extra breathing";
  
  // Set Rajesh
  document.getElementById('edit-rajesh-show').checked = panel.rajesh.show;
  document.getElementById('edit-rajesh-pose').value = panel.rajesh.pose;
  document.getElementById('edit-rajesh-text').value = panel.rajesh.text;
  document.getElementById('edit-rajesh-bubble').value = panel.rajesh.bubble;
  document.getElementById('edit-rajesh-x').value = panel.rajesh.x;
  document.getElementById('edit-rajesh-y').value = panel.rajesh.y;
  document.getElementById('edit-rajesh-scale').value = panel.rajesh.scale;
  document.getElementById('val-rajesh-x').innerText = `${panel.rajesh.x}%`;
  document.getElementById('val-rajesh-y').innerText = `${panel.rajesh.y}%`;
  document.getElementById('val-rajesh-scale').innerText = `${panel.rajesh.scale}%`;
  
  if (panel.rajesh.show) {
    editLeft.classList.remove('hide');
    editLeft.style.left = `${panel.rajesh.x}%`;
    editLeft.style.bottom = `${panel.rajesh.y}%`;
    editLeft.style.width = `${45 * (panel.rajesh.scale / 100)}%`;
    editLeft.style.height = `${90 * (panel.rajesh.scale / 100)}%`;
    drawCharacter('rajesh', panel.rajesh.pose, panel.rajesh.outfit, editLeft);
  } else {
    editLeft.classList.add('hide');
    editLeft.innerHTML = '';
  }
  
  // Set Vipaksha
  document.getElementById('edit-vipaksha-show').checked = panel.vipaksha.show;
  document.getElementById('edit-vipaksha-pose').value = panel.vipaksha.pose;
  document.getElementById('edit-vipaksha-text').value = panel.vipaksha.text;
  document.getElementById('edit-vipaksha-bubble').value = panel.vipaksha.bubble;
  document.getElementById('edit-vipaksha-x').value = panel.vipaksha.x;
  document.getElementById('edit-vipaksha-y').value = panel.vipaksha.y;
  document.getElementById('edit-vipaksha-scale').value = panel.vipaksha.scale;
  document.getElementById('val-vipaksha-x').innerText = `${panel.vipaksha.x}%`;
  document.getElementById('val-vipaksha-y').innerText = `${panel.vipaksha.y}%`;
  document.getElementById('val-vipaksha-scale').innerText = `${panel.vipaksha.scale}%`;
  
  if (panel.vipaksha.show) {
    editRight.classList.remove('hide');
    editRight.style.left = `${panel.vipaksha.x}%`;
    editRight.style.bottom = `${panel.vipaksha.y}%`;
    editRight.style.width = `${45 * (panel.vipaksha.scale / 100)}%`;
    editRight.style.height = `${90 * (panel.vipaksha.scale / 100)}%`;
    drawCharacter('vipaksha', panel.vipaksha.pose, panel.vipaksha.outfit, editRight);
    if (panel.vipaksha.pose === 'kicking') {
      editRight.style.transform = 'scaleX(-1) translateX(-20px)';
    }
  } else {
    editRight.classList.add('hide');
    editRight.innerHTML = '';
  }
  
  // Set Extra
  document.getElementById('edit-extra-show').checked = panel.extra.show;
  document.getElementById('edit-extra-text').value = panel.extra.text;
  document.getElementById('edit-extra-bubble').value = panel.extra.bubble;
  document.getElementById('edit-extra-x').value = panel.extra.x;
  document.getElementById('edit-extra-y').value = panel.extra.y;
  document.getElementById('edit-extra-scale').value = panel.extra.scale;
  document.getElementById('val-extra-x').innerText = `${panel.extra.x}%`;
  document.getElementById('val-extra-y').innerText = `${panel.extra.y}%`;
  document.getElementById('val-extra-scale').innerText = `${panel.extra.scale}%`;
  
  if (panel.extra.show) {
    editExtra.classList.remove('hide');
    editExtra.style.left = `${panel.extra.x}%`;
    editExtra.style.bottom = `${panel.extra.y}%`;
    editExtra.style.width = `${45 * (panel.extra.scale / 100)}%`;
    editExtra.style.height = `${80 * (panel.extra.scale / 100)}%`;
    drawCharacter('extra', 'neutral', 'casual', editExtra);
  } else {
    editExtra.classList.add('hide');
    editExtra.innerHTML = '';
  }
  
  // Scene settings
  document.getElementById('edit-bg-select').value = panel.bg;
  document.getElementById('edit-caption-1').value = panel.captionTop || '';
  document.getElementById('edit-caption-2').value = panel.captionBottom || '';
  document.getElementById('edit-sfx-text').value = panel.sfx || '';
  
  // Split bedroom handling
  const editStage = document.getElementById('editor-panel-stage');
  if (panel.id === 12) {
    editStage.style.background = 'linear-gradient(to right, #0a0e17 49.5%, #db2777 49.5%, #db2777 50.5%, #220f30 50.5%)';
    editBg.innerHTML += `
      <rect x="200" y="0" width="200" height="300" fill="#180f2b" opacity="0.9" />
      <line x1="200" y1="0" x2="200" y2="300" stroke="#db2777" stroke-width="5" />
    `;
  } else {
    editStage.style.background = '#000';
  }
  
  const editBubbles = document.getElementById('edit-bubble-container');
  compileSpeechBubbles(panel, editBubbles);
  
  // Measure and draw tails in editor preview
  setTimeout(() => {
    renderSpeechBubbleTails(panel, editStage);
  }, 40);
  
  const capTop = document.getElementById('edit-caption-top');
  const capBottom = document.getElementById('edit-caption-bottom');
  if (panel.captionTop && panel.captionTop.trim() !== '') {
    capTop.classList.remove('hide');
    capTop.innerText = panel.captionTop;
  } else {
    capTop.classList.add('hide');
  }
  if (panel.captionBottom && panel.captionBottom.trim() !== '') {
    capBottom.classList.remove('hide');
    capBottom.innerText = panel.captionBottom;
  } else {
    capBottom.classList.add('hide');
  }
  
  const editSfx = document.getElementById('edit-sfx-overlay');
  if (panel.sfx && panel.sfx.trim() !== '') {
    editSfx.innerText = panel.sfx;
    editSfx.classList.add('active');
  } else {
    editSfx.innerText = '';
    editSfx.classList.remove('active');
  }
}

function saveCurrentEditorChanges() {
  const panel = panels[editorPanelIdx];
  
  panel.rajesh.show = document.getElementById('edit-rajesh-show').checked;
  panel.rajesh.pose = document.getElementById('edit-rajesh-pose').value;
  panel.rajesh.text = document.getElementById('edit-rajesh-text').value;
  panel.rajesh.bubble = document.getElementById('edit-rajesh-bubble').value;
  panel.rajesh.x = parseInt(document.getElementById('edit-rajesh-x').value);
  panel.rajesh.y = parseInt(document.getElementById('edit-rajesh-y').value);
  panel.rajesh.scale = parseInt(document.getElementById('edit-rajesh-scale').value);
  
  panel.vipaksha.show = document.getElementById('edit-vipaksha-show').checked;
  panel.vipaksha.pose = document.getElementById('edit-vipaksha-pose').value;
  panel.vipaksha.text = document.getElementById('edit-vipaksha-text').value;
  panel.vipaksha.bubble = document.getElementById('edit-vipaksha-bubble').value;
  panel.vipaksha.x = parseInt(document.getElementById('edit-vipaksha-x').value);
  panel.vipaksha.y = parseInt(document.getElementById('edit-vipaksha-y').value);
  panel.vipaksha.scale = parseInt(document.getElementById('edit-vipaksha-scale').value);
  
  panel.extra.show = document.getElementById('edit-extra-show').checked;
  panel.extra.text = document.getElementById('edit-extra-text').value;
  panel.extra.bubble = document.getElementById('edit-extra-bubble').value;
  panel.extra.x = parseInt(document.getElementById('edit-extra-x').value);
  panel.extra.y = parseInt(document.getElementById('edit-extra-y').value);
  panel.extra.scale = parseInt(document.getElementById('edit-extra-scale').value);
  
  panel.bg = document.getElementById('edit-bg-select').value;
  panel.captionTop = document.getElementById('edit-caption-1').value;
  panel.captionBottom = document.getElementById('edit-caption-2').value;
  panel.sfx = document.getElementById('edit-sfx-text').value;
  
  localStorage.setItem("comic_panels_custom", JSON.stringify(panels));
  
  renderActivePanel(activePanelIdx);
  renderBookLayoutGrid();
  loadPanelToEditor(editorPanelIdx);
  
  const saveBtn = document.getElementById('btn-save-panel');
  const origText = saveBtn.innerText;
  saveBtn.innerText = "Saved Successfully!";
  saveBtn.style.background = "#22c55e";
  setTimeout(() => {
    saveBtn.innerText = origText;
    saveBtn.style.background = "";
  }, 1500);
}

function resetActivePanel() {
  if (confirm("Reset this panel back to script defaults?")) {
    panels[editorPanelIdx] = {...DEFAULT_PANELS[editorPanelIdx]};
    localStorage.setItem("comic_panels_custom", JSON.stringify(panels));
    
    renderActivePanel(activePanelIdx);
    renderBookLayoutGrid();
    loadPanelToEditor(editorPanelIdx);
  }
}

// --------------------------------------------------------------------------
// 9. UPGRADED WEB AUDIO SYNTHESIZER (LOFI BEAT DRUMS & MUSIC SYNTH)
// --------------------------------------------------------------------------
let audioCtx = null;
let musicInterval = null;
let isMusicPlaying = false;
let sfxEnabled = true;

function initAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

// Retro melody drum & lofi chord synth engine loop
function playLofiTheme() {
  initAudioContext();
  isMusicPlaying = true;
  document.getElementById('btn-toggle-music').classList.add('active');
  document.getElementById('btn-toggle-music').innerText = "Pause Music";
  
  let step = 0;
  // Romantic progression chords
  const progressions = [
    [174.61, 220.00, 261.63], // F4, A4, C5
    [233.08, 293.66, 349.23], // Bb4, D5, F5
    [261.63, 329.63, 392.00], // C4, E4, G4
    [174.61, 220.00, 261.63]
  ];
  
  const melody = [
    349.23, 392.00, 440.00, 523.25, 440.00, 392.00, 349.23, 293.66
  ];
  
  musicInterval = setInterval(() => {
    if (audioCtx.state === 'suspended') return;
    
    const time = audioCtx.currentTime;
    
    // Play lofi chord progression
    const chord = progressions[Math.floor(step / 2) % progressions.length];
    chord.forEach(freq => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.04, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 1.8);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(time);
      osc.stop(time + 1.9);
    });
    
    // Play melody note
    if (step % 2 === 0) {
      const noteFreq = melody[Math.floor(step / 2) % melody.length];
      const oscM = audioCtx.createOscillator();
      const gainM = audioCtx.createGain();
      oscM.type = 'sine';
      oscM.frequency.setValueAtTime(noteFreq, time);
      
      // Detuned vibrato channels for lofi style
      oscM.frequency.linearRampToValueAtTime(noteFreq + 4, time + 0.25);
      oscM.frequency.linearRampToValueAtTime(noteFreq - 4, time + 0.5);
      oscM.frequency.linearRampToValueAtTime(noteFreq, time + 0.85);
      
      gainM.gain.setValueAtTime(0.025, time);
      gainM.gain.exponentialRampToValueAtTime(0.001, time + 0.85);
      oscM.connect(gainM);
      gainM.connect(audioCtx.destination);
      oscM.start(time);
      oscM.stop(time + 0.9);
    }
    
    // UPGRADED DRUM SYSTEM: Periodic Kick drum and Hi-hat noise bursts
    // 1. Kick beat on step 0 and 2
    if (step % 2 === 0) {
      const kickOsc = audioCtx.createOscillator();
      const kickGain = audioCtx.createGain();
      kickOsc.type = 'sine';
      kickOsc.frequency.setValueAtTime(130, time);
      kickOsc.frequency.exponentialRampToValueAtTime(30, time + 0.2); // Frequency sweep
      
      kickGain.gain.setValueAtTime(0.08, time);
      kickGain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);
      
      kickOsc.connect(kickGain);
      kickGain.connect(audioCtx.destination);
      kickOsc.start(time);
      kickOsc.stop(time + 0.25);
    }
    
    // 2. Hi-hat noise on eighth notes (half steps)
    const hatOsc = audioCtx.createOscillator(); // noise approximation
    const hatGain = audioCtx.createGain();
    
    // Generate white noise approximation via high frequency oscillator
    hatOsc.type = 'triangle';
    hatOsc.frequency.setValueAtTime(8000, time);
    hatGain.gain.setValueAtTime(0.008, time);
    hatGain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);
    
    hatOsc.connect(hatGain);
    hatGain.connect(audioCtx.destination);
    hatOsc.start(time);
    hatOsc.stop(time + 0.08);
    
    step = (step + 1) % 8;
  }, 500); // 120 bpm speed
}

function stopLofiTheme() {
  isMusicPlaying = false;
  clearInterval(musicInterval);
  document.getElementById('btn-toggle-music').classList.remove('active');
  document.getElementById('btn-toggle-music').innerText = "Play Lofi Theme";
}

function triggerAudioSFX(sfxName) {
  if (!sfxEnabled) return;
  initAudioContext();
  const time = audioCtx.currentTime;
  
  if (sfxName === 'AHHH!') {
    // Halwa burning tongue
    const bufferSize = audioCtx.sampleRate * 0.4;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1200, time);
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.08, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(time);
    
    const osc = audioCtx.createOscillator();
    const oscGain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(350, time);
    osc.frequency.linearRampToValueAtTime(1100, time + 0.15);
    osc.frequency.linearRampToValueAtTime(500, time + 0.3);
    osc.frequency.linearRampToValueAtTime(1400, time + 0.45);
    oscGain.gain.setValueAtTime(0.04, time);
    oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.5);
    osc.connect(oscGain);
    oscGain.connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + 0.5);
  }
  else if (sfxName === 'THUD!') {
    // KICK thud
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, time);
    osc.frequency.quadraticRampToValueAtTime(750, time + 0.35);
    gain.gain.setValueAtTime(0.06, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + 0.4);
    
    const thudOsc = audioCtx.createOscillator();
    const thudGain = audioCtx.createGain();
    thudOsc.type = 'triangle';
    thudOsc.frequency.setValueAtTime(110, time);
    thudOsc.frequency.exponentialRampToValueAtTime(25, time + 0.25);
    thudGain.gain.setValueAtTime(0.32, time);
    thudGain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
    thudOsc.connect(thudGain);
    thudGain.connect(audioCtx.destination);
    thudOsc.start(time);
    thudOsc.stop(time + 0.35);
  }
  else if (sfxName === 'SPLASH!') {
    const bufferSize = audioCtx.sampleRate * 0.65;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const bandpass = audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(320, time);
    bandpass.frequency.exponentialRampToValueAtTime(130, time + 0.55);
    bandpass.Q.setValueAtTime(2.2, time);
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.26, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.6);
    noise.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(time);
  }
}

// --------------------------------------------------------------------------
// 10. CLIENT-SIDE PDF GENERATOR
// --------------------------------------------------------------------------
async function generateComicBookPDF() {
  const loading = document.getElementById('loading-overlay');
  const loadingText = document.getElementById('loading-text');
  
  loading.classList.remove('hide');
  document.getElementById('btn-grid-mode').click();
  
  try {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const totalPages = 8;
    
    for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
      loadingText.innerText = `Compiling page ${pageNum} of 8...`;
      
      const pageEl = document.getElementById(`comic-page-${pageNum}`);
      pageEl.style.width = '800px';
      
      const canvas = await html2canvas(pageEl, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      
      pageEl.style.width = '';
      
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdfWidth = 210;
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      const topOffset = (297 - pdfHeight) / 2;
      
      if (pageNum > 1) {
        pdf.addPage();
      }
      
      pdf.addImage(imgData, 'JPEG', 0, Math.max(0, topOffset), pdfWidth, pdfHeight);
    }
    
    pdf.save('Love_Langar_Pan_Masala_Revamped_Comic.pdf');
  } catch (error) {
    console.error("PDF compilation failed:", error);
    alert("Encountered compilation errors. Use direct Ctrl+P print-to-PDF options!");
  } finally {
    loading.classList.add('hide');
  }
}

// --------------------------------------------------------------------------
// 11. AUTOPLAY & TIMELINE SYSTEM
// --------------------------------------------------------------------------
let autoplayInterval = null;
let isAutoplayActive = false;

function startAutoplay() {
  isAutoplayActive = true;
  document.getElementById('btn-play-autoplay').classList.add('active');
  document.getElementById('btn-play-autoplay').querySelector('.icon-play').classList.add('hide');
  document.getElementById('btn-play-autoplay').querySelector('.icon-pause').classList.remove('hide');
  
  const getSpeed = () => parseInt(document.getElementById('select-play-speed').value);
  
  const playNextStep = () => {
    if (activePanelIdx < panels.length - 1) {
      renderActivePanel(activePanelIdx + 1);
      autoplayInterval = setTimeout(playNextStep, getSpeed());
    } else {
      stopAutoplay();
    }
  };
  
  autoplayInterval = setTimeout(playNextStep, getSpeed());
}

function stopAutoplay() {
  isAutoplayActive = false;
  clearTimeout(autoplayInterval);
  document.getElementById('btn-play-autoplay').classList.remove('active');
  document.getElementById('btn-play-autoplay').querySelector('.icon-play').classList.remove('hide');
  document.getElementById('btn-play-autoplay').querySelector('.icon-pause').classList.add('hide');
}

// --------------------------------------------------------------------------
// 12. APP EVENT INITIALIZATION & ROUTING
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  renderActivePanel(0);
  renderBookLayoutGrid();
  populateEditorPanelSelector();
  loadPanelToEditor(0);
  
  // Tab Routing
  const viewPlayer = document.getElementById('view-player');
  const viewGrid = document.getElementById('view-grid');
  const viewEditor = document.getElementById('view-editor');
  
  const btnPlayer = document.getElementById('btn-player-mode');
  const btnGrid = document.getElementById('btn-grid-mode');
  const btnEditor = document.getElementById('btn-editor-mode');
  
  function switchView(activeBtn, activeView) {
    [btnPlayer, btnGrid, btnEditor].forEach(btn => btn.classList.remove('active'));
    [viewPlayer, viewGrid, viewEditor].forEach(view => view.classList.remove('active'));
    
    activeBtn.classList.add('active');
    activeView.classList.add('active');
    stopAutoplay();
    
    // Force redraw layout grids or timelines to recalculate bubble sizes/offsets
    if (activeView === viewPlayer) {
      renderActivePanel(activePanelIdx);
    } else if (activeView === viewGrid) {
      renderBookLayoutGrid();
    } else if (activeView === viewEditor) {
      loadPanelToEditor(document.getElementById('edit-panel-selector').value);
    }
  }
  
  btnPlayer.addEventListener('click', () => switchView(btnPlayer, viewPlayer));
  btnGrid.addEventListener('click', () => switchView(btnGrid, viewGrid));
  btnEditor.addEventListener('click', () => switchView(btnEditor, viewEditor));
  
  // Resize handler to recalculate tail overlays dynamically
  window.addEventListener('resize', () => {
    if (viewPlayer.classList.contains('active')) {
      renderSpeechBubbleTails(panels[activePanelIdx], document.getElementById('comic-panel-stage'));
    } else if (viewEditor.classList.contains('active')) {
      renderSpeechBubbleTails(panels[editorPanelIdx], document.getElementById('editor-panel-stage'));
    }
  });

  // Timeline slider
  const progressSlider = document.getElementById('player-progress-bar');
  progressSlider.addEventListener('input', (e) => {
    stopAutoplay();
    renderActivePanel(parseInt(e.target.value) - 1);
  });
  
  document.getElementById('btn-prev-panel').addEventListener('click', () => {
    stopAutoplay();
    if (activePanelIdx > 0) {
      renderActivePanel(activePanelIdx - 1);
    }
  });
  
  document.getElementById('btn-next-panel').addEventListener('click', () => {
    stopAutoplay();
    if (activePanelIdx < panels.length - 1) {
      renderActivePanel(activePanelIdx + 1);
    }
  });
  
  document.getElementById('btn-play-autoplay').addEventListener('click', () => {
    if (isAutoplayActive) stopAutoplay(); else startAutoplay();
  });
  
  // Keyboard triggers
  window.addEventListener('keydown', (e) => {
    if (document.activeElement.tagName === 'TEXTAREA' || document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT') {
      return;
    }
    if (e.key === 'ArrowLeft') {
      stopAutoplay();
      if (activePanelIdx > 0) renderActivePanel(activePanelIdx - 1);
    } else if (e.key === 'ArrowRight') {
      stopAutoplay();
      if (activePanelIdx < panels.length - 1) renderActivePanel(activePanelIdx + 1);
    } else if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      if (isAutoplayActive) stopAutoplay(); else startAutoplay();
    }
  });
  
  // Audio handlers
  document.getElementById('btn-toggle-music').addEventListener('click', () => {
    if (isMusicPlaying) stopLofiTheme(); else playLofiTheme();
  });
  
  const btnToggleSfx = document.getElementById('btn-toggle-sfx');
  btnToggleSfx.addEventListener('click', () => {
    sfxEnabled = !sfxEnabled;
    btnToggleSfx.classList.toggle('active', sfxEnabled);
    btnToggleSfx.innerText = sfxEnabled ? "SFX Enabled" : "SFX Muted";
  });
  
  // Editor selectors
  const editSelector = document.getElementById('edit-panel-selector');
  editSelector.addEventListener('change', (e) => {
    loadPanelToEditor(parseInt(e.target.value));
  });
  
  // Real-time editor updates
  const sliders = [
    { el: 'edit-rajesh-x', val: 'val-rajesh-x' },
    { el: 'edit-rajesh-y', val: 'val-rajesh-y' },
    { el: 'edit-rajesh-scale', val: 'val-rajesh-scale' },
    { el: 'edit-vipaksha-x', val: 'val-vipaksha-x' },
    { el: 'edit-vipaksha-y', val: 'val-vipaksha-y' },
    { el: 'edit-vipaksha-scale', val: 'val-vipaksha-scale' },
    { el: 'edit-extra-x', val: 'val-extra-x' },
    { el: 'edit-extra-y', val: 'val-extra-y' },
    { el: 'edit-extra-scale', val: 'val-extra-scale' }
  ];
  
  sliders.forEach(slide => {
    const input = document.getElementById(slide.el);
    const feedback = document.getElementById(slide.val);
    input.addEventListener('input', (e) => {
      feedback.innerText = `${e.target.value}%`;
      const panel = panels[editorPanelIdx];
      const part = slide.el.split('-')[1];
      const field = slide.el.split('-')[2];
      panel[part][field] = parseInt(e.target.value);
      
      const targetDiv = document.getElementById(`edit-char-${part === 'extra' ? 'extra' : (part === 'rajesh' ? 'left' : 'right')}`);
      if (panel[part].show) {
        targetDiv.style.left = `${panel[part].x}%`;
        targetDiv.style.bottom = `${panel[part].y}%`;
        const factor = (part === 'extra') ? 80 : 90;
        targetDiv.style.width = `${45 * (panel[part].scale / 100)}%`;
        targetDiv.style.height = `${factor * (panel[part].scale / 100)}%`;
      }
      
      const editBubbles = document.getElementById('edit-bubble-container');
      compileSpeechBubbles(panel, editBubbles);
      // Redraw tails dynamically
      renderSpeechBubbleTails(panel, document.getElementById('editor-panel-stage'));
    });
  });
  
  // Switch tabs in editor
  const tabBtns = document.querySelectorAll('.editor-tab-btn');
  const tabContents = document.querySelectorAll('.editor-tab-content');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });
  
  document.getElementById('btn-save-panel').addEventListener('click', saveCurrentEditorChanges);
  document.getElementById('btn-reset-panel').addEventListener('click', resetActivePanel);
  document.getElementById('btn-download-pdf').addEventListener('click', generateComicBookPDF);
});
