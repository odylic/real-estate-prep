export interface Concept {
  category: string;
  title: string;
  explanation: string;
  tips?: string[];
}

export const concepts: Concept[] = [
  // Practice of Real Estate and Disclosures
  {
    category: "Practice of Real Estate and Disclosures",
    title: "Understanding Disclosures",
    explanation: "California has extensive disclosure requirements to protect buyers. Sellers and agents must disclose all known material facts that could affect the property's value or desirability. The key disclosures include the Transfer Disclosure Statement (TDS), Natural Hazard Disclosure (NHD), and various federal and state-required notices.",
    tips: [
      "Material fact = anything affecting value or buyer's decision",
      "When in doubt, disclose it",
      "Agent must disclose even if seller doesn't want to"
    ]
  },
  {
    category: "Practice of Real Estate and Disclosures",
    title: "Fair Housing Laws",
    explanation: "Fair housing laws prohibit discrimination in housing based on protected classes. The Federal Fair Housing Act protects 7 classes: Race, Color, Religion, National Origin, Sex, Familial Status, and Disability. California adds more protections including sexual orientation, gender identity, source of income, and others. Key violations include steering (directing buyers to/from areas), blockbusting (inducing panic selling), and redlining (refusing services to certain areas).",
    tips: [
      "Remember federal protected classes: Race, Color, Religion, National Origin, Sex, Familial Status, Disability",
      "California adds more protections than federal law",
      "Steering, blockbusting, and redlining are all illegal"
    ]
  },
  {
    category: "Practice of Real Estate and Disclosures",
    title: "Trust Fund Handling",
    explanation: "Brokers must handle client funds (earnest money, security deposits) with extreme care. These funds must be deposited into a separate trust account—never the broker's personal or business account. California requires deposit within 3 business days, or the next business day if over $10,000. Commingling (mixing client and personal funds) is illegal.",
    tips: [
      "Trust funds = client money (deposits, rent, etc.)",
      "Must go into separate trust account",
      "3 business days to deposit (next day if over $10K)"
    ]
  },

  // Laws of Agency and Fiduciary Duties
  {
    category: "Laws of Agency and Fiduciary Duties",
    title: "Fiduciary Duties (OLDCAR)",
    explanation: "An agent owes fiduciary duties to their principal (client). Remember OLDCAR: Obedience (follow lawful instructions), Loyalty (put client's interests first), Disclosure (reveal all material facts), Confidentiality (protect private information even after the relationship ends), Accounting (track all funds), and Reasonable Care (use skill and diligence). These duties are owed to clients, not customers.",
    tips: [
      "OLDCAR: Obedience, Loyalty, Disclosure, Confidentiality, Accounting, Reasonable Care",
      "Client = agency relationship with fiduciary duties",
      "Customer = only owed honesty and fair dealing"
    ]
  },
  {
    category: "Laws of Agency and Fiduciary Duties",
    title: "Types of Agency Relationships",
    explanation: "Agency can be created by express agreement (written or oral), implied actions, ratification (approving unauthorized acts), or estoppel (actions leading others to believe agency exists). In California, dual agency (representing both buyer and seller) is legal but requires written consent from both parties. The agent must disclose their agency relationship as soon as practicable.",
    tips: [
      "Agency can be express, implied, by ratification, or by estoppel",
      "Dual agency requires written consent from both parties",
      "Always disclose agency before confidential info is shared"
    ]
  },

  // Property Ownership and Land Use Controls
  {
    category: "Property Ownership and Land Use Controls",
    title: "Types of Ownership (Estates)",
    explanation: "Fee Simple Absolute is the highest form of ownership—unlimited duration, fully transferable. Fee Simple Defeasible can be lost if conditions are violated. Life Estate lasts for someone's lifetime, then passes to a remainderman. Leasehold estates are for tenants (less-than-freehold). Joint Tenancy has right of survivorship (TTIP: Time, Title, Interest, Possession must be equal). Tenancy in Common has no survivorship—each owner can will their share.",
    tips: [
      "Fee Simple Absolute = highest ownership",
      "Joint Tenancy = right of survivorship (TTIP)",
      "Tenancy in Common = no survivorship, can will your share"
    ]
  },
  {
    category: "Property Ownership and Land Use Controls",
    title: "Government Powers Over Property",
    explanation: "Government has four powers over private property: Police Power (zoning, building codes for public welfare), Eminent Domain (taking property for public use with compensation), Taxation (property taxes), and Escheat (property reverts to state if owner dies without heirs). Remember: PETE. These powers override private property rights when exercised properly.",
    tips: [
      "PETE: Police Power, Eminent Domain, Taxation, Escheat",
      "Police power = no compensation required",
      "Eminent domain = just compensation required"
    ]
  },
  {
    category: "Property Ownership and Land Use Controls",
    title: "Encumbrances: Easements and Liens",
    explanation: "An encumbrance is any claim or restriction on property. Easements give others the right to use your land (utility lines, shared driveways). Liens are financial claims (mortgages, tax liens, mechanic's liens). A specific lien affects one property; a general lien affects all property of the debtor. Encroachments occur when structures illegally extend onto neighboring property.",
    tips: [
      "Easement = right to use another's land",
      "Lien = financial claim on property",
      "Specific lien = one property; General lien = all property"
    ]
  },

  // Property Valuation and Financial Analysis
  {
    category: "Property Valuation and Financial Analysis",
    title: "Three Approaches to Value",
    explanation: "Appraisers use three methods: 1) Sales Comparison Approach (best for homes)—compares to similar recently sold properties with adjustments. 2) Cost Approach (best for new/unique buildings)—land value + construction cost - depreciation. 3) Income Approach (best for investment property)—value based on income generated, using cap rate or GRM.",
    tips: [
      "Sales Comparison = residential homes",
      "Cost Approach = new or unique properties",
      "Income Approach = investment/rental properties"
    ]
  },
  {
    category: "Property Valuation and Financial Analysis",
    title: "Key Investment Formulas",
    explanation: "NOI (Net Operating Income) = Gross Income - Operating Expenses (excludes mortgage). Cap Rate = NOI ÷ Value (or Value = NOI ÷ Cap Rate). GRM (Gross Rent Multiplier) = Price ÷ Gross Rent. Higher cap rate = higher risk/return; lower cap rate = lower risk/return. These formulas help investors compare properties and determine value.",
    tips: [
      "NOI excludes mortgage payments",
      "Cap Rate: higher = more risk/return",
      "Value = NOI ÷ Cap Rate (know this formula!)"
    ]
  },
  {
    category: "Property Valuation and Financial Analysis",
    title: "Types of Depreciation",
    explanation: "Depreciation is loss of value. Physical Deterioration is wear and tear (curable or incurable). Functional Obsolescence is outdated design—like a 5-bedroom house with 1 bathroom (curable if cost-effective to fix). External/Economic Obsolescence is caused by outside factors like a noisy freeway or declining neighborhood (always incurable—you can't move the freeway).",
    tips: [
      "Physical = wear and tear",
      "Functional = outdated design/layout",
      "External = outside factors (always incurable)"
    ]
  },

  // Contracts
  {
    category: "Contracts",
    title: "Essential Elements of Valid Contracts",
    explanation: "A valid contract needs: 1) Competent Parties (legal age, sound mind), 2) Mutual Consent/Agreement (offer and acceptance, no duress/fraud), 3) Lawful Object (legal purpose), and 4) Consideration (something of value exchanged). Real estate contracts must also be in writing per the Statute of Frauds. A void contract has no legal effect; a voidable contract is valid until one party chooses to void it.",
    tips: [
      "4 elements: Competent parties, Mutual consent, Lawful object, Consideration",
      "Statute of Frauds = must be in writing",
      "Void = never valid; Voidable = valid until voided"
    ]
  },
  {
    category: "Contracts",
    title: "Types of Listing Agreements",
    explanation: "Exclusive Right to Sell: Broker gets commission no matter who sells (most common, best protection for broker). Exclusive Agency: Broker gets commission unless owner finds buyer themselves. Open Listing: Non-exclusive, only the broker who brings the buyer gets paid; owner can sell without paying commission. Net Listing: Broker keeps everything over a set price (legal but discouraged in California).",
    tips: [
      "Exclusive Right to Sell = broker always gets paid",
      "Open Listing = non-exclusive, procuring broker only",
      "Net Listing = legal but discouraged"
    ]
  },

  // Financing
  {
    category: "Financing",
    title: "Mortgage vs. Deed of Trust",
    explanation: "A Mortgage involves 2 parties: mortgagor (borrower) and mortgagee (lender). A Deed of Trust involves 3 parties: trustor (borrower), trustee (neutral third party), and beneficiary (lender). California primarily uses deeds of trust because foreclosure is faster (non-judicial). The trustee holds 'bare legal title' until the loan is paid off.",
    tips: [
      "Mortgage = 2 parties (borrower, lender)",
      "Deed of Trust = 3 parties (borrower, trustee, lender)",
      "California uses Deed of Trust (faster foreclosure)"
    ]
  },
  {
    category: "Financing",
    title: "Key Loan Concepts",
    explanation: "LTV (Loan-to-Value) = Loan Amount ÷ Property Value. If LTV > 80%, PMI (Private Mortgage Insurance) is usually required. PITI = Principal, Interest, Taxes, Insurance (monthly payment components). Amortization is gradual loan repayment. A balloon payment is a large final payment on a partially amortized loan. ARM = Adjustable Rate Mortgage (rate changes over time).",
    tips: [
      "LTV > 80% usually requires PMI",
      "PITI = Principal, Interest, Taxes, Insurance",
      "Amortization = gradually paying off the loan"
    ]
  },

  // Transfer of Property
  {
    category: "Transfer of Property",
    title: "Types of Deeds",
    explanation: "Grant Deed (California standard): Guarantees grantor hasn't transferred to anyone else and discloses known encumbrances. Warranty Deed: Most protection—grantor guarantees clear title and will defend against claims. Quitclaim Deed: No warranties—transfers only whatever interest grantor has (used for clearing title issues, divorces, gifts). All deeds need: competent grantor, identifiable grantee, legal description, granting clause, delivery and acceptance.",
    tips: [
      "Grant Deed = California standard",
      "Quitclaim = no warranties at all",
      "Recording provides constructive notice to the world"
    ]
  },
  {
    category: "Transfer of Property",
    title: "Title Insurance and Escrow",
    explanation: "Title insurance protects against defects in title that existed before the policy was issued (not future problems). CLTA is standard coverage; ALTA provides extended coverage including survey matters (required by lenders). Escrow is a neutral third party that holds documents and funds until all conditions are met. At closing, documents are signed, funds distributed, and title transfers.",
    tips: [
      "Title insurance = past defects only",
      "ALTA = extended coverage (lenders require it)",
      "Escrow = neutral party holding funds until conditions met"
    ]
  },

  // California Specific
  {
    category: "California Specific",
    title: "Proposition 13 and Property Taxes",
    explanation: "Proposition 13 (1978) limits property tax to 1% of assessed value, with maximum 2% annual increases. The property is reassessed to market value upon sale. This means long-time owners pay much less than new buyers for similar homes. Mello-Roos is an additional tax for infrastructure in Community Facilities Districts, added on top of the 1% base tax.",
    tips: [
      "Prop 13: 1% of assessed value, max 2% annual increase",
      "Reassessed to market value when sold",
      "Mello-Roos = additional tax for infrastructure"
    ]
  },

  // Real Estate Math
  {
    category: "Real Estate Math",
    title: "Essential Math Formulas",
    explanation: "Commission: Sales Price × Commission Rate. LTV: Loan Amount ÷ Property Value. Cap Rate: NOI ÷ Value (or Value = NOI ÷ Cap Rate). GRM: Price ÷ Gross Annual Rent. Area: Length × Width. 1 Acre = 43,560 sq ft. Proration: Divide annual amount by 12 (or 365) and multiply by days owed. Documentary Transfer Tax: $1.10 per $1,000 of sales price.",
    tips: [
      "Commission = Price × Rate",
      "Value = NOI ÷ Cap Rate",
      "1 Acre = 43,560 square feet",
      "Doc Transfer Tax = $1.10 per $1,000"
    ]
  }
];
