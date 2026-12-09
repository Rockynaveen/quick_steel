export type MenuItem = { label: string; href?: string; children?: MenuItem[] };

const items = (...labels: string[]): MenuItem[] => labels.map((label) => ({ label }));
const group = (label: string, children: MenuItem[], href?: string): MenuItem => ({ label, children, href });
const travel = group("Travel Services", items("Flight Booking", "Bus Ticket", "Hotel Booking", "Travel Package"));
const insurance = group("Insurance Services", items("Life Insurance", "Health Insurance", "Travel Insurance", "General Insurance"));
const loans = group("Loans", items("Business Loan", "Personal Loan", "Gold Loan"));

export const navigation: MenuItem[] = [
  group("Prime Customer", [
    ...items("Utility Bill Payments", "Education Fee Payment"), travel, loans, insurance,
    group("Wealth Services", items("Equity", "Derivatives", "Mutual Funds", "Exchange Traded Funds (ETFs)", "Systematic Investment Plans (SIP)", "Tax Saving", "Commodities")),
    ...items("FASTag", "Municipal Tax"),
  ]),
  group("Businesses", [
    { label: "Domestic Money Transfer (DMT)" },
    group("Micro ATM (mATM)", items("Cash Withdrawal", "Balance Enquiry")),
    group("Aadhaar Enabled Payment System (AePS)", items("Cash Deposits", "Balance Enquiry", "Aadhaar Banking", "Mini Statement")),
    travel, insurance,
    group("Utility Bill Payments", items("Bharat Bill Payment System (BBPS)", "Recharge")),
    ...items("Credit Card Bill Payment", "PAN Card Services"),
  ]),
  { label: "Travel Package" },
  loans,
  group("Company", [{ label: "About Us", href: "#company" }, ...items("Our Team", "Awards", "News & Media")]),
  group("Investor Relations", [
    group("Management", items("Details of Board", "KMP & SMP", "Committees")),
    ...items("Promoters Message", "Shareholding Information", "Financial Results", "Corporate Policies", "Annual Report", "IPO", "Investor Grievances", "Group Company", "Subsidiary Company", "Corporate Information", "Details of RTA"),
    group("Others", items("Material Creditors", "Material Contracts", "Material Documents")),
  ]),
  group("Corporate Governance", [
    group("General Meeting", items("Annual General Meeting", "Extraordinary General Meeting")),
    ...items("Charter Documents", "Contact Details of KMP Responsible for Determining Materiality"),
  ]),
  { label: "Contact Us", href: "#contact" },
];

export const services = {
  "Prime Customer": [
    ["Utility Bill Payments", "Pay electricity, water and gas bills, recharge your phone, and manage credit card dues.", "bill", "payments"],
    ["Education Fee Payment", "Take care of school fees, from admission and tuition to transport and uniforms.", "education", "school-fees"],
    ["Travel Services", "Plan a trip with flights, buses, hotels and holiday packages in one place.", "plane", "travel"],
    ["Loans", "Explore personal, business and gold loan options for different needs.", "wallet", "loans"],
    ["Insurance Services", "Explore life, health, travel and general insurance for the things that matter.", "shield", "personal-insurance"],
    ["Wealth Services", "Learn about equities, funds, SIPs and other investment options.", "chart", "planning"],
    ["FASTag", "Explore new FASTags and top up an existing tag before your next trip.", "car", "fastag"],
    ["Municipal Tax", "Find a convenient way to manage your local municipal tax payments.", "building", "municipal-tax"],
  ],
  Businesses: [
    ["Domestic Money Transfer (DMT)", "Help customers send money to bank accounts across India from your counter.", "wallet", "money-transfer"],
    ["Micro ATM (mATM)", "Give your customers access to cash withdrawals and balance enquiries.", "bill", "merchant"],
    ["Aadhaar Enabled Payment System (AePS)", "Make basic banking services accessible through Aadhaar-enabled transactions.", "shield", "aeps"],
    ["Travel Services", "Help customers book flights, bus tickets, hotels and holiday packages.", "plane", "merchant-travel"],
    ["Insurance Services", "Help customers explore cover for health, travel, life and more.", "shield", "merchant-insurance"],
    ["Utility Bill Payments", "Accept everyday bill payments and mobile recharges at your shop.", "bill", "merchant-bills"],
    ["Credit Card Bill Payment", "Give walk-in customers a convenient way to pay their credit card bills.", "wallet", "credit-card-bills"],
    ["PAN Card Services", "Help customers apply for a PAN card or update their existing details.", "building", "pan-services"],
  ],
} as const;

export const faqs = [
  ["What can I do with a Micro ATM?", "A Micro ATM can support services such as cash withdrawals and balance enquiries through a participating merchant."],
  ["What is AePS?", "The Aadhaar Enabled Payment System lets customers access eligible banking services with Aadhaar authentication."],
  ["Which utility bills can I pay?", "The service overview covers categories such as electricity, water, gas and mobile recharges. Availability varies by provider."],
  ["What can merchants offer at their stores?", "The business catalogue includes money transfers, Micro ATM, AePS, utility payments, insurance and travel bookings."],
  ["What should I do if a transaction fails?", "Keep the transaction reference and check the payment status with the provider before trying again. Contact the provider if the amount was debited."],
];

export const articles = [
  ["Business", "A guide to business loans in India", "Understand the different types of business financing and the questions to ask before you apply.", "Start by identifying what the funds are for. Compare the total repayment cost, collateral requirements and repayment schedule for each offer.", "/blog-loans.webp"],
  ["Digital banking", "Helping your customers use AePS safely", "A short guide to handling Aadhaar-enabled transactions at a neighborhood store.", "Explain the amount and service to the customer before requesting authentication. Give the customer a receipt and keep the transaction reference for support.", "/blog-aeps.webp"],
  ["Travel", "Plan your next trip with fewer surprises", "A practical checklist for booking travel, stays and activities.", "Check cancellation terms before you pay, keep copies of booking confirmations and allow extra time for transfers between connections.", "/blog-travel.webp"],
];

