export interface Question {
  id: number;
  category: string;
  question: string;
  answer: string;
  choices: string[];
  correctIndex: number;
}

export const questions: Question[] = [
  // ========================================
  // PRACTICE OF REAL ESTATE & DISCLOSURES (25%)
  // ========================================
  {
    id: 1,
    category: "Practice of Real Estate and Disclosures",
    question: "What is the Transfer Disclosure Statement (TDS)?",
    answer: "A California-required form where sellers disclose known material facts about the property's condition.",
    choices: [
      "A tax document for property transfers",
      "A form disclosing known material facts about the property",
      "A loan application document",
      "A title insurance requirement"
    ],
    correctIndex: 1
  },
  {
    id: 2,
    category: "Practice of Real Estate and Disclosures",
    question: "What does the Fair Housing Act prohibit?",
    answer: "Discrimination in housing based on race, color, religion, national origin, sex, familial status, or disability.",
    choices: [
      "High interest rates on mortgages",
      "Discrimination based on protected classes",
      "Foreign ownership of property",
      "Commercial use of residential property"
    ],
    correctIndex: 1
  },
  {
    id: 3,
    category: "Practice of Real Estate and Disclosures",
    question: "How long must a broker retain transaction records in California?",
    answer: "Three years from the date of closing or from the date of listing if the transaction doesn't close.",
    choices: [
      "One year",
      "Three years",
      "Five years",
      "Seven years"
    ],
    correctIndex: 1
  },
  {
    id: 4,
    category: "Practice of Real Estate and Disclosures",
    question: "What is required for a valid California real estate license?",
    answer: "Be at least 18 years old, complete required courses, pass the state exam, and pass a background check.",
    choices: [
      "Be at least 21 and have a college degree",
      "Be at least 18, complete courses, pass exam, and background check",
      "Be at least 25 with 5 years experience",
      "Only pass the state exam"
    ],
    correctIndex: 1
  },
  {
    id: 5,
    category: "Practice of Real Estate and Disclosures",
    question: "What must be disclosed about natural hazards in California?",
    answer: "Whether the property is in a flood zone, fire hazard zone, earthquake fault zone, or other natural hazard areas.",
    choices: [
      "Only earthquake risks",
      "Flood, fire, earthquake, and other natural hazard zones",
      "Only if the buyer asks",
      "Natural hazards don't require disclosure"
    ],
    correctIndex: 1
  },
  {
    id: 6,
    category: "Practice of Real Estate and Disclosures",
    question: "What is a trust fund account?",
    answer: "A separate account where brokers must deposit client funds (earnest money, security deposits, etc.).",
    choices: [
      "The broker's personal savings account",
      "A separate account for client funds",
      "A retirement account for agents",
      "A government-held escrow account"
    ],
    correctIndex: 1
  },
  {
    id: 7,
    category: "Practice of Real Estate and Disclosures",
    question: "Within how many business days must a broker deposit trust funds into a trust account?",
    answer: "Three business days, or the next business day if the funds exceed $10,000.",
    choices: [
      "One business day always",
      "Three business days, or next day if over $10,000",
      "Five business days",
      "Seven business days"
    ],
    correctIndex: 1
  },
  {
    id: 8,
    category: "Practice of Real Estate and Disclosures",
    question: "What is the California Residential Purchase Agreement?",
    answer: "The standard contract used for residential real estate transactions in California.",
    choices: [
      "A lease agreement",
      "The standard contract for residential sales",
      "A disclosure form",
      "A loan application"
    ],
    correctIndex: 1
  },
  {
    id: 9,
    category: "Practice of Real Estate and Disclosures",
    question: "What is steering in real estate?",
    answer: "The illegal practice of directing buyers to or away from certain neighborhoods based on protected characteristics.",
    choices: [
      "Helping buyers find homes",
      "Directing buyers based on protected characteristics",
      "Negotiating on behalf of clients",
      "Showing multiple properties"
    ],
    correctIndex: 1
  },
  {
    id: 10,
    category: "Practice of Real Estate and Disclosures",
    question: "What is blockbusting?",
    answer: "The illegal practice of inducing owners to sell by suggesting that people of a protected class are moving into the neighborhood.",
    choices: [
      "Blocking a sale from completing",
      "Inducing sales by suggesting protected classes are moving in",
      "Refusing to show properties",
      "Charging excessive fees"
    ],
    correctIndex: 1
  },
  {
    id: 11,
    category: "Practice of Real Estate and Disclosures",
    question: "What is redlining?",
    answer: "The illegal practice of refusing to provide services or charging more in certain neighborhoods based on racial composition.",
    choices: [
      "Drawing property boundaries",
      "Refusing services based on neighborhood racial composition",
      "Marking up property prices",
      "Setting commission rates"
    ],
    correctIndex: 1
  },
  {
    id: 12,
    category: "Practice of Real Estate and Disclosures",
    question: "When must the Real Estate Transfer Disclosure Statement be provided?",
    answer: "As soon as practicable before transfer of title.",
    choices: [
      "At closing only",
      "As soon as practicable before transfer of title",
      "Within 30 days after closing",
      "Only if requested by buyer"
    ],
    correctIndex: 1
  },
  {
    id: 13,
    category: "Practice of Real Estate and Disclosures",
    question: "What is the Megan's Law disclosure requirement?",
    answer: "Sellers must inform buyers that a database of registered sex offenders is available from law enforcement.",
    choices: [
      "Disclosure of all crimes in the neighborhood",
      "Notice that a sex offender database is available",
      "List of all sex offenders nearby",
      "Police background check requirement"
    ],
    correctIndex: 1
  },
  {
    id: 14,
    category: "Practice of Real Estate and Disclosures",
    question: "What must be disclosed about deaths on a property in California?",
    answer: "Deaths occurring within the past 3 years must be disclosed if asked, except deaths from AIDS.",
    choices: [
      "All deaths ever",
      "Deaths within past 3 years if asked, except AIDS-related",
      "Only murders",
      "No deaths need to be disclosed"
    ],
    correctIndex: 1
  },
  {
    id: 15,
    category: "Practice of Real Estate and Disclosures",
    question: "What is the penalty for unlicensed real estate activity in California?",
    answer: "A misdemeanor punishable by up to 6 months in jail and/or a fine up to $20,000.",
    choices: [
      "A warning letter",
      "Up to 6 months jail and/or $20,000 fine",
      "Only a small fine",
      "Loss of future licensing eligibility"
    ],
    correctIndex: 1
  },
  {
    id: 16,
    category: "Practice of Real Estate and Disclosures",
    question: "What is the purpose of the Natural Hazard Disclosure Statement?",
    answer: "To inform buyers if the property is in a special flood hazard area, fire hazard zone, earthquake fault zone, seismic hazard zone, or wildland fire area.",
    choices: [
      "To disclose property condition",
      "To inform about natural hazard zones",
      "To list required repairs",
      "To estimate insurance costs"
    ],
    correctIndex: 1
  },
  {
    id: 17,
    category: "Practice of Real Estate and Disclosures",
    question: "How many hours of continuing education are required for California license renewal?",
    answer: "45 hours of approved continuing education every 4-year renewal period.",
    choices: [
      "20 hours every 2 years",
      "45 hours every 4 years",
      "30 hours every 3 years",
      "60 hours every 5 years"
    ],
    correctIndex: 1
  },
  {
    id: 18,
    category: "Practice of Real Estate and Disclosures",
    question: "What is a material fact that must be disclosed?",
    answer: "Any fact that would affect the value or desirability of the property or influence the buyer's decision.",
    choices: [
      "Only structural defects",
      "Facts affecting value, desirability, or buyer's decision",
      "Only items over $1,000 in value",
      "Only visible defects"
    ],
    correctIndex: 1
  },
  {
    id: 19,
    category: "Practice of Real Estate and Disclosures",
    question: "What is the California Home Inspection Certification requirement?",
    answer: "Home inspectors must be certified by a recognized association or complete specific education and testing requirements.",
    choices: [
      "No certification is required",
      "Must be certified or meet education/testing requirements",
      "Only licensed contractors can inspect",
      "State licensing is required"
    ],
    correctIndex: 1
  },
  {
    id: 20,
    category: "Practice of Real Estate and Disclosures",
    question: "When advertising property, what must be included?",
    answer: "The broker's name as licensed with the DRE, and cannot include false or misleading information.",
    choices: [
      "Only the property address",
      "Broker's licensed name, no false information",
      "Agent's phone number only",
      "MLS number only"
    ],
    correctIndex: 1
  },
  {
    id: 21,
    category: "Practice of Real Estate and Disclosures",
    question: "What is the California Energy Commission's disclosure requirement for new homes?",
    answer: "Builders must provide buyers with information about the home's energy features and estimated energy costs.",
    choices: [
      "Solar panel installation",
      "Energy features and estimated costs disclosure",
      "Minimum insulation requirements",
      "HVAC certification"
    ],
    correctIndex: 1
  },
  {
    id: 22,
    category: "Practice of Real Estate and Disclosures",
    question: "What agency enforces fair housing laws in California?",
    answer: "The Department of Fair Employment and Housing (DFEH) enforces state fair housing laws.",
    choices: [
      "DRE only",
      "Department of Fair Employment and Housing",
      "Local police",
      "County assessor"
    ],
    correctIndex: 1
  },
  {
    id: 23,
    category: "Practice of Real Estate and Disclosures",
    question: "What is required when a salesperson changes brokers?",
    answer: "The salesperson must notify the DRE and the new broker must submit a change application.",
    choices: [
      "Nothing, automatic transfer",
      "Notify DRE and new broker submits change application",
      "Retake the license exam",
      "Wait 90 days"
    ],
    correctIndex: 1
  },

  // ========================================
  // LAWS OF AGENCY AND FIDUCIARY DUTIES (17%)
  // ========================================
  {
    id: 24,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What fiduciary duty requires an agent to act in the best interest of the principal?",
    answer: "Loyalty - the agent must put the principal's interests above their own.",
    choices: [
      "Obedience",
      "Disclosure",
      "Loyalty",
      "Accounting"
    ],
    correctIndex: 2
  },
  {
    id: 25,
    category: "Laws of Agency and Fiduciary Duties",
    question: "When must a real estate agent disclose their agency relationship?",
    answer: "As soon as practicable, before the party reveals confidential information.",
    choices: [
      "At closing only",
      "Only when asked",
      "As soon as practicable, before confidential information is revealed",
      "Never, it's confidential"
    ],
    correctIndex: 2
  },
  {
    id: 26,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What is dual agency?",
    answer: "When an agent represents both the buyer and seller in the same transaction.",
    choices: [
      "Two agents working together",
      "An agent representing both buyer and seller in the same transaction",
      "An agent with two licenses",
      "A partnership between brokers"
    ],
    correctIndex: 1
  },
  {
    id: 27,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What creates an agency relationship in California?",
    answer: "Agreement between parties (expressed or implied), ratification, or estoppel.",
    choices: [
      "Only written contracts",
      "Agreement, ratification, or estoppel",
      "Payment of commission only",
      "Verbal agreement only"
    ],
    correctIndex: 1
  },
  {
    id: 28,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What are the fiduciary duties owed to a principal? (Remember: OLDCAR)",
    answer: "Obedience, Loyalty, Disclosure, Confidentiality, Accounting, and Reasonable care.",
    choices: [
      "Only honesty and loyalty",
      "Obedience, Loyalty, Disclosure, Confidentiality, Accounting, Reasonable care",
      "Just following instructions",
      "Marketing and advertising"
    ],
    correctIndex: 1
  },
  {
    id: 29,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What is a listing agent's primary duty?",
    answer: "To represent the seller's interests and help them get the best possible terms.",
    choices: [
      "To sell the property quickly at any price",
      "To represent the seller and get best terms",
      "To help the buyer get a good deal",
      "To earn the highest commission"
    ],
    correctIndex: 1
  },
  {
    id: 30,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What is the Agency Confirmation Statement?",
    answer: "A form that confirms the agency relationships in a transaction, required in California.",
    choices: [
      "A listing agreement",
      "A form confirming agency relationships",
      "A commission agreement",
      "A buyer's offer"
    ],
    correctIndex: 1
  },
  {
    id: 31,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What is a subagent?",
    answer: "An agent of an agent, who works for a broker other than the listing broker but still represents the seller.",
    choices: [
      "An assistant to an agent",
      "An agent who works for another broker but represents the seller",
      "A buyer's agent",
      "An unlicensed helper"
    ],
    correctIndex: 1
  },
  {
    id: 32,
    category: "Laws of Agency and Fiduciary Duties",
    question: "When does an agency relationship terminate?",
    answer: "By completion of purpose, expiration, mutual agreement, death/incapacity, or revocation.",
    choices: [
      "Only when the sale closes",
      "By completion, expiration, agreement, death, or revocation",
      "Only by written notice",
      "After one year automatically"
    ],
    correctIndex: 1
  },
  {
    id: 33,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What is agency by ratification?",
    answer: "When a principal approves the actions of someone who acted as their agent without prior authorization.",
    choices: [
      "A written agency agreement",
      "Approval of unauthorized agent actions after the fact",
      "A court-ordered agency",
      "An implied agreement"
    ],
    correctIndex: 1
  },
  {
    id: 34,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What must be disclosed in a dual agency situation?",
    answer: "Written consent must be obtained from both parties before acting as a dual agent.",
    choices: [
      "Nothing special",
      "Written consent from both parties",
      "Only verbal disclosure",
      "Just to the seller"
    ],
    correctIndex: 1
  },
  {
    id: 35,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What is the duty of disclosure in agency?",
    answer: "The agent must inform the principal of all material facts that could affect the transaction.",
    choices: [
      "Only disclose when asked",
      "Inform principal of all material facts",
      "Only disclose defects",
      "Disclose the agent's commission only"
    ],
    correctIndex: 1
  },
  {
    id: 36,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What is vicarious liability in real estate?",
    answer: "The broker can be held liable for the wrongful acts of their agents performed within the scope of employment.",
    choices: [
      "Agents are always personally liable",
      "Broker liability for agent's wrongful acts within scope of employment",
      "No one is liable for agent mistakes",
      "Only the client is liable"
    ],
    correctIndex: 1
  },
  {
    id: 37,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What is the difference between a client and a customer?",
    answer: "A client is owed fiduciary duties through an agency relationship; a customer is only owed honesty and fair dealing.",
    choices: [
      "They are the same",
      "Client gets fiduciary duties; customer gets honesty and fair dealing",
      "Customer gets more services",
      "Only price difference"
    ],
    correctIndex: 1
  },
  {
    id: 38,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What is express agency?",
    answer: "An agency relationship created through a direct agreement, either written or oral.",
    choices: [
      "Agency without an agreement",
      "Agency through direct written or oral agreement",
      "Court-ordered agency",
      "Assumed agency"
    ],
    correctIndex: 1
  },
  {
    id: 39,
    category: "Laws of Agency and Fiduciary Duties",
    question: "What is the duty of confidentiality in agency?",
    answer: "The agent must not disclose the principal's confidential information without permission, even after the agency ends.",
    choices: [
      "Keep secrets only during the transaction",
      "Never disclose confidential info, even after agency ends",
      "Only keep financial information secret",
      "Confidentiality ends at closing"
    ],
    correctIndex: 1
  },
  {
    id: 40,
    category: "Laws of Agency and Fiduciary Duties",
    question: "Who can a salesperson legally work for?",
    answer: "Only the broker under whom they are licensed; they cannot work independently.",
    choices: [
      "Any broker they choose",
      "Only the broker they're licensed under",
      "They can work independently",
      "Multiple brokers at once"
    ],
    correctIndex: 1
  },

  // ========================================
  // PROPERTY OWNERSHIP AND LAND USE CONTROLS (15%)
  // ========================================
  {
    id: 41,
    category: "Property Ownership and Land Use Controls",
    question: "What type of estate provides the greatest degree of ownership?",
    answer: "Fee simple absolute - it is the highest form of ownership with unlimited duration and can be passed to heirs.",
    choices: [
      "Life estate",
      "Fee simple absolute",
      "Leasehold estate",
      "Fee simple defeasible"
    ],
    correctIndex: 1
  },
  {
    id: 42,
    category: "Property Ownership and Land Use Controls",
    question: "What is an easement?",
    answer: "A right to use another person's land for a specific purpose, such as a right of way.",
    choices: [
      "A loan secured by real property",
      "A right to use another person's land for a specific purpose",
      "A type of property ownership",
      "A government restriction on land use"
    ],
    correctIndex: 1
  },
  {
    id: 43,
    category: "Property Ownership and Land Use Controls",
    question: "Which type of ownership allows two or more people to own property with the right of survivorship?",
    answer: "Joint tenancy - when one owner dies, their interest automatically passes to the surviving joint tenant(s).",
    choices: [
      "Tenancy in common",
      "Community property",
      "Joint tenancy",
      "Tenancy by the entirety"
    ],
    correctIndex: 2
  },
  {
    id: 44,
    category: "Property Ownership and Land Use Controls",
    question: "What is eminent domain?",
    answer: "The government's right to take private property for public use with just compensation.",
    choices: [
      "The right to sell property without restrictions",
      "The government's right to take private property for public use",
      "A type of property tax assessment",
      "The right to build on any land"
    ],
    correctIndex: 1
  },
  {
    id: 45,
    category: "Property Ownership and Land Use Controls",
    question: "What is a life estate?",
    answer: "An ownership interest that lasts only for the lifetime of a specified person.",
    choices: [
      "Ownership forever",
      "Ownership for the lifetime of a specified person",
      "A lease for life",
      "An estate for 99 years"
    ],
    correctIndex: 1
  },
  {
    id: 46,
    category: "Property Ownership and Land Use Controls",
    question: "What are the four unities required for joint tenancy?",
    answer: "Time, Title, Interest, and Possession (TTIP) - all must be equal and acquired simultaneously.",
    choices: [
      "Money, deed, ownership, rights",
      "Time, Title, Interest, and Possession",
      "Buyer, seller, agent, broker",
      "Land, building, fixtures, rights"
    ],
    correctIndex: 1
  },
  {
    id: 47,
    category: "Property Ownership and Land Use Controls",
    question: "What is a variance?",
    answer: "Permission to deviate from zoning requirements due to unique property circumstances.",
    choices: [
      "A change in property ownership",
      "Permission to deviate from zoning requirements",
      "A type of easement",
      "An increase in property taxes"
    ],
    correctIndex: 1
  },
  {
    id: 48,
    category: "Property Ownership and Land Use Controls",
    question: "What is the difference between a general lien and a specific lien?",
    answer: "A general lien affects all property of the debtor; a specific lien affects only one particular property.",
    choices: [
      "General liens are larger amounts",
      "General affects all property; specific affects one property",
      "There is no difference",
      "Specific liens are voluntary only"
    ],
    correctIndex: 1
  },
  {
    id: 49,
    category: "Property Ownership and Land Use Controls",
    question: "What is an encroachment?",
    answer: "When a building or improvement illegally extends onto another person's property.",
    choices: [
      "A legal easement",
      "Illegal extension onto another's property",
      "A boundary line agreement",
      "A type of zoning"
    ],
    correctIndex: 1
  },
  {
    id: 50,
    category: "Property Ownership and Land Use Controls",
    question: "What is community property in California?",
    answer: "Property acquired during marriage that is owned equally by both spouses, regardless of who earned the money.",
    choices: [
      "Property owned by the community",
      "Property acquired during marriage owned equally by spouses",
      "Public parks and land",
      "Commercial property"
    ],
    correctIndex: 1
  },
  {
    id: 51,
    category: "Property Ownership and Land Use Controls",
    question: "What is a non-conforming use?",
    answer: "A land use that was legal when established but no longer complies with current zoning laws.",
    choices: [
      "Illegal construction",
      "A use legal when established but not under current zoning",
      "A variance",
      "A conditional use permit"
    ],
    correctIndex: 1
  },
  {
    id: 52,
    category: "Property Ownership and Land Use Controls",
    question: "What is riparian rights?",
    answer: "The rights of a landowner whose property borders a river or stream to use the water.",
    choices: [
      "Rights to underground water",
      "Rights of property bordering a river to use water",
      "Ocean fishing rights",
      "Rainwater collection rights"
    ],
    correctIndex: 1
  },
  {
    id: 53,
    category: "Property Ownership and Land Use Controls",
    question: "What is prior appropriation?",
    answer: "A water rights doctrine where the first to use water for beneficial purposes has priority (first in time, first in right).",
    choices: [
      "Government ownership of all water",
      "First to use water has priority rights",
      "Equal sharing of water",
      "Selling water rights"
    ],
    correctIndex: 1
  },
  {
    id: 54,
    category: "Property Ownership and Land Use Controls",
    question: "What is a CC&R?",
    answer: "Covenants, Conditions, and Restrictions - private rules that govern the use of property in a development.",
    choices: [
      "County Construction Rules",
      "Covenants, Conditions, and Restrictions",
      "California Commercial Regulations",
      "Contractor Certification Requirements"
    ],
    correctIndex: 1
  },
  {
    id: 55,
    category: "Property Ownership and Land Use Controls",
    question: "What is police power as it relates to real estate?",
    answer: "The government's authority to regulate property for public health, safety, welfare, and morals through zoning, building codes, etc.",
    choices: [
      "Law enforcement property seizure",
      "Government authority to regulate property for public welfare",
      "Police station locations",
      "Security requirements"
    ],
    correctIndex: 1
  },
  {
    id: 56,
    category: "Property Ownership and Land Use Controls",
    question: "What is escheat?",
    answer: "The reversion of property to the state when a person dies without heirs or a will.",
    choices: [
      "Property tax collection",
      "Property reverting to state when owner dies without heirs",
      "Fraudulent property transfer",
      "Forced sale of property"
    ],
    correctIndex: 1
  },

  // ========================================
  // PROPERTY VALUATION AND FINANCIAL ANALYSIS (14%)
  // ========================================
  {
    id: 57,
    category: "Property Valuation and Financial Analysis",
    question: "Which appraisal method is most commonly used for single-family homes?",
    answer: "Sales comparison approach (market data approach) - compares the subject property to similar recently sold properties.",
    choices: [
      "Income approach",
      "Cost approach",
      "Sales comparison approach",
      "Gross rent multiplier"
    ],
    correctIndex: 2
  },
  {
    id: 58,
    category: "Property Valuation and Financial Analysis",
    question: "What is the principle of substitution in appraisal?",
    answer: "A buyer will not pay more for a property than the cost of acquiring an equally desirable substitute.",
    choices: [
      "Properties can be exchanged without tax consequences",
      "A buyer will not pay more than the cost of an equally desirable substitute",
      "All properties in an area have equal value",
      "Older properties are worth less than newer ones"
    ],
    correctIndex: 1
  },
  {
    id: 59,
    category: "Property Valuation and Financial Analysis",
    question: "What is depreciation in real estate?",
    answer: "A loss in value from any cause, including physical deterioration, functional obsolescence, or external obsolescence.",
    choices: [
      "An increase in property taxes",
      "A loss in value from any cause",
      "The annual cost of maintenance",
      "The difference between purchase price and loan amount"
    ],
    correctIndex: 1
  },
  {
    id: 60,
    category: "Property Valuation and Financial Analysis",
    question: "What is the income approach to value?",
    answer: "Valuing property based on the income it generates, typically using capitalization rate or gross rent multiplier.",
    choices: [
      "Value based on construction costs",
      "Value based on income generated",
      "Value based on comparable sales",
      "Value based on tax assessment"
    ],
    correctIndex: 1
  },
  {
    id: 61,
    category: "Property Valuation and Financial Analysis",
    question: "What is the capitalization rate (cap rate)?",
    answer: "Net operating income divided by property value; used to estimate value of income-producing properties.",
    choices: [
      "Interest rate on a loan",
      "NOI divided by property value",
      "Annual appreciation rate",
      "Tax rate on capital gains"
    ],
    correctIndex: 1
  },
  {
    id: 62,
    category: "Property Valuation and Financial Analysis",
    question: "What is functional obsolescence?",
    answer: "Loss of value due to outdated design, layout, or features that reduce the property's usefulness.",
    choices: [
      "Physical wear and tear",
      "Outdated design reducing property usefulness",
      "External neighborhood factors",
      "Age of the building"
    ],
    correctIndex: 1
  },
  {
    id: 63,
    category: "Property Valuation and Financial Analysis",
    question: "What is external (economic) obsolescence?",
    answer: "Loss of value caused by factors outside the property, such as neighborhood decline or environmental hazards.",
    choices: [
      "Broken windows and doors",
      "Outdated floor plan",
      "Factors outside the property like neighborhood decline",
      "Old plumbing systems"
    ],
    correctIndex: 2
  },
  {
    id: 64,
    category: "Property Valuation and Financial Analysis",
    question: "What is the cost approach to value?",
    answer: "Value equals the land value plus the cost to construct improvements, minus depreciation.",
    choices: [
      "Original purchase price",
      "Land value plus construction cost minus depreciation",
      "Recent sale prices",
      "Rental income capitalized"
    ],
    correctIndex: 1
  },
  {
    id: 65,
    category: "Property Valuation and Financial Analysis",
    question: "What is a Comparative Market Analysis (CMA)?",
    answer: "An agent's estimate of property value based on comparable sales, used for pricing or offers, but not a formal appraisal.",
    choices: [
      "A formal bank appraisal",
      "Agent's estimate based on comparable sales",
      "County tax assessment",
      "Insurance valuation"
    ],
    correctIndex: 1
  },
  {
    id: 66,
    category: "Property Valuation and Financial Analysis",
    question: "What is the principle of highest and best use?",
    answer: "The most profitable, legally permissible, physically possible, and financially feasible use of a property.",
    choices: [
      "The current use of property",
      "Most profitable legal, possible, and feasible use",
      "Residential use only",
      "Government-designated use"
    ],
    correctIndex: 1
  },
  {
    id: 67,
    category: "Property Valuation and Financial Analysis",
    question: "What is the Gross Rent Multiplier (GRM)?",
    answer: "Sales price divided by gross monthly or annual rent; a quick method to estimate value of rental properties.",
    choices: [
      "Monthly rent divided by expenses",
      "Sales price divided by gross rent",
      "Net income divided by price",
      "Vacancy rate calculation"
    ],
    correctIndex: 1
  },
  {
    id: 68,
    category: "Property Valuation and Financial Analysis",
    question: "What is Net Operating Income (NOI)?",
    answer: "Gross income minus operating expenses (not including debt service or income taxes).",
    choices: [
      "Gross income only",
      "Gross income minus operating expenses",
      "Income after all expenses including mortgage",
      "Taxable income"
    ],
    correctIndex: 1
  },
  {
    id: 69,
    category: "Property Valuation and Financial Analysis",
    question: "What is the principle of contribution?",
    answer: "The value of an improvement is based on what it adds to the property's total value, not its cost.",
    choices: [
      "All improvements add their cost to value",
      "Value added equals improvement cost",
      "Improvement value is based on what it adds to total value",
      "Only structural improvements add value"
    ],
    correctIndex: 2
  },
  {
    id: 70,
    category: "Property Valuation and Financial Analysis",
    question: "What is the principle of conformity?",
    answer: "Maximum value is achieved when properties in an area are similar in size, style, and use.",
    choices: [
      "All buildings must look identical",
      "Maximum value when properties are similar",
      "Government building standards",
      "HOA requirements"
    ],
    correctIndex: 1
  },

  // ========================================
  // CONTRACTS (12%)
  // ========================================
  {
    id: 71,
    category: "Contracts",
    question: "What are the essential elements of a valid contract?",
    answer: "Competent parties, mutual consent, lawful object, and sufficient consideration.",
    choices: [
      "Written form and notarization",
      "Competent parties, mutual consent, lawful object, consideration",
      "Attorney approval and witnesses",
      "Government registration"
    ],
    correctIndex: 1
  },
  {
    id: 72,
    category: "Contracts",
    question: "What is the Statute of Frauds?",
    answer: "A law requiring certain contracts, including real estate contracts, to be in writing to be enforceable.",
    choices: [
      "A law against contract fraud",
      "A requirement that certain contracts be in writing",
      "A consumer protection law",
      "A licensing requirement"
    ],
    correctIndex: 1
  },
  {
    id: 73,
    category: "Contracts",
    question: "What is an option contract in real estate?",
    answer: "A contract giving the buyer the right, but not obligation, to purchase property within a specified time.",
    choices: [
      "A contract with multiple choices for closing dates",
      "The right, but not obligation, to purchase within a specified time",
      "A lease with option to extend",
      "A contract between two agents"
    ],
    correctIndex: 1
  },
  {
    id: 74,
    category: "Contracts",
    question: "What is liquidated damages in a real estate contract?",
    answer: "A predetermined amount of damages (typically the deposit) agreed upon if the buyer defaults.",
    choices: [
      "Damages from water or flooding",
      "A predetermined amount if the buyer defaults",
      "The cost of repairs needed",
      "Commission owed to the agent"
    ],
    correctIndex: 1
  },
  {
    id: 75,
    category: "Contracts",
    question: "What is specific performance?",
    answer: "A court remedy requiring a party to fulfill their contractual obligations, often used in real estate due to property uniqueness.",
    choices: [
      "A performance review for agents",
      "Meeting minimum sales requirements",
      "A court remedy requiring fulfillment of contract obligations",
      "A type of home inspection"
    ],
    correctIndex: 2
  },
  {
    id: 76,
    category: "Contracts",
    question: "What is a counteroffer?",
    answer: "A response to an offer that changes the terms, which rejects the original offer and creates a new offer.",
    choices: [
      "Accepting an offer with conditions",
      "A rejection that creates a new offer with changed terms",
      "A second offer on the same property",
      "Negotiating the commission"
    ],
    correctIndex: 1
  },
  {
    id: 77,
    category: "Contracts",
    question: "What is a contingency in a real estate contract?",
    answer: "A condition that must be met for the contract to become binding, such as financing or inspection contingencies.",
    choices: [
      "An optional clause",
      "A condition that must be met for contract to be binding",
      "An escape clause",
      "A penalty provision"
    ],
    correctIndex: 1
  },
  {
    id: 78,
    category: "Contracts",
    question: "What is the difference between void and voidable contracts?",
    answer: "A void contract has no legal effect from the beginning; a voidable contract is valid until one party chooses to void it.",
    choices: [
      "They are the same",
      "Void has no legal effect; voidable is valid until voided by a party",
      "Void is verbal; voidable is written",
      "Voidable cannot be enforced"
    ],
    correctIndex: 1
  },
  {
    id: 79,
    category: "Contracts",
    question: "What is earnest money?",
    answer: "A deposit made by the buyer to show good faith and serious intent to purchase.",
    choices: [
      "The full purchase price",
      "A deposit showing good faith to purchase",
      "The agent's commission",
      "Closing costs"
    ],
    correctIndex: 1
  },
  {
    id: 80,
    category: "Contracts",
    question: "What is an exclusive right-to-sell listing?",
    answer: "A listing where the broker earns commission regardless of who sells the property, including the owner.",
    choices: [
      "Only one agent can show the property",
      "Broker earns commission no matter who sells",
      "The property can't be listed elsewhere",
      "A 30-day listing only"
    ],
    correctIndex: 1
  },
  {
    id: 81,
    category: "Contracts",
    question: "What is an open listing?",
    answer: "A non-exclusive listing where only the broker who brings a buyer earns commission; seller can sell without paying commission.",
    choices: [
      "A listing open to the public",
      "Non-exclusive listing, only procuring broker gets commission",
      "An unlimited time listing",
      "A listing without a price"
    ],
    correctIndex: 1
  },
  {
    id: 82,
    category: "Contracts",
    question: "What is assignment of a contract?",
    answer: "Transferring one's rights under a contract to another party.",
    choices: [
      "Canceling a contract",
      "Transferring contract rights to another party",
      "Adding terms to a contract",
      "Extending the closing date"
    ],
    correctIndex: 1
  },
  {
    id: 83,
    category: "Contracts",
    question: "What makes a contract unenforceable?",
    answer: "Missing essential elements, violation of Statute of Frauds, or defenses like duress, fraud, or misrepresentation.",
    choices: [
      "Only missing signatures",
      "Missing elements, Statute of Frauds violation, duress, fraud",
      "High purchase price",
      "Long escrow period"
    ],
    correctIndex: 1
  },
  {
    id: 84,
    category: "Contracts",
    question: "What is novation?",
    answer: "Substituting a new contract or party for an existing one, releasing the original party from liability.",
    choices: [
      "Renewing a contract",
      "Substituting new contract/party, releasing original party",
      "Adding a new term",
      "Canceling a contract"
    ],
    correctIndex: 1
  },

  // ========================================
  // FINANCING (9%)
  // ========================================
  {
    id: 85,
    category: "Financing",
    question: "What is the primary difference between a mortgage and a deed of trust?",
    answer: "A deed of trust involves three parties (trustor, trustee, beneficiary) while a mortgage involves two parties (mortgagor, mortgagee).",
    choices: [
      "Mortgages have lower interest rates",
      "A deed of trust involves three parties, a mortgage involves two",
      "Only mortgages can be foreclosed",
      "Deeds of trust are only for commercial property"
    ],
    correctIndex: 1
  },
  {
    id: 86,
    category: "Financing",
    question: "What is PITI?",
    answer: "Principal, Interest, Taxes, and Insurance - the four components of a typical monthly mortgage payment.",
    choices: [
      "Property Income Tax Insurance",
      "Principal, Interest, Taxes, and Insurance",
      "Property Investment Trust Index",
      "Primary Interest Tax Inclusion"
    ],
    correctIndex: 1
  },
  {
    id: 87,
    category: "Financing",
    question: "What does LTV ratio stand for and why is it important?",
    answer: "Loan-to-Value ratio - it compares the loan amount to the property value and affects whether PMI is required.",
    choices: [
      "Long-Term Value - determines property appreciation",
      "Loan-to-Value - affects PMI requirements and loan approval",
      "Lease Term Variation - affects rental rates",
      "Land Title Verification - confirms ownership"
    ],
    correctIndex: 1
  },
  {
    id: 88,
    category: "Financing",
    question: "What is private mortgage insurance (PMI)?",
    answer: "Insurance required when down payment is less than 20%, protecting the lender against borrower default.",
    choices: [
      "Insurance for the buyer's belongings",
      "Insurance protecting lender when down payment is under 20%",
      "Title insurance",
      "Hazard insurance"
    ],
    correctIndex: 1
  },
  {
    id: 89,
    category: "Financing",
    question: "What is an adjustable-rate mortgage (ARM)?",
    answer: "A loan where the interest rate changes periodically based on market conditions.",
    choices: [
      "A fixed-rate loan",
      "A loan with periodically changing interest rate",
      "A loan with adjustable payment dates",
      "A loan that can be transferred"
    ],
    correctIndex: 1
  },
  {
    id: 90,
    category: "Financing",
    question: "What is amortization?",
    answer: "The gradual repayment of a loan through regular payments of principal and interest over time.",
    choices: [
      "Interest-only payments",
      "Gradual loan repayment through regular payments",
      "A balloon payment",
      "Refinancing a loan"
    ],
    correctIndex: 1
  },
  {
    id: 91,
    category: "Financing",
    question: "What is the difference between the primary and secondary mortgage markets?",
    answer: "Primary market is where loans originate; secondary market is where existing loans are bought and sold.",
    choices: [
      "Primary is residential; secondary is commercial",
      "Primary is where loans originate; secondary buys/sells existing loans",
      "Primary is banks; secondary is private lenders",
      "There is no difference"
    ],
    correctIndex: 1
  },
  {
    id: 92,
    category: "Financing",
    question: "What is a balloon payment?",
    answer: "A large final payment due at the end of a loan term that has not fully amortized.",
    choices: [
      "A prepayment penalty",
      "A large final payment on a partially amortized loan",
      "An escrow shortage payment",
      "A down payment"
    ],
    correctIndex: 1
  },
  {
    id: 93,
    category: "Financing",
    question: "What is equity in real estate?",
    answer: "The difference between the property's market value and the amount owed on it.",
    choices: [
      "The purchase price",
      "Market value minus amount owed",
      "The loan amount",
      "Annual appreciation"
    ],
    correctIndex: 1
  },
  {
    id: 94,
    category: "Financing",
    question: "What is a conventional loan?",
    answer: "A mortgage not insured or guaranteed by a government agency (not FHA, VA, or USDA).",
    choices: [
      "An FHA loan",
      "A loan not insured by government agencies",
      "A jumbo loan only",
      "A fixed-rate loan only"
    ],
    correctIndex: 1
  },
  {
    id: 95,
    category: "Financing",
    question: "What is RESPA?",
    answer: "Real Estate Settlement Procedures Act - requires disclosure of closing costs and prohibits kickbacks.",
    choices: [
      "Real Estate Sales Protection Act",
      "Act requiring cost disclosure and prohibiting kickbacks",
      "Rental Escrow Standards and Procedures Act",
      "Refinancing Standards and Practices Act"
    ],
    correctIndex: 1
  },
  {
    id: 96,
    category: "Financing",
    question: "What is TILA (Truth in Lending Act)?",
    answer: "A federal law requiring lenders to disclose the true cost of credit, including APR.",
    choices: [
      "A state licensing law",
      "Law requiring disclosure of true credit costs including APR",
      "Title insurance legislation",
      "Tax-related lending act"
    ],
    correctIndex: 1
  },

  // ========================================
  // TRANSFER OF PROPERTY (8%)
  // ========================================
  {
    id: 97,
    category: "Transfer of Property",
    question: "What type of deed provides the greatest protection to the buyer?",
    answer: "Grant deed in California (or warranty deed in other states) - it guarantees the grantor has not transferred the property to anyone else.",
    choices: [
      "Quitclaim deed",
      "Grant deed",
      "Bargain and sale deed",
      "Sheriff's deed"
    ],
    correctIndex: 1
  },
  {
    id: 98,
    category: "Transfer of Property",
    question: "What is the purpose of title insurance?",
    answer: "To protect against losses from defects in the title that existed before the policy was issued.",
    choices: [
      "To insure the property against damage",
      "To guarantee the property will appreciate",
      "To protect against title defects that existed before policy was issued",
      "To cover mortgage payments if the buyer defaults"
    ],
    correctIndex: 2
  },
  {
    id: 99,
    category: "Transfer of Property",
    question: "What is escrow?",
    answer: "A neutral third party that holds documents and funds until all conditions of the sale are met.",
    choices: [
      "A type of mortgage",
      "A neutral third party holding documents and funds until conditions are met",
      "The final inspection of a property",
      "A government approval process"
    ],
    correctIndex: 1
  },
  {
    id: 100,
    category: "Transfer of Property",
    question: "What is a quitclaim deed?",
    answer: "A deed that transfers whatever interest the grantor has without any warranties or guarantees.",
    choices: [
      "A deed with full warranties",
      "A deed transferring interest without warranties",
      "A deed used only for gifts",
      "A government-issued deed"
    ],
    correctIndex: 1
  },
  {
    id: 101,
    category: "Transfer of Property",
    question: "What is required for a deed to be valid?",
    answer: "Competent grantor, identifiable grantee, legal description, granting clause, and delivery and acceptance.",
    choices: [
      "Only signatures",
      "Grantor, grantee, description, granting clause, delivery/acceptance",
      "Notarization only",
      "Recording at county office"
    ],
    correctIndex: 1
  },
  {
    id: 102,
    category: "Transfer of Property",
    question: "What is constructive notice in real estate?",
    answer: "Notice to the world provided by recording documents in public records or by visible possession.",
    choices: [
      "Written notice to individuals",
      "Notice through public recording or visible possession",
      "Verbal notification",
      "Email notification"
    ],
    correctIndex: 1
  },
  {
    id: 103,
    category: "Transfer of Property",
    question: "What is actual notice?",
    answer: "Direct knowledge of a fact, obtained through personal observation or being told directly.",
    choices: [
      "Notice from public records",
      "Direct knowledge through observation or being told",
      "Notice from newspapers",
      "Notice from the internet"
    ],
    correctIndex: 1
  },
  {
    id: 104,
    category: "Transfer of Property",
    question: "What is a preliminary title report?",
    answer: "A report showing the current condition of title, including ownership, liens, and encumbrances.",
    choices: [
      "A property inspection report",
      "Report showing current title condition, liens, encumbrances",
      "An appraisal summary",
      "A credit report"
    ],
    correctIndex: 1
  },
  {
    id: 105,
    category: "Transfer of Property",
    question: "What happens at closing/settlement?",
    answer: "Documents are signed, funds are distributed, and title transfers from seller to buyer.",
    choices: [
      "Only document signing",
      "Documents signed, funds distributed, title transfers",
      "Property inspection",
      "Loan application"
    ],
    correctIndex: 1
  },
  {
    id: 106,
    category: "Transfer of Property",
    question: "What is the difference between ALTA and CLTA title insurance policies?",
    answer: "ALTA provides extended coverage including survey matters; CLTA is standard coverage typically for owners.",
    choices: [
      "ALTA is cheaper",
      "ALTA has extended coverage including surveys; CLTA is standard",
      "CLTA covers more items",
      "They are identical"
    ],
    correctIndex: 1
  },
  {
    id: 107,
    category: "Transfer of Property",
    question: "What is proration in real estate?",
    answer: "The division of ongoing expenses (taxes, HOA fees, etc.) between buyer and seller based on closing date.",
    choices: [
      "Splitting the commission",
      "Dividing ongoing expenses between buyer/seller at closing",
      "Calculating interest rates",
      "Determining property value"
    ],
    correctIndex: 1
  },

  // ========================================
  // CALIFORNIA-SPECIFIC QUESTIONS
  // ========================================
  {
    id: 108,
    category: "California Specific",
    question: "What is Proposition 13?",
    answer: "A 1978 California law limiting property tax to 1% of assessed value with max 2% annual increase until sale.",
    choices: [
      "A law requiring solar panels",
      "Law limiting property tax to 1% with 2% max annual increase",
      "Environmental disclosure requirement",
      "Rent control legislation"
    ],
    correctIndex: 1
  },
  {
    id: 109,
    category: "California Specific",
    question: "What is a Mello-Roos tax?",
    answer: "A special tax to fund infrastructure and services in Community Facilities Districts, added to property taxes.",
    choices: [
      "A state income tax",
      "Special tax for infrastructure in Community Facilities Districts",
      "A school district tax only",
      "A one-time transfer tax"
    ],
    correctIndex: 1
  },
  {
    id: 110,
    category: "California Specific",
    question: "What is the California Department of Real Estate (DRE)?",
    answer: "The state agency that licenses and regulates real estate brokers, salespersons, and subdivisions.",
    choices: [
      "A private trade organization",
      "State agency licensing and regulating real estate",
      "A consumer advocacy group",
      "A federal regulatory body"
    ],
    correctIndex: 1
  },
  {
    id: 111,
    category: "California Specific",
    question: "What is the California Homeowner Bill of Rights?",
    answer: "Legislation providing protections for homeowners facing foreclosure, including restrictions on dual tracking.",
    choices: [
      "A list of HOA rules",
      "Protections for homeowners facing foreclosure",
      "Requirements for home inspections",
      "First-time buyer programs"
    ],
    correctIndex: 1
  },
  {
    id: 112,
    category: "California Specific",
    question: "What is the documentary transfer tax in California?",
    answer: "$1.10 per $1,000 of sales price (or $0.55 per $500), paid when recording the deed.",
    choices: [
      "$10 per $1,000",
      "$1.10 per $1,000 of sales price",
      "1% of sales price",
      "$100 flat fee"
    ],
    correctIndex: 1
  },
  {
    id: 113,
    category: "California Specific",
    question: "What is the California Environmental Quality Act (CEQA)?",
    answer: "A law requiring environmental review for projects that may have significant environmental impact.",
    choices: [
      "Energy efficiency requirements",
      "Environmental review for projects with significant impact",
      "Water conservation law",
      "Recycling requirements"
    ],
    correctIndex: 1
  },
  {
    id: 114,
    category: "California Specific",
    question: "What is the Subdivided Lands Law?",
    answer: "California law requiring DRE approval and public report for subdivisions of 5 or more lots or units.",
    choices: [
      "Zoning regulations",
      "DRE approval required for subdivisions of 5+ lots",
      "Building code requirements",
      "Environmental regulations"
    ],
    correctIndex: 1
  },
  {
    id: 115,
    category: "California Specific",
    question: "What is an Impound/Escrow account for property taxes and insurance?",
    answer: "An account where lenders collect monthly amounts for taxes and insurance, paying them when due.",
    choices: [
      "A savings account for repairs",
      "Account collecting monthly tax/insurance payments",
      "The closing escrow account",
      "A trust fund account"
    ],
    correctIndex: 1
  },

  // ========================================
  // REAL ESTATE MATH
  // ========================================
  {
    id: 116,
    category: "Real Estate Math",
    question: "A property sold for $450,000. The agent's commission is 6%. What is the commission amount?",
    answer: "$27,000 (450,000 × 0.06 = 27,000)",
    choices: [
      "$22,500",
      "$27,000",
      "$45,000",
      "$2,700"
    ],
    correctIndex: 1
  },
  {
    id: 117,
    category: "Real Estate Math",
    question: "A property has a market value of $500,000. The LTV is 80%. What is the loan amount?",
    answer: "$400,000 (500,000 × 0.80 = 400,000)",
    choices: [
      "$100,000",
      "$400,000",
      "$450,000",
      "$600,000"
    ],
    correctIndex: 1
  },
  {
    id: 118,
    category: "Real Estate Math",
    question: "Annual property taxes are $6,000. Closing is on April 1. Seller owes for Jan-Mar. How much does seller owe?",
    answer: "$1,500 (6,000 ÷ 12 = 500/month × 3 months = 1,500)",
    choices: [
      "$1,000",
      "$1,500",
      "$2,000",
      "$4,500"
    ],
    correctIndex: 1
  },
  {
    id: 119,
    category: "Real Estate Math",
    question: "A rental property has gross annual income of $48,000 and sold for $600,000. What is the GRM?",
    answer: "12.5 (600,000 ÷ 48,000 = 12.5)",
    choices: [
      "8.0",
      "10.0",
      "12.5",
      "15.0"
    ],
    correctIndex: 2
  },
  {
    id: 120,
    category: "Real Estate Math",
    question: "A property has NOI of $50,000 and a cap rate of 8%. What is the property value?",
    answer: "$625,000 (50,000 ÷ 0.08 = 625,000)",
    choices: [
      "$400,000",
      "$500,000",
      "$625,000",
      "$800,000"
    ],
    correctIndex: 2
  },
  {
    id: 121,
    category: "Real Estate Math",
    question: "A lot is 100 feet by 150 feet. How many square feet is it?",
    answer: "15,000 square feet (100 × 150 = 15,000)",
    choices: [
      "10,000 sq ft",
      "12,500 sq ft",
      "15,000 sq ft",
      "25,000 sq ft"
    ],
    correctIndex: 2
  },
  {
    id: 122,
    category: "Real Estate Math",
    question: "A property is 2 acres. How many square feet is this?",
    answer: "87,120 square feet (1 acre = 43,560 sq ft × 2 = 87,120)",
    choices: [
      "43,560 sq ft",
      "87,120 sq ft",
      "100,000 sq ft",
      "21,780 sq ft"
    ],
    correctIndex: 1
  },
  {
    id: 123,
    category: "Real Estate Math",
    question: "A loan of $300,000 at 6% annual interest. What is the monthly interest payment?",
    answer: "$1,500 (300,000 × 0.06 ÷ 12 = 1,500)",
    choices: [
      "$1,000",
      "$1,500",
      "$1,800",
      "$18,000"
    ],
    correctIndex: 1
  },
  {
    id: 124,
    category: "Real Estate Math",
    question: "A house sold for $350,000. Documentary transfer tax is $1.10 per $1,000. What is the tax?",
    answer: "$385 (350,000 ÷ 1,000 × 1.10 = 385)",
    choices: [
      "$350",
      "$385",
      "$550",
      "$3,850"
    ],
    correctIndex: 1
  },
  {
    id: 125,
    category: "Real Estate Math",
    question: "Net operating income is $36,000. Operating expenses are $12,000. What is gross income?",
    answer: "$48,000 (NOI + Expenses = 36,000 + 12,000 = 48,000)",
    choices: [
      "$24,000",
      "$36,000",
      "$48,000",
      "$60,000"
    ],
    correctIndex: 2
  },
  {
    id: 126,
    category: "Real Estate Math",
    question: "A buyer needs a 20% down payment on a $400,000 home. How much is the down payment?",
    answer: "$80,000 (400,000 × 0.20 = 80,000)",
    choices: [
      "$40,000",
      "$60,000",
      "$80,000",
      "$100,000"
    ],
    correctIndex: 2
  },
  {
    id: 127,
    category: "Real Estate Math",
    question: "An agent receives 60% of a 3% commission on a $500,000 sale. What does the agent receive?",
    answer: "$9,000 (500,000 × 0.03 = 15,000 × 0.60 = 9,000)",
    choices: [
      "$7,500",
      "$9,000",
      "$15,000",
      "$30,000"
    ],
    correctIndex: 1
  },
  {
    id: 128,
    category: "Real Estate Math",
    question: "Property appreciated 5% per year for 3 years. Original value was $300,000. What is it worth now?",
    answer: "$347,288 (300,000 × 1.05 × 1.05 × 1.05 = 347,287.50, rounded to $347,288)",
    choices: [
      "$315,000",
      "$345,000",
      "$347,288",
      "$450,000"
    ],
    correctIndex: 2
  },
  {
    id: 129,
    category: "Real Estate Math",
    question: "A property rents for $2,000/month. Annual expenses are $6,000. What is the NOI?",
    answer: "$18,000 (2,000 × 12 = 24,000 - 6,000 = 18,000)",
    choices: [
      "$12,000",
      "$18,000",
      "$24,000",
      "$30,000"
    ],
    correctIndex: 1
  },
  {
    id: 130,
    category: "Real Estate Math",
    question: "An investor wants 10% return. Property NOI is $25,000. Maximum price to pay?",
    answer: "$250,000 (25,000 ÷ 0.10 = 250,000)",
    choices: [
      "$200,000",
      "$225,000",
      "$250,000",
      "$275,000"
    ],
    correctIndex: 2
  }
];
