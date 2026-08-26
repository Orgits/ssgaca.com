
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Payroll Processing Services | SSGA CAs",
    description: "Comprehensive payroll processing - salary structuring, statutory compliance (PF, ESI, PT, TDS, LWF), payslip generation, tax planning, leave/attendance integration, full & final settlements, compliance reports.",
    keywords: ["Payroll Processing", "Payroll Outsourcing", "Salary Computation", "PF Compliance", "ESI Compliance", "TDS on Salary", "Full & Final Settlement"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/accounting-finance/payroll-processing", siteName: "SSGA CAs", title: "Payroll Processing Services | SSGA CAs", description: "End-to-end payroll solutions ensuring compliance, accuracy, and employee satisfaction.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Payroll Processing Services | SSGA CAs", description: "End-to-end payroll solutions ensuring compliance, accuracy, and employee satisfaction.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Bookkeeping Services", href: "/services/accounting-finance/bookkeeping" },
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
    { id: 1, question: "What payroll services do you offer?", answer: "We offer comprehensive payroll processing including salary structuring, statutory compliance (PF, ESI, PT, TDS, LWF), payslip generation, tax planning, leave/attendance integration, full & final settlements, and compliance reports." },
    { id: 2, question: "Can you handle payroll for employees in multiple states?", answer: "Yes, we manage multi-state payroll compliance including state-specific Professional Tax, Labour Welfare Fund, and other local regulations." },
    { id: 3, question: "Do you integrate with our existing HR/attendance systems?", answer: "Yes, we can integrate with your existing HR and attendance systems for seamless payroll processing and accuracy." },
    { id: 4, question: "How do you ensure payroll data confidentiality?", answer: "We use secure cloud-based payroll systems with encryption, role-based access controls, and strict confidentiality agreements to protect sensitive employee data." },
    { id: 5, question: "Can you handle full & final settlements for exiting employees?", answer: "Yes, we manage complete full & final settlement processes including gratuity, leave encashment, notice pay, and all statutory dues." },
    { id: 6, question: "What payroll reports do you provide?", answer: "We provide monthly/quarterly compliance reports, salary registers, PF/ESI challans, Form 16, Form 24Q, and custom management reports for review." },
    { id: 7, question: "Do you assist with employee tax planning?", answer: "Yes, we assist employees with investment declarations, exemptions under Section 80C, 80D, HRA, LTA, and other tax planning opportunities." },
    { id: 8, question: "How quickly can you onboard our payroll?", answer: "Typically 2-4 weeks depending on employee count and complexity. We ensure a smooth transition with parallel runs before going live." },
]

export default function PayrollProcessingPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Payroll Processing">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Payroll Processing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Timely, accurate, and compliant payroll with full statutory management.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Payroll Processing"
                        mainTitle="Payroll Processing"
                        mainDescription="Managing payroll is more than just calculating salaries — it involves compliance, accuracy, and employee satisfaction. We offer comprehensive payroll processing solutions that ensure your employees are paid on time, statutory deductions are managed correctly, and compliance is never compromised."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Salary Structuring & Computation – Gross pay, allowances, deductions, and net pay calculation",
                            "Statutory Compliance – PF, ESI, PT, TDS, and Labour Welfare Fund deductions and filings",
                            "Payslip Generation & Distribution – Secure and timely payslips for employees",
                            "Tax Planning for Employees – Assistance in investment declarations and exemptions",
                            "Leave & Attendance Integration – Linking payroll with attendance systems for accuracy",
                            "Full & Final Settlements – Smooth exit process for resigning employees",
                            "Compliance Reports – Monthly/quarterly reports for management review",
                        ]}
                        whyChoose={[
                            "Accuracy & confidentiality ensured with secure systems",
                            "Expertise in cloud payroll and HR solutions",
                            "Scalable services for startups, SMEs, and corporates",
                            "Dedicated support for both employer and employee queries",
                            "Cost-effective outsourcing with timely delivery",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Streamline Your Payroll Operations"
                        ctaSubtitle="Accuracy & confidentiality with secure systems. Scalable services for startups to corporates. Dedicated support for both employer and employee queries."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Accounting & Finance Services"
                        currentSlug="payroll-processing"
                        currentCategoryHref="/services/accounting-finance"
                    />
                </div>
            </Layout>
        </>
    )
}