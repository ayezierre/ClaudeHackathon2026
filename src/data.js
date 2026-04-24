export const DEMO_INPUT =
  "The city proposes increasing downtown parking meter fees by 20% to fund public transportation improvements. " +
  "The ordinance would take effect January 1st and apply to all metered parking zones within the downtown business district.";

export const MOCK_RESULT = {
  summary: [
    "Downtown parking meter fees would increase by 20%, effective January 1st.",
    "The extra revenue would be directed entirely toward funding public transportation improvements.",
    "Drivers using metered spots downtown will pay more, while transit riders may benefit from improved bus or rail service.",
  ],
  who: ["Drivers", "Commuters", "Downtown Businesses", "Transit Riders", "Taxpayers", "City Workers"],
  benefits: [
    "More dedicated funding for public transportation infrastructure",
    "Potentially improved bus, rail, or transit frequency and reliability",
    "Encourages alternative transportation, reducing traffic and emissions",
  ],
  concerns: [
    "Higher parking costs could deter shoppers and visitors from downtown businesses",
    "Drivers with no transit alternatives face unavoidable cost increases",
    "Residents may want specific details on how funds will be tracked and audited",
  ],
  why: "This proposal creates a direct tradeoff between higher parking costs for drivers and better public transportation funding — a classic urban policy debate about who pays for shared infrastructure.",
  questions: [
    "How exactly will the new parking revenue be allocated — is it legally ringfenced for transit only?",
    "Will there be any discounts, caps, or protections for low-income residents and essential workers?",
    "How will the city measure and publicly report whether transit service actually improves after the fee increase?",
  ],
};

export const FEATURES = [
  {
    icon: "📖",
    title: "Plain-English Explanations",
    desc: "Dense legalese is automatically rewritten at a clear, readable level — no law degree required.",
    color: "bg-blue-50",
  },
  {
    icon: "🎛️",
    title: "Reading Level Options",
    desc: "Choose the depth that's right for you.",
    badges: ["Basic", "Standard", "Detailed"],
    color: "bg-blue-50",
  },
  {
    icon: "🌐",
    title: "Multi-Language Ready",
    desc: "Summaries in Spanish, Mandarin, Vietnamese, Arabic, and 50+ other languages.",
    color: "bg-green-50",
  },
  {
    icon: "⚖️",
    title: "Neutral Civic Summaries",
    desc: "No political bias. No spin. Balanced analysis of benefits and concerns from multiple perspectives.",
    color: "bg-purple-50",
  },
  {
    icon: "🗳️",
    title: "Better Public Participation",
    desc: "Equipped citizens can engage meaningfully in local government using plain-language summaries.",
    color: "bg-amber-50",
  },
  {
    icon: "🔒",
    title: "Privacy First",
    desc: "Documents are processed securely. No data is stored or shared with third parties.",
    color: "bg-red-50",
  },
];

export const STEPS = [
  {
    num: 1,
    title: "Paste a document",
    desc: "Copy any bill, ordinance, public notice, or policy proposal and paste it into the tool.",
  },
  {
    num: 2,
    title: "AI simplifies it",
    desc: "Our AI reads the full document and extracts key points, impacts, and tradeoffs in plain English.",
  },
  {
    num: 3,
    title: "Understand and act",
    desc: "Get a complete civic briefing — ready to share, discuss, or bring to your next public meeting.",
  },
];
