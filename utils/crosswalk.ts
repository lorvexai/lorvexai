// Crosswalk data. Each cell is a short paraphrase of what a framework says on a theme, based on the primary
// sources linked in FRAMEWORKS. Where a cell has not been checked against the primary text it says so, rather
// than guessing. The mapping is the author's indicative reading, not an official mapping by any regulator.

export const CROSSWALK_CHECKED = "1 December 2026";

export type FrameworkId = "pra" | "us" | "eu" | "nist" | "iso";

export type Framework = {
  id: FrameworkId;
  name: string;
  region: string;
  status: string;
  sources: { label: string; url: string }[];
};

export const FRAMEWORKS: Framework[] = [
  {
    id: "pra",
    name: "PRA SS1/23",
    region: "UK",
    status:
      "Published 17 May 2023 and effective from 17 May 2024. It applies to UK banks, building societies and PRA-designated investment firms with internal model approval for regulatory capital. Other firms may find it useful.",
    sources: [
      {
        label: "Bank of England: SS1/23",
        url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss"
      },
      {
        label: "PRA Rulebook: SS1/23",
        url: "https://prarulebook.co.uk/guidance/supervisory-statements/ss01-23--model-risk-management-principles-for-banks/1--introduction/17-05-2024?p=1"
      }
    ]
  },
  {
    id: "us",
    name: "US SR 26-2 (OCC Bulletin 2026-13)",
    region: "US",
    status:
      "Issued on 17 April 2026 by the Federal Reserve, the OCC and the FDIC. It supersedes SR 11-7 and SR 21-8. It is principles-based and is expected to be most relevant to organisations with over $30 billion in total assets.",
    sources: [
      { label: "Federal Reserve: SR 26-2", url: "https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm" },
      { label: "OCC: Bulletin 2026-13", url: "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html" }
    ]
  },
  {
    id: "eu",
    name: "EU AI Act",
    region: "EU",
    status:
      "Regulation (EU) 2024/1689, as amended by the Digital Omnibus on AI. Obligations for Annex III high-risk systems now apply from 2 December 2027, and for Annex I systems from 2 August 2028.",
    sources: [{ label: "Regulation (EU) 2026/1744, EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng" }]
  },
  {
    id: "nist",
    name: "NIST AI RMF 1.0",
    region: "US",
    status:
      "Published on 26 January 2023 as NIST AI 100-1. It is voluntary. NIST says a revised version is in progress, so check for updates.",
    sources: [
      { label: "NIST AI RMF resources", url: "https://airc.nist.gov/airmf-resources/" },
      { label: "NIST AI 100-1 (PDF)", url: "https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf" }
    ]
  },
  {
    id: "iso",
    name: "ISO/IEC 42001:2023",
    region: "International",
    status:
      "Published in December 2023 as an AI management system standard that organisations can be certified against. BSI reports a European adoption, EN ISO/IEC 42001:2026, with no technical differences from the 2023 text.",
    sources: [{ label: "ISO: ISO/IEC 42001:2023", url: "https://www.iso.org/standard/42001" }]
  }
];

export type Theme = {
  id: string;
  title: string;
  question: string;
  cells: Record<FrameworkId, string>;
};

