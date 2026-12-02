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
      "Join the pilot to bring your menu, hours, and pickup details into a shareable storefront. The examples here are fictional previews, not a live shop setup.",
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
      "Automatic ingredient tracking is not a claim of this pilot. The landing preview focuses on menu import, pickup orders, and shop-assistant suggestions.",
  },
  {
    keywords: ["reorder", "supplier", "out", "ran", "low", "restock"],
    answer:
      "When something is running low, check your actual stock before buying. This preview does not track ingredients or place supplier orders.",
  },
  {
    keywords: ["flavor", "flavors", "trend", "trends", "trending", "network", "lab", "climbing", "popular"],
    answer:
      "The shop assistant uses your own menu and recent orders, not a network-wide flavor trend feed. These examples show fictional inputs, confidence, and the limits of thin history.",
  },
  {
    keywords: ["privacy", "private", "data", "see", "competitor", "competitors", "other", "anonymous", "numbers", "safe"],
    answer:
      "The examples on this site are fictional. The shop-assistant preview is based on one shop’s sample menu and orders, not other sellers’ private numbers.",
  },
  {
    keywords: ["pos", "square", "toast", "clover", "integration", "integrations", "register", "system"],
    answer:
      "POS integrations are on the roadmap, not part of this pilot. Tell us what you use when you sign up.",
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
      "Uncharted is built for independent sweet shops, especially scoop shops and Instagram bakers. You don’t need a physical counter to share a menu and take pickup orders.",
  },
];

export const FALLBACK =
  "No matching FAQ. Try a topic like pricing, the shop assistant, or pickup.";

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
