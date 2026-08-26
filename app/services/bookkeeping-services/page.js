import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Bookkeeping Services | SSGA CAs",
    description: "Professional bookkeeping — transaction recording, bank reconciliation, AP/AR management, general ledger maintenance, financial reporting, compliance-ready accounts. Cloud tools: Zoho Books, QuickBooks, Tally.",
    keywords: ["Bookkeeping Services", "Accounting Outsourcing", "Bank Reconciliation", "Accounts Payable", "Accounts Receivable", "Financial Reporting"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/bookkeeping-services", siteName: "SSGA CAs", title: "Bookkeeping Services | SSGA CAs", description: "Accurate and timely bookkeeping as your extended finance team.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Bookkeeping Services | SSGA CAs", description: "Accurate and timely bookkeeping as your extended finance team.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("bookkeeping-services")
const relatedCategories = getRelatedCategories("/services/accounting-finance")

const faqs = [
    { id: 1, question: "What bookkeeping services do you provide?", answer: "Recording & classification of transactions, bank reconciliation, AP/AR management, general ledger maintenance, financial reporting, and compliance-ready accounts." },
    { id: 2, question: "Do you use cloud accounting tools?", answer: "Yes, we have expertise in Zoho Books, QuickBooks, Tally, and other cloud-based tools." },
    { id: 3, question: "Is outsourcing bookkeeping cost-effective?", answer: "Yes, we offer flexible engagement models that are cost-effective for startups, SMEs, and enterprises." },
    { id: 4, question: "How do you ensure accuracy?", answer: "Experienced team of CAs, regular reconciliation, and compliance with Indian tax and regulatory requirements." },
]

export default function BookkeepingServicesPage() {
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
                        mainDescription="Accurate and timely bookkeeping is the foundation of strong financial management. At SSGA CAs, we provide professional bookkeeping services that help businesses maintain error-free records, ensure compliance, and make informed financial decisions. Whether you are a startup, SME, or growing enterprise, we act as your extended finance team."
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
                        currentCategoryHref="/services/accounting-finance"/>
                </div>
            </Layout>
        </>
    )
}