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
                label: "Audit & Assurance",
                href: "/services/audit-assurance",
                subItems: [
                    { label: "Statutory Audit", href: "/services/audit-assurance/statutory-audit" },
                    { label: "Internal Audit", href: "/services/audit-assurance/internal-audit" },
                    { label: "Forensic Audit", href: "/services/audit-assurance/forensic-audit" },
                    { label: "Due Diligence", href: "/services/audit-assurance/due-diligence" },
                    { label: "Risk Assessment", href: "/services/audit-assurance/risk-assessment" },
                ],
            },
            {
                label: "Taxation & Litigation",
                href: "/services/taxation",
                subItems: [
                    { label: "Income Tax Litigation", href: "/services/taxation/income-tax-litigation" },
                    { label: "Corporate Law Disputes", href: "/services/taxation/corporate-law-disputes" },
                    { label: "Personal Tax Filing", href: "/services/taxation/personal-tax-filing" },
                    { label: "Corporate Tax Filing", href: "/services/taxation/corporate-tax-filing" },
                ],
            },
            {
                label: "International Taxation",
                href: "/services/international-taxation",
                subItems: [
                    { label: "Transfer Pricing", href: "/services/international-taxation/transfer-pricing" },
                    { label: "DTAA Advisory", href: "/services/international-taxation/dtaa" },
                    { label: "Cross-Border Taxation", href: "/services/international-taxation/cross-border-taxation" },
                    { label: "Expat Taxation", href: "/services/international-taxation/expat-taxation" },
                    { label: "Foreign Investment Compliance", href: "/services/international-taxation/foreign-investment-compliance" },
                ],
            },
            {
                label: "Corporate Compliance",
                href: "/services/corporate-compliance",
                subItems: [
                    { label: "Company Formation", href: "/services/corporate-compliance/company-formation" },
                    { label: "LLP Registration", href: "/services/corporate-compliance/llp-registration" },
                    { label: "ROC Compliances", href: "/services/corporate-compliance/roc-compliances" },
                    { label: "Business Restructuring", href: "/services/corporate-compliance/business-restructuring" },
                    { label: "Corporate Governance", href: "/services/corporate-compliance/corporate-governance" },
                ],
            },
            {
                label: "NRI Services",
                href: "/services/nri-services",
                subItems: [
                    { label: "NRI Tax Filing", href: "/services/nri-services/nri-tax-filing" },
                    { label: "Foreign Remittance Compliance", href: "/services/nri-services/foreign-remittance-compliance" },
                    { label: "Property Taxation for NRIs", href: "/services/nri-services/property-taxation-nri" },
                ],
            },
            {
                label: "Accounting & Finance",
                href: "/services/accounting-finance",
                subItems: [
                    { label: "Bookkeeping Services", href: "/services/accounting-finance/bookkeeping" },
                    { label: "Payroll Processing", href: "/services/accounting-finance/payroll-processing" },
                    { label: "Virtual CFO Services", href: "/services/accounting-finance/virtual-cfo" },
                ],
            },
            {
                label: "GST Compliance",
                href: "/services/gst-compliance",
            },
            {
                label: "Business Infrastructure",
                href: "/services/business-infrastructure",
                subItems: [
                    { label: "Virtual Office Services", href: "/services/business-infrastructure/virtual-office" },
                    { label: "Resident Director Services", href: "/services/business-infrastructure/resident-director" },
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