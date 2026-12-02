export type BlogBlock =
  | { kind: "heading"; id: string; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "steps"; items: { title: string; text: string }[] }
  | { kind: "table"; headers: string[]; rows: string[][]; caption?: string }
  | { kind: "callout"; label: string; text: string };

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  /** On-page H1 */
  title: string;
  /** Browser/SERP title tag */
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  primaryKeyword: string;
  keywords: string[];
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  author: { name: string; role: string };
  hero: { src: string; alt: string; width: number; height: number };
  /** Answer-engine friendly direct answer, rendered as a highlighted summary */
  answerSummary: string;
  keyTakeaways: string[];
  body: BlogBlock[];
  faqs: BlogFaq[];
  relatedSlugs: string[];
  cta: { heading: string; text: string };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "whatsapp-ai-agent-for-business",
    title: "WhatsApp AI Agent for Business: From First Inquiry to CRM-Ready Lead",
    seoTitle: "WhatsApp AI Agent for Business: Inquiry to CRM Lead | PropheC AI",
    metaDescription:
      "A WhatsApp AI agent reads an inquiry, qualifies intent, checks live pricing and writes the lead into your CRM in one unbroken flow. Here is how it works.",
    excerpt:
      "A chatbot answers questions. An agent closes the loop: it qualifies the buyer, checks your live catalogue, replies in their language and files the lead in your CRM. Here is the architecture, the prerequisites and the failure modes.",
    category: "AI Agents",
    primaryKeyword: "WhatsApp AI agent",
    keywords: [
      "WhatsApp AI agent",
      "WhatsApp automation for business",
      "AI lead qualification",
      "WhatsApp CRM integration",
      "AI sales agent India",
      "WhatsApp Business API automation",
      "conversational AI for sales",
      "AI chatbot vs AI agent",
    ],
    publishedAt: "2026-11-24",
    updatedAt: "2026-12-02",
    readingMinutes: 9,
    author: { name: "PropheC AI", role: "AI Systems & Automation" },
    hero: {
      src: "/blog/whatsapp-ai-agent-for-business.png",
      alt: "Diagram of a WhatsApp AI agent flow: an incoming customer message passes through an intent and catalogue layer and is written into a CRM record.",
      width: 1200,
      height: 630,
    },
    answerSummary:
      "A WhatsApp AI agent is an autonomous system that reads an incoming WhatsApp message, works out what the customer actually wants, checks it against your live catalogue and pricing rules, replies in the customer's language, and writes a structured lead record into your CRM without a human touching the thread. Unlike a chatbot, it does not follow a fixed script. It decides which action to take next, and it escalates to a person when confidence or deal value crosses a threshold you set.",
    keyTakeaways: [
      "A chatbot answers; an agent acts. The real difference is whether the system can write to your CRM, catalogue and calendar, not how human the reply reads.",
      "WhatsApp is where most Indian buyers already open the conversation, which makes it the highest-leverage place to put an agent.",
      "The hard part is not language. It is grounding: the agent must answer from your live pricing and stock, never from a model's general memory.",
      "Run the agent in read-only shadow mode first and measure its precision against what your team actually did.",
      "Keep a human approval step on anything that commits money, discounts or legal terms.",
    ],
    body: [
      {
        kind: "heading",
        id: "what-is-a-whatsapp-ai-agent",
        text: "What is a WhatsApp AI agent?",
      },
      {
        kind: "paragraph",
        text: "A WhatsApp AI agent is software that holds a real conversation on WhatsApp and then does something with it. It parses the inquiry, decides whether the person is ready to buy, queries your product catalogue and pricing guidelines, answers in the language the customer wrote in, and logs the whole exchange as a structured record in your CRM.",
      },
      {
        kind: "paragraph",
        text: "The word that matters is agent. A chatbot picks a reply from a decision tree you drew in advance. An agent is given a goal, a set of tools and a set of boundaries, and it chooses the sequence of steps itself. That is why an agent can handle an inquiry that nobody anticipated, and why it needs guardrails a chatbot never did.",
      },
      {
        kind: "heading",
        id: "chatbot-vs-ai-agent",
        text: "Chatbot vs WhatsApp AI agent: what actually changes",
      },
      {
        kind: "table",
        caption:
          "The practical differences between a scripted WhatsApp chatbot and an autonomous WhatsApp AI agent.",
        headers: ["Dimension", "Scripted chatbot", "WhatsApp AI agent"],
        rows: [
          [
            "Conversation logic",
            "Fixed decision tree built in advance",
            "Chooses the next step from a goal and a tool set",
          ],
          [
            "Off-script questions",
            "Falls back to a menu or a human",
            "Reasons about the question and answers or escalates",
          ],
          [
            "Source of answers",
            "Hard-coded replies",
            "Live catalogue, pricing rules and internal knowledge base",
          ],
          [
            "What it writes to",
            "Usually nothing, or a flat transcript log",
            "CRM records, stage changes, tasks, calendar holds",
          ],
          [
            "Language",
            "One language per flow, translated manually",
            "Replies in the language the customer used",
          ],
          [
            "Maintenance",
            "Edit the tree every time the business changes",
            "Update the data and the rules; behaviour follows",
          ],
          [
            "Main risk",
            "Dead ends and abandoned conversations",
            "Confident wrong answers if grounding is weak",
          ],
        ],
      },
      {
        kind: "heading",
        id: "how-it-handles-one-inquiry",
        text: "How a WhatsApp AI agent handles one inquiry, step by step",
      },
      {
        kind: "paragraph",
        text: "Take an ordinary message: a buyer sends a product photo and asks whether you have it in a different size, and what it would cost delivered to their city. A well-built agent runs five moves.",
      },
      {
        kind: "steps",
        items: [
          {
            title: "Receive and interpret",
            text: "The agent ingests the message, attachments included, and extracts what is being asked: the product reference, the variant, the delivery location and the implicit question about price.",
          },
          {
            title: "Qualify intent",
            text: "It judges how close this person is to buying and what is missing. A request for a delivered price is a stronger signal than a question about materials, and the agent tags the lead accordingly instead of treating every message the same.",
          },
          {
            title: "Ground the answer",
            text: "It queries the live catalogue for that variant, reads the current pricing guideline and checks stock. This is the step that separates a useful agent from a liability. The answer has to come from your system of record, not from the model's recollection.",
          },
          {
            title: "Respond, or stop",
            text: "If everything is inside the boundaries you set, the agent replies with the available variants, the price and the delivery window. If the request needs a discount, a custom quote or a commitment the agent is not permitted to make, it drafts the reply and hands it to a human instead of sending it.",
          },
          {
            title: "Record and route",
            text: "The exchange becomes a CRM record: contact enriched, product interest captured, lead stage set, follow-up task assigned, notification pushed to the right person. Nobody has to re-type the conversation into a system afterwards.",
          },
        ],
      },
      {
        kind: "callout",
        label: "The part teams underestimate",
        text: "Step five is where the return actually comes from. Most businesses already reply to WhatsApp messages quickly. What they lose is everything that never makes it into the CRM: the half-qualified buyer, the product that three people asked for last week, the follow-up nobody owned.",
      },
      {
        kind: "heading",
        id: "which-businesses-benefit",
        text: "Which businesses get the most from a WhatsApp AI agent?",
      },
      {
        kind: "paragraph",
        text: "The pattern that predicts value is simple: high inbound message volume, a catalogue or price list that changes, and a sales process where response speed decides who wins the deal. That describes a lot of Indian businesses.",
      },
      {
        kind: "list",
        items: [
          "Real estate and property: inquiry volume spikes around listings, and the first serious reply usually gets the site visit.",
          "Jewellery and considered retail: buyers send reference photos and expect variant, making-charge and availability answers in the thread.",
          "Hospitality: availability, rate and package questions arrive at all hours and convert badly if they wait until morning.",
          "B2B manufacturing and distribution: inbound requests for quotation need parsing, pricing against a guideline and a quote draft.",
          "Education and services: admission and eligibility questions repeat constantly and rarely need a human until the shortlist stage.",
        ],
      },
      {
        kind: "heading",
        id: "what-you-need-in-place",
        text: "What you need in place before you start",
      },
      {
        kind: "paragraph",
        text: "An agent is only as good as the systems behind it. Five things decide whether a deployment works.",
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "A WhatsApp Business Platform number. Automated, programmatic messaging runs on the official API, not on a personal or basic Business app account.",
          "One source of truth for products and prices. If three spreadsheets disagree about a price, the agent will confidently quote the wrong one.",
          "A CRM the agent can write to. Without a write path, you get faster replies and no compounding asset.",
          "Written escalation rules. Name the deal value, the discount depth and the question types that must reach a human.",
            "A consent and retention position. Decide what you capture, why, how long you keep it and how a customer opts out, in line with India's Digital Personal Data Protection Act and your own policy.",
        ],
      },
      {
        kind: "heading",
        id: "how-to-roll-it-out",
        text: "How to roll it out without breaking customer trust",
      },
      {
        kind: "paragraph",
        text: "The deployments that fail are the ones that go straight to autonomous replies on day one. The sequence we use runs in four stages, and the third is the one nobody should skip.",
      },
      {
        kind: "steps",
        items: [
          {
            title: "Map the friction",
            text: "Audit the real inbox. Count message types, measure how long each takes a human, and find where leads are actually lost. The automation candidates are the repetitive, high-volume, low-judgement messages, not the interesting ones.",
          },
          {
            title: "Design with boundaries",
            text: "Give the agent explicit permissions, deterministic validation on anything numeric, and a hard list of actions it may never take alone. Boundaries are a design input, not a safety feature bolted on later.",
          },
          {
            title: "Shadow in read-only mode",
            text: "Let the agent draft every reply without sending any of them, alongside your team handling the thread as usual. Compare the two for a few weeks. You get a precision number instead of a hope, and you find the grounding gaps while they are still free.",
          },
          {
            title: "Scale into production",
            text: "Release the categories where measured precision is high, keep the human approval loop on the rest, and instrument everything. Telemetry on escalation rate and correction rate tells you when to widen the mandate.",
          },
        ],
      },
      {
        kind: "heading",
        id: "where-it-goes-wrong",
        text: "Where WhatsApp AI agents go wrong",
      },
      {
        kind: "list",
        items: [
          "Ungrounded pricing. The agent answers from training data instead of your price list and quotes a number you have to honour or retract.",
          "No escalation path. A frustrated customer loops with the agent instead of reaching a person, which costs more goodwill than the automation saved.",
          "No audit trail. When a quote is disputed, you cannot show what the agent read, decided and sent.",
          "Over-automating the wrong stage. Objection handling and negotiation are judgement work. Automate the qualification and the admin around them instead.",
          "Treating consent as an afterthought. Collect what you need for a stated purpose, say so, and keep a clean opt-out.",
        ],
      },
      {
        kind: "heading",
        id: "how-prophec-builds-this",
        text: "How PropheC builds this",
      },
      {
        kind: "paragraph",
        text: "[Argus, our intelligence layer](/#argus), is built around exactly this flow: a lead sends an inquiry on WhatsApp, Argus parses intent, checks live product availability, answers in real time, and logs the conversation into the CRM, with human oversight and audit approvals where they matter. The same agent pattern extends to inbox dispatch for inbound requests for quotation, pipeline sync across the sales cycle, and reconciliation against accounting and ERP systems.",
      },
      {
        kind: "paragraph",
        text: "If you are weighing this against a more conventional automation stack, read our breakdown of [agentic AI against RPA](/blog/agentic-ai-vs-rpa) next. It covers which tasks genuinely need an agent and which are better served by something deterministic.",
      },
    ],
    faqs: [
      {
        question: "Is a WhatsApp AI agent the same as a WhatsApp chatbot?",
        answer:
          "No. A chatbot follows a decision tree you build in advance and mostly sends replies. An AI agent is given a goal and a set of tools, chooses its own next step, answers from your live data, and writes results back into systems such as your CRM. The visible difference is that an agent can handle a question nobody scripted; the valuable difference is that it updates your records.",
      },
      {
        question: "Do I need the WhatsApp Business API to run an AI agent?",
        answer:
          "Yes. Programmatic, automated messaging at volume runs on the official WhatsApp Business Platform. The free WhatsApp Business app is designed for manual replies and simple canned messages, and it is not a supported foundation for an autonomous agent.",
      },
      {
        question: "Can a WhatsApp AI agent reply in Hindi and other Indian languages?",
        answer:
          "Yes. A modern agent detects the language of the incoming message and replies in it, including mixed Hindi-English messages, which is how a large share of Indian WhatsApp conversations are actually written. Accuracy still depends on grounding the reply in your own catalogue and pricing data rather than on general language ability.",
      },
      {
        question: "Will customers know they are talking to an AI agent?",
        answer:
          "They should. Disclosing that the first response is automated, and making the route to a human obvious, measurably reduces frustration and protects trust. It also sets the right expectation for the kind of question the agent can settle on its own.",
      },
      {
        question: "How long does it take to deploy a WhatsApp AI agent?",
        answer:
          "The build is rarely the constraint. What sets the timeline is how clean your product and pricing data is, whether your CRM exposes a write path, and how long you run read-only shadow mode before going live. A narrow first use case with tidy data moves quickly; a deployment that has to fix the underlying data first takes longer and should.",
      },
      {
        question: "Is customer data safe with a WhatsApp AI agent?",
        answer:
          "It depends on how the system is built, not on the model. The controls that matter are explicit purpose limitation, a defined retention window, scoped permissions so the agent reads only what it needs, an audit trail of every action, and a clear opt-out. Businesses operating in India should align these with the Digital Personal Data Protection Act and confirm their own obligations with counsel.",
      },
    ],
    relatedSlugs: ["agentic-ai-vs-rpa"],
    cta: {
      heading: "Put an agent on your busiest channel",
      text: "We map the friction, design the boundaries and shadow the workflow before anything goes autonomous. Tell us where your inquiries pile up.",
    },
  },
  {
    slug: "agentic-ai-vs-rpa",
    title: "Agentic AI vs RPA: Which Automation Actually Fits Your Workflows?",
    seoTitle: "Agentic AI vs RPA: Which Automation Fits Your Workflow? | PropheC AI",
    metaDescription:
      "RPA repeats a path you recorded. Agentic AI decides the path. Here is how they differ, where each one wins, and how to combine them without losing control.",
    excerpt:
      "RPA automates a sequence. Agentic AI automates a goal. The choice is not about which technology is newer, it is about whether your task has a stable rule or needs a judgement. A practical comparison, with a four-question test.",
    category: "Automation",
    primaryKeyword: "agentic AI vs RPA",
    keywords: [
      "agentic AI vs RPA",
      "AI workflow automation",
      "intelligent process automation",
      "RPA alternative",
      "AI agents for business process automation",
      "human-in-the-loop AI",
      "enterprise AI automation",
      "robotic process automation limitations",
    ],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    readingMinutes: 10,
    author: { name: "PropheC AI", role: "AI Systems & Automation" },
    hero: {
      src: "/blog/agentic-ai-vs-rpa.png",
      alt: "Side-by-side comparison diagram: RPA shown as a fixed linear track of recorded steps, agentic AI shown as an adaptive network that chooses its own path and escalates to a human.",
      width: 1200,
      height: 630,
    },
    answerSummary:
      "RPA automates a path you have already defined: it repeats a fixed sequence of clicks and field entries, and it breaks when the screen or the input changes. Agentic AI automates a goal: it reads unstructured input, decides which steps to take, calls your systems through APIs, and asks a human when it is unsure. Use RPA for high-volume, stable, rule-bound tasks where the cost of a wrong decision is high. Use agentic AI where the input is messy, the judgement is contextual, or your exception rate is already high. Most real operations end up running both, with the agent deciding and deterministic automation executing.",
    keyTakeaways: [
      "RPA is deterministic and brittle. Agentic AI is adaptive and probabilistic. Neither replaces the other outright.",
      "The question is not which tool is better, it is whether the task has a stable rule or needs a judgement.",
      "Exception rate is the cleanest signal. If your team already overrides the bot often, that task wants an agent.",
      "Agentic automation needs guardrails RPA never did: scoped permissions, deterministic validation, audit trails and approval loops.",
      "Shadow the workflow in read-only mode and measure precision before anything executes on its own.",
    ],
    body: [
      { kind: "heading", id: "what-is-rpa", text: "What is RPA?" },
      {
        kind: "paragraph",
        text: "Robotic process automation is software that imitates the exact steps a person takes in an application: open this screen, copy that field, paste it there, click submit. You define the path once and the bot repeats it precisely, thousands of times, without variation.",
      },
      {
        kind: "paragraph",
        text: "That precision is the whole point, and also the whole limitation. RPA does not understand what it is doing. Move a button, change a date format, send an invoice as a scanned image instead of a structured file, and the bot either stops or writes something wrong at speed.",
      },
      {
        kind: "heading",
        id: "what-is-agentic-ai",
        text: "What is agentic AI?",
      },
      {
        kind: "paragraph",
        text: "Agentic AI is software given a goal rather than a script. It interprets unstructured input, plans a sequence of actions, calls tools and systems to carry them out, checks its own result, and decides whether to continue or hand the work to a human.",
      },
      {
        kind: "paragraph",
        text: "An agent handling an inbound request for quotation can read an email and its attachments, pull the relevant line items, price them against your guidelines, draft the quote, and stop for approval because the order value crossed a threshold. No one recorded those steps. The agent chose them.",
      },
      {
        kind: "heading",
        id: "side-by-side-comparison",
        text: "Agentic AI vs RPA: side-by-side",
      },
      {
        kind: "table",
        caption:
          "How robotic process automation and agentic AI differ across the dimensions that decide a deployment.",
        headers: ["Dimension", "RPA", "Agentic AI"],
        rows: [
          [
            "What you define",
            "The exact sequence of steps",
            "The goal, the tools and the boundaries",
          ],
          [
            "Input it handles",
            "Structured, predictable fields",
            "Unstructured text, email, documents, conversation",
          ],
          [
            "How it decides",
            "Deterministic rules; same input, same output",
            "Reasons over context; may take different valid paths",
          ],
          [
            "Integration style",
            "Often screen and UI level, on top of the app",
            "APIs and tools, inside the system boundary",
          ],
          [
            "Exceptions",
            "Stops, or needs a rule written for every case",
            "Handles novel cases; escalates when confidence is low",
          ],
          [
            "Typical failure",
            "Breaks loudly when the interface changes",
            "Fails quietly with a plausible wrong answer",
          ],
          [
            "Maintenance burden",
            "Grows with every UI change and edge case",
            "Shifts to data quality, evaluation and guardrails",
          ],
          [
            "Auditability",
            "Trivial; the path is the specification",
            "Requires deliberate logging of inputs, reasoning and actions",
          ],
          [
            "Best for",
            "High-volume, stable, rule-bound, zero-tolerance tasks",
            "Messy input, contextual judgement, high exception rates",
          ],
        ],
      },
      {
        kind: "heading",
        id: "when-rpa-is-right",
        text: "When RPA is still the right answer",
      },
      {
        kind: "paragraph",
        text: "Agentic AI has taken most of the attention, which has made people underrate a tool that is genuinely better at certain jobs. Choose deterministic automation when:",
      },
      {
        kind: "list",
        items: [
          "The rule is stable and written down, and has not changed in a year.",
          "The input is already structured, and arrives the same shape every time.",
          "A probabilistic answer is unacceptable. Statutory filings and ledger postings want a path you can prove, not one you have to evaluate.",
          "The only interface is a screen. Some legacy systems expose no API, and clicking is the integration.",
          "Volume is enormous and per-task cost matters more than flexibility.",
        ],
      },
      {
        kind: "heading",
        id: "when-you-need-an-agent",
        text: "When you need an agent instead",
      },
      {
        kind: "list",
        items: [
          "The input is unstructured: emails, WhatsApp threads, scanned purchase orders, free-text tickets.",
          "Your exception rate is already high. Every exception is a rule you did not anticipate, and agents are built for exactly that.",
          "The task needs context from several systems at once to make one sensible decision.",
          "The right answer depends on judgement that your experienced staff make without being able to fully articulate it.",
          "The process changes often enough that maintaining recorded paths costs more than the automation saves.",
        ],
      },
      {
        kind: "callout",
        label: "The single best diagnostic",
        text: "Look at how often humans override your existing automation. A low override rate means the rule is good and RPA is doing its job. A high override rate means the work needs judgement, and no amount of additional rules will fix it.",
      },
      {
        kind: "heading",
        id: "how-to-combine-them",
        text: "How to combine agentic AI and RPA",
      },
      {
        kind: "paragraph",
        text: "The strongest architecture we deploy is not one or the other. It puts the agent where judgement is needed and keeps deterministic execution where correctness must be guaranteed.",
      },
      {
        kind: "paragraph",
        text: "The agent sits at the front: it reads the messy input, works out intent, decides what should happen, and assembles the parameters. The deterministic layer sits behind it: validated functions, existing RPA bots and API calls that perform the actual write. The agent decides; it does not improvise the transaction. That split gives you flexible intake with an execution path you can still prove.",
      },
      {
        kind: "heading",
        id: "four-question-test",
        text: "How to choose: a four-question test",
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "Is the input structured or messy? Structured points to RPA. Messy points to an agent.",
          "Is there one correct path, or does it depend? One path is a rule. It depends is a judgement.",
          "What does a wrong answer cost? High and irreversible means deterministic execution with human approval, whatever decides the input.",
          "How often do humans currently intervene? Rarely means your rule is sound. Constantly means you have been writing rules for a judgement problem.",
        ],
      },
      {
        kind: "heading",
        id: "guardrails",
        text: "The guardrails that make agentic automation safe to ship",
      },
      {
        kind: "paragraph",
        text: "An agent can act, which means the controls are not optional. Six of them do most of the work.",
      },
      {
        kind: "list",
        items: [
          "Scoped permissions: the agent reads and writes only the specific records the task requires, never a blanket service account.",
          "Deterministic validation: numbers, totals, inventory balances and ledger entries are checked by code, not accepted on the model's word.",
          "Read-only shadow mode: the agent drafts everything and executes nothing while you measure its precision against your team's actual decisions.",
          "Human-in-the-loop thresholds: explicit limits on value, discount depth and sensitivity above which a person must approve.",
          "Continuous telemetry: escalation rate, correction rate and drift tracked as live metrics, not reviewed once at launch.",
          "A rollback path: every autonomous action reversible, with an audit trail that shows what the agent read, decided and did.",
        ],
      },
      {
        kind: "heading",
        id: "worked-example",
        text: "A worked example: inbound RFQ handling",
      },
      {
        kind: "paragraph",
        text: "A distributor receives a few hundred requests for quotation a week by email. Formats vary, attachments are inconsistent, and half the requests need a clarifying question before anything can be priced. An RPA bot cannot parse that reliably, so the work stays manual and quotes go out late.",
      },
      {
        kind: "steps",
        items: [
          {
            title: "The agent triages",
            text: "It classifies each inbound message by intent and priority, recognises existing accounts, and flags executive or high-value senders.",
          },
          {
            title: "The agent extracts",
            text: "It parses attachments into line items and quantities, and asks the sender a clarifying question when a specification is genuinely ambiguous.",
          },
          {
            title: "Deterministic code prices",
            text: "Pricing runs through validated logic against your guidelines and current inventory, not through the model's arithmetic.",
          },
          {
            title: "A human approves",
            text: "Quotes above your threshold wait for sign-off, with the draft, the source documents and the reasoning attached.",
          },
          {
            title: "The system records",
            text: "The CRM is updated, the pipeline stage moves, and follow-up tasks are assigned without anyone re-entering data.",
          },
        ],
      },
      {
        kind: "paragraph",
        text: "This is the pattern behind [Argus, our intelligence layer](/#argus): semantic triage, contextual drafting, deterministic verification against ERP and accounting systems, and human approval where it matters. The same shape applies to customer conversations, which we cover in our guide to [building a WhatsApp AI agent](/blog/whatsapp-ai-agent-for-business).",
      },
    ],
    faqs: [
      {
        question: "Will agentic AI replace RPA?",
        answer:
          "Not entirely. Agentic AI replaces the brittle parts of RPA, the long chains of rules written to cover exceptions in messy processes. Deterministic automation remains better for high-volume, stable, rule-bound tasks where a provable path matters more than flexibility. The common end state is an agent deciding and deterministic automation executing.",
      },
      {
        question: "Is agentic AI more expensive than RPA?",
        answer:
          "The cost profile differs rather than simply being higher. RPA has low per-task cost and maintenance that grows with every interface change and new edge case. Agentic AI has higher per-task inference cost and maintenance that sits in data quality, evaluation and guardrails. For processes with high exception rates, agentic automation is usually cheaper in total because you stop paying people to handle what the rules missed.",
      },
      {
        question: "Can agentic AI work with legacy systems that have no API?",
        answer:
          "Yes, by combining the two approaches. The agent handles interpretation and decides what should happen, then calls an RPA bot or a scripted interface to perform the write in the legacy system. You get adaptive intake without having to replace the system of record first.",
      },
      {
        question: "How do I stop an AI agent from making a costly mistake?",
        answer:
          "Limit what it can do, not just what it should do. Scope its permissions to the records the task needs, validate anything numeric with deterministic code, require human approval above defined value and sensitivity thresholds, run read-only shadow mode until measured precision justifies autonomy, and keep an audit trail that makes every action reversible.",
      },
      {
        question: "What is intelligent process automation?",
        answer:
          "Intelligent process automation, or IPA, is the combination of deterministic automation with AI components such as document understanding, classification and now agentic decision-making. In practice it describes the hybrid architecture most organisations arrive at: AI interpreting and deciding at the front, rule-based execution carrying out the transaction.",
      },
      {
        question: "How quickly does an agentic workflow pay for itself?",
        answer:
          "It is driven by three things rather than a fixed timeline: how many hours the task consumes today, how high the current exception rate is, and how clean the data the agent must read already is. Workflows with heavy repetitive volume and a tidy system of record return value fastest. Workflows that require fixing the underlying data first take longer, and that work is worth doing regardless.",
      },
    ],
    relatedSlugs: ["whatsapp-ai-agent-for-business"],
    cta: {
      heading: "Find out which of your workflows wants an agent",
      text: "We audit where human hours actually go, identify the high-return automation candidates, and shadow them in read-only mode before anything runs on its own.",
    },
  },
];

export const BLOG_POSTS_BY_SLUG: Record<string, BlogPost> = Object.fromEntries(
  BLOG_POSTS.map((p) => [p.slug, p])
);

/** Newest first, for the blog index. */
export const BLOG_POSTS_SORTED: BlogPost[] = [...BLOG_POSTS].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt)
);

export function getPostHeadings(post: BlogPost): { id: string; text: string }[] {
  return post.body
    .filter((b): b is Extract<BlogBlock, { kind: "heading" }> => b.kind === "heading")
    .map(({ id, text }) => ({ id, text }));
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
