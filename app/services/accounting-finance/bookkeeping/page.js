
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Bookkeeping Services | SSGA CAs",
    description: "Professional bookkeeping - transaction recording, bank reconciliation, AP/AR management, general ledger maintenance, financial reporting, compliance-ready accounts. Cloud tools: Zoho Books, QuickBooks, Tally.",
    keywords: ["Bookkeeping Services", "Accounting Outsourcing", "Bank Reconciliation", "Accounts Payable", "Accounts Receivable", "Financial Reporting"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/accounting-finance/bookkeeping", siteName: "SSGA CAs", title: "Bookkeeping Services | SSGA CAs", description: "Accurate and timely bookkeeping as your extended finance team.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Bookkeeping Services | SSGA CAs", description: "Accurate and timely bookkeeping as your extended finance team.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Payroll Processing", href: "/services/accounting-finance/payroll-processing" },
    { name: "Virtual CFO Services", href: "/services/accounting-finance/virtual-cfo" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "What bookkeeping services do you provide?", answer: "We provide comprehensive bookkeeping services including transaction recording, bank reconciliation, AP/AR management, general ledger maintenance, financial reporting, and compliance-ready accounts using cloud tools like Zoho Books, QuickBooks, and Tally." },
    { id: 2, question: "Can you handle bookkeeping for my industry?", answer: "Yes, we have experience across diverse industries including manufacturing, services, IT, real estate, startups, and more. Our team adapts to your industry-specific accounting requirements." },
    { id: 3, question: "Do you use cloud-based accounting software?", answer: "Yes, we are experts in cloud-based accounting tools including Zoho Books, QuickBooks, Tally, and other popular platforms. We can work with your existing software or recommend the best fit." },
    { id: 4, question: "How do you ensure data security and confidentiality?", answer: "We use secure systems with encryption, access controls, and confidentiality agreements. Your financial data is protected with industry-standard security measures." },
    { id: 5, question: "Can you scale services as my business grows?", answer: "Absolutely. We offer scalable solutions for startups, SMEs, and enterprises with flexible engagement models that grow with your business." },
    { id: 6, question: "What is the turnaround time for financial reports?", answer: "We provide timely financial reporting based on your needs - monthly, quarterly, or annually. Typical turnaround is within 5-10 business days after period end." },
    { id: 7, question: "Do you assist with tax compliance?", answer: "Yes, we maintain books in line with Indian tax and regulatory requirements, ensuring your accounts are compliance-ready for tax filings and audits." },
    { id: 8, question: "How do I get started with your bookkeeping services?", answer: "Contact us for a consultation. We'll assess your requirements, propose a tailored plan, and onboard you with a dedicated team for your bookkeeping needs." },
]

export default function BookkeepingPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Bookkeeping Services">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Bookkeeping Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Error-free records, compliance-ready accounts, and informed financial decisions.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Bookkeeping Services"
                        mainTitle="Bookkeeping Services"
                        mainDescription="Accurate and timely bookkeeping is the foundation of strong financial management. We provide professional bookkeeping services that help businesses maintain error-free records, ensure compliance, and make informed financial decisions. Whether you are a startup, SME, or growing enterprise, we act as your extended finance team."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Recording & Classification of Transactions – Day-to-day accounting of sales, purchases, expenses, and receipts",
                            "Bank Reconciliation – Regular reconciliation of bank accounts with books of accounts",
                            "Accounts Payable & Receivable Management – Tracking invoices, vendor payments, and customer collections",
                            "General Ledger Maintenance – Error-free ledgers for accurate reporting",
                            "Financial Reporting – Preparation of trial balance, profit & loss, and balance sheet",
                            "Compliance-Ready Accounts – Books maintained in line with Indian tax and regulatory requirements",
                        ]}
                        whyChoose={[
                            "Experienced team of Chartered Accountants and professionals",
                            "Expertise in cloud-based accounting tools (Zoho Books, QuickBooks, Tally, etc.)",
                            "Cost-effective outsourcing with flexible engagement models",
                            "Accuracy, confidentiality, and compliance guaranteed",
                            "Scalable solutions for startups, SMEs, and enterprises",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Transform Your Financial Management"
                        ctaSubtitle="Outsource your bookkeeping to experts who understand your business. Cost-effective, accurate, and compliant financial records."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Accounting & Finance Services"
                        currentSlug="bookkeeping-services"
                        currentCategoryHref="/services/accounting-finance"
                    />
                </div>
            </Layout>
        </>
    )
}