export const THEMES: Theme[] = [
  {
    id: "inventory",
    title: "Model and AI inventory",
    question: "Do you know what you have?",
    cells: {
      pra: "Principle 1 expects a complete and accurate inventory of models in use, under development and decommissioned, held firm-wide. It should capture purpose and use, limitations, validation findings and governance details.",
      us: "Organisations commonly keep comprehensive information on their models. The level of detail can vary, but the inventory should be enough to understand model risk individually and in aggregate.",
      eu: "Obligations attach to systems that fall into a high-risk category, so you first need to know which AI systems you have and what they are used for. Check the Act's text for the specific records it requires.",
      nist: "The Map function is about the context and impacts of each AI system. An inventory supports it. The framework is voluntary and does not set a template.",
      iso: "A management system standard: it asks the organisation to establish, implement, maintain and improve a system for governing AI. Check the standard for what it requires in records."
    }
  },
  {
    id: "tiering",
    title: "Risk tiering and materiality",
    question: "How much governance does each system need?",
    cells: {
      pra: "Principle 1 calls for one consistent firm-wide approach that gives each model a materiality rating and a complexity rating. The tiering approach itself should be reviewed periodically.",
      us: "Model risk depends on inherent risk, exposure, purpose and use. Materiality combines exposure and purpose. Some models can be treated as immaterial, but they should be identified and watched for when they become material.",
      eu: "The Act is risk-based. Credit scoring is among the high-risk use cases, and Annex III high-risk obligations now apply from 2 December 2027.",
      nist: "Map covers impacts and Govern covers accountability. The framework is non-prescriptive and does not define tiers.",
      iso: "It works through a management system, so how you define tiers is for you to set. Check the standard for its risk assessment requirements."
    }
  },
  {
    id: "governance",
    title: "Governance and accountability",
    question: "Who is answerable?",
    cells: {
      pra: "Principle 2 covers governance. Boards and senior management remain responsible for model risk, including when models are developed externally.",
      us: "The guidance covers governance, policies and controls. It does not set enforceable standards, and practice should match the organisation's size, complexity and risk profile.",
      eu: "Duties for high-risk systems include risk management and human oversight, and they differ for providers and deployers. Check which role applies to each system.",
      nist: "Govern is the cross-cutting function. Its policies, accountability and oversight apply across Map, Measure and Manage.",
      iso: "It uses the Annex SL structure common to ISO management system standards, so it will look familiar if you already work with ISO 27001."
    }
  },
  {
    id: "validation",
    title: "Validation and testing",
    question: "How do you know it works?",
    cells: {
      pra: "Principle 4 is independent model validation. Validation rigour and monitoring frequency should match the model's tier.",
      us: "Sound development, documentation and effective validation remain core. Effective challenge is expected to be applied where it matters most.",
      eu: "High-risk systems carry requirements on data quality, accuracy and risk management. The delay to 2027 was meant to give time for standards and guidance, so check what has been published.",
      nist: "Measure covers assessing and tracking AI risks, both quantitatively and qualitatively.",
      iso: "The management system is to be maintained and continually improved. Check the clause-level requirements for how performance is evaluated."
    }
  },
  {
    id: "vendors",
    title: "Third-party and vendor models",
    question: "What if someone else built it?",
    cells: {
      pra: "Vendor models are in scope. Principle 2.6 expects firms to confirm vendor validation meets their own standards, check the relevance of vendor data and assumptions, and validate their own use and monitor outcomes.",
      us: "Proprietary components can limit access, but the same principles apply. Sound practice includes validating vendor products, ongoing monitoring and outcomes analysis, and justifying any customisation.",
      eu: "The Act places duties on providers, deployers, importers and distributors. A bank using a vendor model is often a deployer, but check the role for each system, especially where a model is modified.",
      nist: "Not mapped in detail here. See NIST's own Playbook and crosswalks.",
      iso: "The standard applies to organisations that manage AI systems provided by third parties, as well as those that develop them."
    }
  },
  {
    id: "monitoring",
    title: "Monitoring and change",
    question: "What happens after go-live?",
    cells: {
      pra: "Principle 3 covers development, implementation and use, including dynamic models that adapt or recalibrate on their own. Principle 5 covers model risk mitigants.",
      us: "Ongoing monitoring is retained as a core principle, including for vendor models.",
      eu: "Not mapped yet. Check the Act's provisions on monitoring and incident reporting for high-risk systems.",
      nist: "Manage covers treating risks and responding to incidents. NIST describes AI risk management as continuous across the lifecycle.",
      iso: "The standard covers monitoring AI systems throughout their lifecycle."
    }
  },
  {
    id: "genai",
    title: "Generative and agentic AI",
    question: "Does it reach LLM workflows and agents?",
    cells: {
      pra: "SS1/23 does not mention AI by name. Its broad definition of a model, and its references to dynamic models, interpretability and bias, point towards AI and ML models being in scope. Whether a given LLM workflow is a model is a judgement for the firm.",
      us: "Generative and agentic AI are out of scope. The guidance calls them novel and rapidly evolving, but still expects a firm's risk management and governance to decide the controls. The agencies have said they plan further work on banks' use of AI.",
      eu: "Article 50 transparency obligations largely kept their original schedule. Check the current text for dates.",
      nist: "NIST AI 600-1 is a Generative AI Profile, published in July 2024, that adds suggested actions where generative AI applies.",
      iso: "It is not specific to one technology. It applies to organisations that develop or use AI."
    }
  }
];

export type OtherSource = { title: string; date: string; text: string; source: { label: string; url: string } };

export const OTHER_US: OtherSource[] = [
  {
    title: "NYDFS industry letter on AI and cybersecurity",
    date: "16 October 2024",
    text: "Guidance on assessing and mitigating cybersecurity risks from AI under the existing Part 500 Cybersecurity Regulation. The Department says it adds no new requirements. It applies to NYDFS covered entities.",
    source: {
      label: "NYDFS: industry letter",
      url: "https://www.dfs.ny.gov/industry-guidance/industry-letters/il20241016-cyber-risks-ai-and-strategies-combat-related-risks"
    }
  },
  {
    title: "SEC predictive data analytics proposal",
    date: "Withdrawn 12 June 2025",
    text: "The 2023 proposal would have required broker-dealers and investment advisers to deal with conflicts of interest arising from AI and similar tools. The SEC withdrew it and said any future action would need a new proposal.",
    source: { label: "SEC: file S7-12-23", url: "https://www.sec.gov/rules/2023/07/s7-12-23" }
  }
];
