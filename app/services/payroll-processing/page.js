import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Payroll Processing Services | SSGA CAs",
    description: "Comprehensive payroll processing — salary structuring, statutory compliance (PF, ESI, PT, TDS, LWF), payslip generation, tax planning, leave/attendance integration, full & final settlements.",
    keywords: ["Payroll Processing", "Payroll Outsourcing", "Salary Computation", "PF Compliance", "ESI Compliance", "TDS on Salary", "Full & Final Settlement"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/payroll-processing", siteName: "SSGA CAs", title: "Payroll Processing Services | SSGA CAs", description: "End-to-end payroll solutions ensuring compliance, accuracy, and employee satisfaction.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Payroll Processing Services | SSGA CAs", description: "End-to-end payroll solutions ensuring compliance, accuracy, and employee satisfaction.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("payroll-processing")
const relatedCategories = getRelatedCategories("/services/accounting-finance")

const faqs = [
    { id: 1, question: "What payroll services do you offer?", answer: "Salary structuring, statutory compliance (PF, ESI, PT, TDS, LWF), payslip generation, tax planning, leave/attendance integration, full & final settlements, and compliance reports." },
    { id: 2, question: "Do you handle statutory compliance?", answer: "Yes, we manage PF, ESI, Professional Tax, TDS, and Labour Welfare Fund deductions and filings." },
    { id: 3, question: "Can you integrate with attendance systems?", answer: "Yes, we link payroll with attendance systems for accuracy." },
    { id: 4, question: "Is data confidential?", answer: "Yes, accuracy and confidentiality are ensured with secure systems." },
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
                        mainDescription="Managing payroll is more than just calculating salaries — it involves compliance, accuracy, and employee satisfaction. At SSGA CAs, we offer comprehensive payroll processing solutions that ensure your employees are paid on time, statutory deductions are managed correctly, and compliance is never compromised."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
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
                        currentCategoryHref="/services/accounting-finance"/>
                </div>
            </Layout>
        </>
    )
}