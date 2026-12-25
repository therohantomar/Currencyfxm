export interface MenuPageSection {
  title: string;
  body: string;
  items?: string[];
}

export interface MenuPage {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  sections: MenuPageSection[];
  note?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export const menuPages: MenuPage[] = [
  {
    slug: "markets/analysis",
    title: "Market analysis",
    eyebrow: "MARKET INSIGHTS",
    description:
      "A clear framework for reviewing market context, price behaviour and the risks behind a trading decision.",
    sections: [
      {
        title: "Start with context",
        body: "Market analysis combines information about price, liquidity, scheduled events and broader market conditions. No single indicator can predict what a market will do next.",
        items: [
          "Review the instrument and time period you are analysing.",
          "Check whether scheduled economic events may affect volatility.",
          "Define the conditions that would invalidate your view before acting.",
        ],
      },
      {
        title: "Use tools with care",
        body: "Charts and technical indicators can help organise observations, but they do not remove risk or guarantee an outcome. Treat all prices and examples on this site as illustrative unless explicitly connected to a verified live feed.",
      },
    ],
    note: "Market commentary and live analysis feeds are not connected on this preview site.",
    ctaLabel: "Explore markets",
    ctaHref: "/markets",
  },
  {
    slug: "accounts",
    title: "Account types",
    eyebrow: "CHOOSE YOUR ACCOUNT",
    description:
      "Compare the account details that matter to your trading approach, and confirm current terms before opening an account.",
    sections: [
      {
        title: "Compare the full cost",
        body: "Spreads, commissions, swaps, minimum deposits and leverage can vary by instrument, account and jurisdiction. Review the final product terms and fee schedule before making a decision.",
        items: [
          "Standard — account terms to be confirmed.",
          "Pro — account terms to be confirmed.",
          "Elite — account terms to be confirmed.",
        ],
      },
      {
        title: "Choose with your experience in mind",
        body: "Consider the products you intend to trade, your experience, the total costs and the level of risk you can afford. Demo trading can help you learn a platform, but it does not reproduce all conditions of live trading.",
      },
    ],
    note: "Account features and pricing shown in this preview require confirmation by LemonCapitals before publication.",
    ctaLabel: "View account comparison",
    ctaHref: "/#accounts",
  },
  {
    slug: "accounts/demo",
    title: "Free demo account",
    eyebrow: "PRACTISE FIRST",
    description:
      "Explore a practice account with virtual funds before deciding whether to trade with real money.",
    sections: [
      {
        title: "What a demo can help you practise",
        body: "A demo environment can help you become familiar with order entry, charting and the mechanics of a trading platform. It is a learning tool, not a forecast of how a live account will perform.",
        items: [
          "Get comfortable navigating the platform.",
          "Practise placing and managing example trades.",
          "Explore charting and watchlist features.",
        ],
      },
      {
        title: "Know its limits",
        body: "Simulated trading may not reflect slippage, liquidity, execution conditions or the emotions involved in risking real money. Never treat demo results as a promise of future results.",
      },
    ],
    note: "Demo account creation is not connected on this preview site. The sign-up form is for interface demonstration only.",
    ctaLabel: "Go to sign up preview",
    ctaHref: "https://client.lemoncapitals.net/signup",
  },
  {
    slug: "accounts/open-live",
    title: "Open a live account",
    eyebrow: "ACCOUNT OPENING",
    description:
      "Review the typical account-opening steps and the information you should verify before submitting an application.",
    sections: [
      {
        title: "A considered application",
        body: "Before opening a live trading account, read the applicable product disclosures, fee schedule and risk information. Eligibility requirements and account features depend on the customer’s jurisdiction.",
        items: [
          "Review the terms and instruments available in your region.",
          "Check the current fees, leverage limits and funding conditions.",
          "Complete identity checks only through an approved, secure process.",
        ],
      },
      {
        title: "Understand the risk",
        body: "Leveraged trading can result in rapid losses. Only proceed when you understand how margin works and can afford the potential loss.",
      },
    ],
    note: "Live applications and identity verification are not connected on this preview site.",
    ctaLabel: "Open sign-up preview",
    ctaHref: "https://client.lemoncapitals.net/signup",
  },
  {
    slug: "platforms",
    title: "Trading platforms",
    eyebrow: "TRADE YOUR WAY",
    description:
      "Explore the platform experiences planned for web, mobile and desktop, and choose a screen that fits your routine.",
    sections: [
      {
        title: "One account, multiple screens",
        body: "A trading platform brings together market information, charting, order controls and account tools. Review platform availability and system requirements for your region before use.",
        items: [
          "Web — access through a supported browser.",
          "Mobile — review markets while away from your desk.",
          "Desktop — use a dedicated workstation environment.",
        ],
      },
      {
        title: "Platform availability",
        body: "Platform downloads, live market data and account synchronisation are not connected in this preview. Confirm supported devices and features with LemonCapitals before launch.",
      },
    ],
    ctaLabel: "Explore markets",
    ctaHref: "/markets",
  },
  {
    slug: "platforms/web",
    title: "Web trading platform",
    eyebrow: "TRADE IN YOUR BROWSER",
    description:
      "A browser-based trading workspace can bring charts, market lists and order controls together without a desktop installation.",
    sections: [
      {
        title: "A workspace for the browser",
        body: "The final web platform, supported browsers, instruments and features should be confirmed by LemonCapitals. No live platform connection is currently available from this page.",
        items: [
          "Browser compatibility: to be confirmed.",
          "Platform access: to be confirmed.",
        ],
      },
    ],
    ctaLabel: "View all platforms",
    ctaHref: "/platforms",
  },
  {
    slug: "platforms/mobile",
    title: "Mobile trading platform",
    eyebrow: "MARKETS ON THE MOVE",
    description:
      "Learn what to check when choosing a mobile trading experience, from device support to account security.",
    sections: [
      {
        title: "Designed for smaller screens",
        body: "Mobile platform availability, app-store links and device requirements must be confirmed before launch. Keep device software current and protect account access with strong authentication where available.",
        items: [
          "iOS availability: to be confirmed.",
          "Android availability: to be confirmed.",
        ],
      },
    ],
    ctaLabel: "View all platforms",
    ctaHref: "/platforms",
  },
  {
    slug: "platforms/desktop",
    title: "Desktop trading platform",
    eyebrow: "A DEDICATED WORKSPACE",
    description:
      "A desktop workspace can support focused analysis with larger charts and configurable market views.",
    sections: [
      {
        title: "Check requirements before installing",
        body: "The desktop application, supported operating systems, system requirements and download links are not connected on this preview. Use only official installation sources provided by LemonCapitals.",
        items: [
          "Supported operating systems: to be confirmed.",
          "Application download: to be confirmed.",
        ],
      },
    ],
    ctaLabel: "View all platforms",
    ctaHref: "/platforms",
  },
  {
    slug: "tools",
    title: "Trading tools",
    eyebrow: "PLAN WITH CLARITY",
    description:
      "Use educational tools to understand calculations and market schedules before making a trading decision.",
    sections: [
      {
        title: "More tools are in progress",
        body: "The pip-value calculator above is available for an educational estimate. Margin, position-size and currency-conversion tools have not been connected yet.",
        items: [
          "Verify contract specifications with your broker.",
          "Use a current exchange rate when your account currency differs from the pair’s quote currency.",
          "Treat calculations as estimates, not trading advice.",
        ],
      },
      {
        title: "Calculations cannot predict outcomes",
        body: "A calculator can help explain trade mechanics, but it cannot predict price movement or determine whether a trade is suitable for you.",
      },
    ],
    note: "The calculator uses conventional pip sizes and a 100,000-unit standard lot assumption. No live market data or account-currency conversion is included.",
    ctaLabel: "Read market analysis",
    ctaHref: "/markets/analysis",
  },
  {
    slug: "tools/economic-calendar",
    title: "Economic calendar",
    eyebrow: "SCHEDULED MARKET EVENTS",
    description:
      "Economic releases can affect market volatility. Check event details and local times with a current, authoritative data source.",
    sections: [
      {
        title: "Prepare for scheduled releases",
        body: "A live economic calendar feed is not connected to this page. Before trading around an event, verify the release time, country, prior reading and current consensus through a trusted source.",
        items: [
          "Check the release time in your local timezone.",
          "Understand that actual results and market reactions may differ from expectations.",
          "Consider whether volatility changes your risk plan.",
        ],
      },
    ],
    note: "No live event schedule or economic data is displayed here.",
    ctaLabel: "Explore markets",
    ctaHref: "/markets",
  },
  {
    slug: "learn",
    title: "Trading academy",
    eyebrow: "LEARN THE FOUNDATIONS",
    description:
      "Build your understanding of forex concepts, platform terminology and risk management at a pace that works for you.",
    sections: [
      {
        title: "Start with the essentials",
        body: "Learning the mechanics of a market is an important first step. Take time to understand how currency pairs are quoted and how trade size, leverage and margin affect potential losses.",
        items: [
          "Currency pairs and price quotes.",
          "Pips, lots and margin.",
          "Order types and platform basics.",
          "Risk planning and the limits of leverage.",
        ],
      },
      {
        title: "Continue learning",
        body: "Lessons and video content are being prepared. In the meantime, the beginner’s guide on the homepage introduces several core concepts.",
      },
    ],
    ctaLabel: "Get the beginner’s guide",
    ctaHref: "/#guide",
  },
  {
    slug: "webinars",
    title: "Trading webinars",
    eyebrow: "LEARN TOGETHER",
    description:
      "Webinars can provide an opportunity to explore trading concepts and ask questions in a structured learning environment.",
    sections: [
      {
        title: "Upcoming sessions",
        body: "There are no confirmed webinar dates or presenters available for this preview. Session details will be published here once they are verified.",
        items: [
          "Topics and dates: to be announced.",
          "Presenter details: to be confirmed.",
        ],
      },
      {
        title: "Educational content, not personal advice",
        body: "Any future webinar content should be treated as general education. It will not take account of your personal financial circumstances or guarantee a trading outcome.",
      },
    ],
    note: "No webinar registration is currently available.",
    ctaLabel: "Visit the trading academy",
    ctaHref: "/learn",
  },
  {
    slug: "faq",
    title: "Frequently asked questions",
    eyebrow: "QUICK ANSWERS",
    description:
      "Find general guidance about accounts, platforms, market access and trading risk. Confirm account-specific information in the applicable terms.",
    sections: [
      {
        title: "What is forex trading?",
        body: "Forex trading involves exchanging one currency for another. Prices can move against a position, and leveraged trading can increase both gains and losses.",
      },
      {
        title: "Can I practise before using a live account?",
        body: "A demo environment can help you learn platform features with simulated funds. Demo results do not reliably represent live trading conditions.",
      },
      {
        title: "What fees apply to an account?",
        body: "Fees depend on the account, instrument and applicable terms. Review the current fee schedule before opening or funding an account.",
      },
      {
        title: "Is there a live market calendar on this site?",
        body: "No. A live economic calendar feed is not connected to this preview site.",
      },
      {
        title: "How can I contact support?",
        body: "Use the contact page to find the currently listed support channel. Business contact details should be verified by LemonCapitals before launch.",
      },
    ],
    ctaLabel: "Contact LemonCapitals",
    ctaHref: "/contact",
  },
  {
    slug: "about",
    title: "About LemonCapitals",
    eyebrow: "ABOUT US",
    description:
      "LemonCapitals provides access to information about forex, metals and indices, with educational resources to help visitors understand the markets.",
    sections: [
      {
        title: "Our approach",
        body: "We aim to present market and account information clearly, explain risk alongside product features, and help visitors make informed decisions about whether trading is right for them.",
        items: [
          "Clear product information.",
          "Education about market mechanics and risk.",
          "Transparent disclosure of details that still need confirmation.",
        ],
      },
      {
        title: "Company details",
        body: "Company history, legal entity, regulatory status, office information and service jurisdictions must be supplied and verified by LemonCapitals before publication.",
      },
    ],
    note: "Company and regulatory details are placeholders pending verification.",
    ctaLabel: "Get in touch",
    ctaHref: "/contact",
  },
  {
    slug: "contact",
    title: "Contact LemonCapitals",
    eyebrow: "HOW CAN WE HELP?",
    description:
      "For account or platform questions, use the support contact details confirmed by LemonCapitals for your region.",
    sections: [
      {
        title: "Customer support",
        body: "Email: support@lemoncapitals.com. Please verify this address and the applicable support hours before launch. Do not send passwords, card details or other sensitive information by email.",
        items: [
          "Phone: [Phone number to be supplied].",
          "Office: [Registered office address to be supplied].",
          "Support hours: [To be confirmed].",
        ],
      },
      {
        title: "Contact form",
        body: "A message-submission service is not connected to this preview site. Contact details are displayed for layout review and must be confirmed before they are used operationally.",
      },
    ],
    note: "This site preview does not submit contact messages.",
  },
  {
    slug: "legal/risk-disclosure",
    title: "Risk disclosure",
    eyebrow: "IMPORTANT INFORMATION",
    description:
      "Trading forex and contracts for difference (CFDs) on margin carries a high level of risk and may not be suitable for all investors.",
    sections: [
      {
        title: "Understand the possibility of loss",
        body: "Leverage magnifies market exposure. Prices may move rapidly, and you could lose some or all of your investment. You may also be required to provide additional funds, depending on the applicable product terms and protections.",
        items: [
          "Do not trade with money you cannot afford to lose.",
          "Understand the product, margin requirements and all associated costs.",
          "Consider seeking independent financial advice if you are unsure.",
        ],
      },
      {
        title: "Jurisdiction and product terms",
        body: "Product availability, leverage limits and protections vary by jurisdiction. Review the final disclosure and account terms applicable to you before trading.",
      },
    ],
    note: "This page is an informational draft and must be reviewed by qualified legal and compliance professionals before publication.",
  },
  {
    slug: "legal/privacy",
    title: "Privacy policy",
    eyebrow: "YOUR PRIVACY",
    description:
      "This draft explains the information a privacy notice should cover. It is not a final statement of LemonCapitals’ data practices.",
    sections: [
      {
        title: "Information and purposes",
        body: "The final notice must identify the legal entity responsible for personal information, the categories of data collected, the purposes and legal bases for processing, and any recipients or service providers.",
      },
      {
        title: "Your rights and contact details",
        body: "The final notice should explain applicable privacy rights, retention periods, international transfers, complaint channels and how to contact the responsible privacy team.",
      },
    ],
    note: "Draft template only. LemonCapitals must provide its actual data practices and obtain legal review before publication.",
  },
  {
    slug: "legal/terms",
    title: "Terms and conditions",
    eyebrow: "SITE TERMS",
    description:
      "These terms are a draft outline and do not create a customer agreement or replace the final trading terms.",
    sections: [
      {
        title: "Terms to be supplied",
        body: "The final agreement should state the contracting entity, eligible jurisdictions, services provided, customer obligations, fees, intellectual property rights, limitation of liability and dispute process.",
      },
      {
        title: "Trading account agreements",
        body: "Account opening and trading are subject to separate product and customer agreements. Review those documents carefully before using any live service.",
      },
    ],
    note: "Draft template only. Must be completed and reviewed by qualified legal counsel before publication.",
  },
  {
    slug: "legal/cookies",
    title: "Cookie policy",
    eyebrow: "COOKIE INFORMATION",
    description:
      "Learn what a complete cookie notice should explain about cookies and similar technologies used on a website.",
    sections: [
      {
        title: "Cookie categories and purposes",
        body: "The final policy should list each technology used, its purpose, provider, duration and whether it is essential or requires consent. It should explain how visitors can manage or withdraw their choices.",
      },
      {
        title: "Current preview behaviour",
        body: "This preview displays a consent notice but does not load analytics or marketing tags. The final cookie inventory and consent implementation must be confirmed before launch.",
      },
    ],
    note: "Draft template only. Confirm actual cookies and obtain legal review before publication.",
  },
];
