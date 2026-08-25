/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Category redirects (old category URLs to new category URLs)
      { source: '/services/nri-services', destination: '/services/international-taxation', permanent: true },
      { source: '/services/business-infrastructure', destination: '/services/corporate-compliance', permanent: true },
      // Category-based service URLs redirect to root-level (actual pages)
      { source: '/services/audit-assurance/statutory-audit', destination: '/services/statutory-audit', permanent: true },
      { source: '/services/audit-assurance/internal-audit', destination: '/services/internal-audit', permanent: true },
      { source: '/services/audit-assurance/forensic-audit', destination: '/services/forensic-audit', permanent: true },
      { source: '/services/audit-assurance/due-diligence', destination: '/services/due-diligence', permanent: true },
      { source: '/services/audit-assurance/risk-assessment', destination: '/services/risk-assessment', permanent: true },
      { source: '/services/taxation/income-tax-litigation', destination: '/services/income-tax-litigation', permanent: true },
      { source: '/services/taxation/corporate-law-disputes', destination: '/services/corporate-law-disputes', permanent: true },
      { source: '/services/taxation/gst-compliance', destination: '/services/gst-compliance', permanent: true },
      { source: '/services/international-taxation/transfer-pricing', destination: '/services/transfer-pricing', permanent: true },
      { source: '/services/international-taxation/dtaa', destination: '/services/dtaa', permanent: true },
      { source: '/services/international-taxation/cross-border-taxation', destination: '/services/cross-border-taxation', permanent: true },
      { source: '/services/international-taxation/expat-taxation', destination: '/services/expat-taxation', permanent: true },
      { source: '/services/international-taxation/foreign-investment-compliance', destination: '/services/foreign-investment-compliance', permanent: true },
      { source: '/services/international-taxation/nri-tax-filing', destination: '/services/nri-tax-filing', permanent: true },
      { source: '/services/international-taxation/foreign-remittance-compliance', destination: '/services/foreign-remittance-compliance', permanent: true },
      { source: '/services/international-taxation/property-taxation-for-nris', destination: '/services/property-taxation-for-nris', permanent: true },
      { source: '/services/corporate-compliance/company-formation', destination: '/services/company-formation', permanent: true },
      { source: '/services/corporate-compliance/llp-registration', destination: '/services/llp-registration', permanent: true },
      { source: '/services/corporate-compliance/roc-compliances', destination: '/services/roc-compliances', permanent: true },
      { source: '/services/corporate-compliance/business-restructuring', destination: '/services/business-restructuring', permanent: true },
      { source: '/services/corporate-compliance/corporate-governance', destination: '/services/corporate-governance', permanent: true },
      { source: '/services/corporate-compliance/resident-director-services', destination: '/services/resident-director-services', permanent: true },
      { source: '/services/corporate-compliance/virtual-office-services', destination: '/services/virtual-office-services', permanent: true },
      { source: '/services/accounting-finance/bookkeeping-services', destination: '/services/bookkeeping-services', permanent: true },
      { source: '/services/accounting-finance/payroll-processing', destination: '/services/payroll-processing', permanent: true },
      { source: '/services/accounting-finance/virtual-cfo-services', destination: '/services/virtual-cfo-services', permanent: true },
      { source: '/services/accounting-finance/personal-tax-filing', destination: '/services/personal-tax-filing', permanent: true },
      { source: '/services/accounting-finance/corporate-tax-filing', destination: '/services/corporate-tax-filing', permanent: true },
    ];
  },
};

module.exports = nextConfig;
