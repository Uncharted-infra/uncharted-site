export type FaqItem = { q: string; a: string };
export type Entry = { keywords: string[]; context?: string[]; answer: string };

export const PICKUP_PAYMENT_ANSWER =
  "Pay at pickup is the default. Shops can also turn on optional online payments through Stripe-hosted checkout.";

export const TEAM_ROLES_ANSWER =
  "Owner, manager, and staff roles are included, so each person can access the tools they need.";

export const ENTRIES: Entry[] = [
  {
    keywords: ["pay", "stripe", "payout", "card", "deposit", "paid", "pay online", "online pay", "pay at pickup"],
    context: ["money"],
    answer: PICKUP_PAYMENT_ANSWER,
  },
  {
    keywords: ["team", "staff", "employee", "manager", "role"],
    context: ["owner", "account"],
    answer: TEAM_ROLES_ANSWER,
  },
  {
    keywords: ["price", "pricing", "cost", "free", "expensive", "subscription", "fee", "charge", "how much"],
    answer:
      "Uncharted is free while we're building. We'll announce pricing before anything changes, and early shops keep their terms.",
  },
  {
    keywords: ["signup", "sign", "join", "claim", "onboard", "start", "started", "register", "long", "minutes"],
    answer:
      "Signing up takes about ten minutes. You tell us your hours and pickup details, and your storefront is live.",
  },
  {
    keywords: ["website", "storefront", "menu", "site", "page", "hours", "online"],
    answer:
      "You don't need an existing website. Your Uncharted storefront comes with your menu, hours, and pickup details built in.",
  },
  {
    keywords: ["inventory", "ingredient", "ingredients", "track", "tracking", "supplies"],
    context: ["stock"],
    answer:
      "Every sale decrements the ingredients behind it. Uncharted keeps a live count of what's on hand and how many days each ingredient has left.",
  },
  {
    keywords: ["reorder", "supplier", "out", "ran", "low", "restock"],
    answer:
      "When something is running low, Uncharted tells you what to order and when — based on how fast you're actually using it, not a fixed threshold.",
  },
  {
    keywords: ["flavor", "flavors", "trend", "trends", "trending", "network", "lab", "climbing", "popular"],
    answer:
      "Flavor trends are anonymous, aggregated demand across every shop on Uncharted. You see what's climbing before it's obvious — and get ideas for your next special.",
  },
  {
    keywords: ["privacy", "private", "data", "see", "competitor", "competitors", "other", "anonymous", "numbers", "safe"],
    answer:
      "Your numbers stay yours. Network trends are anonymous and aggregated — no shop ever sees another shop's sales, items, or customers.",
  },
  {
    keywords: ["pos", "square", "toast", "clover", "integration", "integrations", "register", "system"],
    answer:
      "You can start with Uncharted's ordering today. POS integrations — Square, Toast, and friends — are on the roadmap, so tell us what you use when you sign up.",
  },
  {
    keywords: ["checkout", "cart", "buy"],
    context: ["customer", "order", "pickup"],
    answer:
      "Customers order from your Uncharted storefront and pick up at your counter. You see every order, its status, and its pickup time in the dashboard.",
  },
  {
    keywords: ["delivery", "deliver", "shipping", "ship", "shipping", "driver", "doordash"],
    answer:
      "Uncharted is pickup-first — that's where margins are best for independent shops. Delivery options come later.",
  },
  {
    keywords: ["locations", "location", "multiple", "second"],
    answer:
      "Multiple locations are on the roadmap. Tell us your setup when you sign up — it helps us prioritize.",
  },
  {
    keywords: ["support", "contact", "help", "email", "question", "talk", "human", "someone"],
    answer:
      "Email hello@uncharted.sh and a human replies. We're small and we read everything.",
  },
  {
    keywords: ["eligible", "eligibility", "bakery", "bakeries", "ice", "cream", "scoop", "candy", "chocolate", "chocolatier", "donut", "donuts", "patisserie", "cake", "cakes", "cookie", "cookies", "type", "kind"],
    context: ["shop"],
    answer:
      "Uncharted is built for independent sweet shops: bakeries, scoop shops, candy makers, patisseries, chocolatiers, donut shops — if it has sugar and a counter, it fits.",
  },
];

export const FALLBACK =
  "No matching FAQ. Try a topic like pricing, inventory, or pickup.";

const STOPWORDS = new Set([
  "a", "an", "the", "is", "it", "do", "does", "i", "my", "can", "how",
  "what", "to", "of", "in", "on", "for", "with", "and", "or", "you",
  "your", "we", "our", "be", "are", "there", "this", "that", "will", "if",
]);

function normalizeText(text: string) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).join(" ");
}

function stem(word: string) {
  if (word.length <= 3) return word;
  const singular = word
    .replace(/([^aeiou])ies$/, "$1y")
    .replace(/(ch|sh|ss|x|zz)es$/, "$1")
    .replace(/([^isu])s$/, "$1");
  return singular.replace(/^(.{3,})(?:ing|ment)$/, "$1");
}

function topicForms(terms: string[]) {
  return new Set(terms.map((term) => normalizeText(term).split(" ").map(stem).join(" ")));
}

const TOPICS = ENTRIES.map(({ keywords, context = [], answer }) => ({
  keywords: topicForms(keywords),
  context: topicForms(context),
  answer,
}));

export function answer(question: string, presets: readonly FaqItem[] = []): string {
  const normalized = normalizeText(question);
  const preset = presets.find(({ q }) => normalizeText(q) === normalized);
  if (preset) return preset.a;

  const tokens = normalized.split(" ");
  const words = new Set(tokens.filter((word) => !STOPWORDS.has(word)).map(stem));
  const phrase = ` ${tokens.map(stem).join(" ")} `;
  let best = FALLBACK;
  let bestDistinctive = 0;
  let bestContext = 0;
  for (const topic of TOPICS) {
    let distinctive = 0;
    for (const keyword of topic.keywords) {
      if (words.has(keyword)) distinctive += 1;
      else if (keyword.includes(" ") && phrase.includes(` ${keyword} `)) {
        distinctive += keyword.split(" ").length;
      }
    }
    let context = 0;
    for (const word of topic.context) {
      if (words.has(word)) context += 1;
    }
    if (distinctive > bestDistinctive || (distinctive === bestDistinctive && context > bestContext)) {
      best = topic.answer;
      bestDistinctive = distinctive;
      bestContext = context;
    } else if (distinctive === bestDistinctive && context === bestContext) {
      best = FALLBACK;
    }
  }
  return best;
}
