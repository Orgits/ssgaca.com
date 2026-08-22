import Layout from "@/components/layout/Layout"
import Link from "next/link"

export const metadata = {
    title: "Payroll Processing Services | SSGA CAs",
    description: "Comprehensive payroll processing - salary structuring, statutory compliance (PF, ESI, PT, TDS, LWF), payslip generation, tax planning, leave/attendance integration, full & final settlements, compliance reports.",
    keywords: ["Payroll Processing", "Payroll Outsourcing", "Salary Computation", "PF Compliance", "ESI Compliance", "TDS on Salary", "Full & Final Settlement"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/accounting-finance/payroll-processing", siteName: "SSGA CAs", title: "Payroll Processing Services | SSGA CAs", description: "End-to-end payroll solutions ensuring compliance, accuracy, and employee satisfaction.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Payroll Processing Services | SSGA CAs", description: "End-to-end payroll solutions ensuring compliance, accuracy, and employee satisfaction.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

export default function PayrollProcessingPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Payroll Processing">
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
                    <div className="serviceleft-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="serviceauthior-area p-0">
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Payroll Processing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">Managing payroll is more than just calculating salaries — it involves compliance, accuracy, and employee satisfaction. We offer comprehensive payroll processing solutions that ensure your employees are paid on time, statutory deductions are managed correctly, and compliance is never compromised.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                        <div className="row">
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Salary Structuring & Computation – Gross pay, allowances, deductions, and net pay calculation</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Statutory Compliance – PF, ESI, PT, TDS, and Labour Welfare Fund deductions and filings</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Payslip Generation & Distribution – Secure and timely payslips for employees</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Tax Planning for Employees – Assistance in investment declarations and exemptions</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Leave & Attendance Integration – Linking payroll with attendance systems for accuracy</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Full & Final Settlements – Smooth exit process for resigning employees</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Compliance Reports – Monthly/quarterly reports for management review</p></div></div>
                                        </div>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                        <ul>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Accuracy & confidentiality ensured with secure systems</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Expertise in cloud payroll and HR solutions</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Scalable services for startups, SMEs, and corporates</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Dedicated support for both employer and employee queries</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Cost-effective outsourcing with timely delivery</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Streamline Your Payroll Operations</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Accuracy & confidentiality with secure systems. Scalable services for startups to corporates. Dedicated support for both employer and employee queries.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Schedule Consultation <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        <Link href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Get a Quote <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors73" />
                    </div>
                </div>
            </Layout>
        </>
    )
}