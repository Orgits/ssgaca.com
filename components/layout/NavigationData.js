export const navigationItems = [
    {
        label: "Home",
        href: "/",
    },
    {
        label: "About",
        href: "/about",
    },
    {
        label: "Services",
        href: "/services",
        hasDropdown: true,
        dropdownItems: [
            {
                label: "Audit & Assurance Services",
                href: "/services/audit-assurance",
                subItems: [
                    { label: "Statutory Audit", href: "/services/statutory-audit" },
                    { label: "Internal Audit", href: "/services/internal-audit" },
                    { label: "Forensic Audit", href: "/services/forensic-audit" },
                    { label: "Due Diligence", href: "/services/due-diligence" },
                    { label: "Risk Assessment", href: "/services/risk-assessment" },
                ],
            },
            {
                label: "Tax & GST Litigation, Advisory and Dispute Resolution",
                href: "/services/taxation",
                subItems: [
                    { label: "Income Tax Litigation", href: "/services/income-tax-litigation" },
                    { label: "Corporate Law Disputes", href: "/services/corporate-law-disputes" },
                    { label: "GST Compliance & Litigation", href: "/services/gst-compliance" },
                ],
            },
            {
                label: "International Tax, FEMA & NRI Advisory",
                href: "/services/international-taxation",
                subItems: [
                    { label: "Transfer Pricing", href: "/services/transfer-pricing" },
                    { label: "DTAA Advisory", href: "/services/dtaa" },
                    { label: "Cross-Border Taxation", href: "/services/cross-border-taxation" },
                    { label: "Expat Taxation", href: "/services/expat-taxation" },
                    { label: "Foreign Investment Compliance", href: "/services/foreign-investment-compliance" },
                    { label: "NRI Tax Filing", href: "/services/nri-tax-filing" },
                    { label: "Foreign Remittance Compliance", href: "/services/foreign-remittance-compliance" },
                    { label: "Property Taxation for NRIs", href: "/services/property-taxation-for-nris" },
                ],
            },
            {
                label: "Corporate & Secretarial Services",
                href: "/services/corporate-compliance",
                subItems: [
                    { label: "Company Formation", href: "/services/company-formation" },
                    { label: "LLP Registration", href: "/services/llp-registration" },
                    { label: "ROC Compliances", href: "/services/roc-compliances" },
                    { label: "Business Restructuring", href: "/services/business-restructuring" },
                    { label: "Corporate Governance", href: "/services/corporate-governance" },
                    { label: "Resident Director Services", href: "/services/resident-director-services" },
                    { label: "Virtual Office Services", href: "/services/virtual-office-services" },
                ],
            },
            {
                label: "Accounting, Payroll & Tax Filing",
                href: "/services/accounting-finance",
                subItems: [
                    { label: "Bookkeeping Services", href: "/services/bookkeeping-services" },
                    { label: "Payroll Processing", href: "/services/payroll-processing" },
                    { label: "Virtual CFO Services", href: "/services/virtual-cfo-services" },
                    { label: "Personal Tax Filing", href: "/services/personal-tax-filing" },
                    { label: "Corporate Tax Filing", href: "/services/corporate-tax-filing" },
                ],
            },
            {
                label: "All Services",
                href: "/services",
            },
        ],
    },
    {
        label: "FAQ",
        href: "/faq",
    },
    {
        label: "Blogs",
        href: "/blog3",
    },
];

export const headerContactInfo = {
    phone: "+91 99538 56288",
    phoneHref: "tel:+919953856288",
    email: "info@ssgaca.com",
    emailHref: "mailto:info@ssgaca.com",
};

export const mobileMenuContactInfo = {
    phone: "+91 99538 56288",
    phoneHref: "tel:+919953856288",
    email: "info@ssgaca.com",
    emailHref: "mailto:info@ssgaca.com",
    address: "Sahil Goyal & Co, 192, GF, Pocket D-2, Pocket 2, Sector 11, Rohini, Delhi, New Delhi, Delhi – 110085",
};