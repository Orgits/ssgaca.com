import Layout from "@/components/layout/Layout"
import { serviceCategories } from "@/lib/services"
import { BreadcrumbSchema, WebPageSchema } from "@/components/seo/StructuredData"
import FAQAccordionClient from "./FAQAccordionClient"

const category = serviceCategories.find(c => c.slug === "audit-assurance")
const subServices = category?.services || []

const relatedServices = [
    { name: "Tax & GST Litigation, Advisory and Dispute Resolution", href: "/services/taxation" },
    { name: "Corporate & Secretarial Services", href: "/services/corporate-compliance" },
    { name: "International Tax, FEMA & NRI Advisory", href: "/services/international-taxation" },
    { name: "GST Compliance & Litigation", href: "/services/gst-compliance" },
    { name: "Accounting, Payroll & Tax Filing", href: "/services/accounting-finance" },
]

const faqs = [
    { id: 1, question: "What types of audit services do you offer?", answer: "We offer comprehensive audit services including Statutory Audit, Internal Audit, Forensic Audit, Due Diligence, and Risk Assessment. Each service is tailored to your industry and regulatory requirements." },
    { id: 2, question: "How does your audit process work?", answer: "Our audit process involves four key steps: Planning & Risk Assessment, Fieldwork & Testing, Reporting & Communication, and Follow-up. We start by understanding your business and risks, then craft a customized audit strategy." },
    { id: 3, question: "What industries do you specialize in for audit?", answer: "We serve clients across Manufacturing, Technology, Financial Services, Real Estate, Healthcare, Startups, and more. Our team has sector-specific expertise to address industry-specific audit challenges." },
    { id: 4, question: "What sets your audit firm apart from others?", answer: "Our differentiators include cross-domain expertise (audit + tax + advisory), proactive approach, technology-driven delivery, deep industry specialization, and unwavering commitment to integrity. We build long-term partnerships, not just transactional relationships." },
    { id: 5, question: "Can you help with forensic investigations?", answer: "Yes, we offer specialized Forensic Audit services including fraud investigation, financial irregularity detection, litigation support, and anti-fraud control recommendations. Our team combines accounting, auditing, and investigative skills." },
    { id: 6, question: "Do you provide due diligence for M&A transactions?", answer: "Absolutely. Our Due Diligence services cover Financial, Tax, Legal & Compliance, and Operational due diligence for mergers, acquisitions, joint ventures, and strategic investments. We provide independent, unbiased reporting for clear decision-making." },
    { id: 7, question: "How do you approach risk assessment?", answer: "Our Risk Assessment follows a structured methodology: Risk Identification, Risk Analysis, Risk Evaluation, and Risk Treatment. We identify key risk areas across business functions, evaluate internal controls, and provide actionable mitigation strategies." },
    { id: 8, question: "What is the first step in engaging your audit services?", answer: "The first step is a discovery consultation where we understand your business, challenges, and objectives. We then propose a tailored audit plan with timeline and fees, and upon agreement, commence the engagement." },
]

const breadcrumbs = [
    { name: 'Home', url: 'https://ssgacas.com' },
    { name: 'Services', url: 'https://ssgacas.com/services' },
    { name: 'Audit & Assurance Services', url: 'https://ssgacas.com/services/audit-assurance' },
]

export default function AuditAssurancePage() {
    return (
        <>
            <BreadcrumbSchema breadcrumbs={breadcrumbs} />
            <WebPageSchema
                name="Audit & Assurance Services | SSGA CAs"
                description={category?.description || "Independent, reliable, and value-adding audit services that go beyond compliance to enhance governance and stakeholder confidence."}
                url="https://ssgacas.com/services/audit-assurance"
                author="SSGA CAs"
            />
            {faqs.length > 0 && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: faqs.map(faq => ({
                            '@type': 'Question',
                            name: faq.question,
                            acceptedAnswer: {
                                '@type': 'Answer',
                                text: faq.answer,
                            },
                        })),
                    }) }}
                />
            )}
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Audit & Assurance">
                <div>
                    <div className="serviceleft-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8">
                                    <div className="serviceauthior-area p-0">
                                        <img src="/assets/images/sectionimg/servicedeailsimg1.png" alt="Audit & Assurance Services" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Audit & Assurance Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">At SSGA CAs, we provide independent, reliable, and value-adding audit services that go beyond ensuring statutory compliance. Our approach focuses on enhancing transparency, building stakeholder confidence, and identifying opportunities for better governance across all audit engagements.</p>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Our mission is to be more than just auditors — we aim to be your strategic partners, working collaboratively to transform your vision into reality. By combining industry insights with tailored solutions, we help you navigate the complexities of today's regulatory landscape and achieve sustainable growth.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">Our Audit Approach</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Discover how SSGA CAs can be your guiding force in navigating the challenges of today's competitive landscape. Explore our range of specialized audit and assurance services designed to revolutionize the way you manage compliance and governance.</p>
                                        <div className="row margin-t24">
                                            {subServices.slice(0, 2).map((service, index) => (
                                                <div key={index} className="col-lg-6">
                                                    <div className="approach-area margin-t32">
                                                        <div className="approach-img">
                                                            <img src={service.icon} alt="" className="approahimages ts" />
                                                        </div>
                                                        <div className="approach-text">
                                                            <a href={service.href} className="font-lora font-20 weight-600 color-29 margin-b ts d-inline-block">{service.name}</a>
                                                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ts">{service.description}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="row margin-t24">
                                            {subServices.slice(2, 4).map((service, index) => (
                                                <div key={index} className="col-lg-6">
                                                    <div className="approach-area margin-t32">
                                                        <div className="approach-img">
                                                            <img src={service.icon} alt="" className="approahimages ts" />
                                                        </div>
                                                        <div className="approach-text">
                                                            <a href={service.href} className="font-lora font-20 weight-600 color-29 margin-b ts d-inline-block">{service.name}</a>
                                                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ts">{service.description}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="border30" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Benefits of Our Audit & Assurance Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">Our comprehensive audit solutions focus on financial analysis, risk mitigation, compliance assurance, and governance enhancement. We help businesses make informed decisions, optimize processes, and allocate capital effectively. Our consultants focus on optimizing business processes and operations to improve efficiency and stakeholder confidence.</p>
                                        <div className="row margin-b20">
                                            <div className="col-lg-4">
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Statutory Compliance Assurance</p>
                                                </div>
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Risk Identification & Mitigation</p>
                                                </div>
                                            </div>
                                            <div className="col-lg-4">
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Internal Control Strengthening</p>
                                                </div>
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Fraud Detection & Prevention</p>
                                                </div>
                                            </div>
                                            <div className="col-lg-4">
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Operational Efficiency Gains</p>
                                                </div>
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Governance Enhancement</p>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Your success is our priority. We work collaboratively, providing ongoing support to ensure your long-term growth. With years of experience across diverse industries, we bring practical insights to every engagement.</p>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="serviceour-area">
                                        <h1 className="font-lora font-24 lineh-24 weight-600 color-29 margin-b24">Our Services</h1>
                                        {subServices.map((service, index) => (
                                            <div key={index} className="singlepalnning-area margin-b20">
                                                <a href={service.href} className="font-18 font-ks lineh-18 weight-600 color-29 ts">{service.name}</a>
                                                <span className="ms-2"><i className="fa-solid fa-angle-right ts" /></span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="downloadbrowser margin-t32">
                                        <h1 className="font-24 lineh-24 weight-600 color-29 font-lora margin-b20">Download Brochure</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b24">Our consultants will analyze your current processes and provide tailored recommendations for audit and assurance improvements.</p>
                                        <div className="doc-btn ts margin-b">
                                            <a href="#" className="docbtn1 font-ks font-16 weight-700 color ts"><img src="/assets/images/icons/doc2.svg" alt="" /> PDF Download</a>
                                        </div>
                                        <div className="doc-btn2">
                                            <a href="#" className="docbtn2 font-ks font-16 weight-700 color-29 ts"><img src="/assets/images/icons/doc1.svg" alt="" className="ts" /> Doc Download</a>
                                        </div>
                                    </div>
                                    <div className="needed-section margin-t32">
                                        <h1 className="font-lora font-24 lineh-30 weight-600 color-29 margin-b24">If You Need Any Help Contact With Us</h1>
                                        <a href="tel:+919953856288" className="font-16 weight-700 color fon-ks lineh-16 d-block margin-b16"><img src="/assets/images/icons/phone9.svg" alt="" className="me-2" />+91 99538 56288</a>
                                        <a href="mailto:info@ssgaca.com" className="font-16 weight-500 color-30 fon-ks lineh-16 d-block"><img src="/assets/images/icons/email4.svg" alt="" className="me-2" />info@ssgaca.com</a>
                                    </div>
                                    <div className="quito-contact margin-t32">
                                        <h1 className="font-24 lineh-24 weight-600 color-29 font-lora margin-b20">Get A Free Quote</h1>
                                        <div className="row">
                                            <div className="col-lg-12">
                                                <div className="quitoinput">
                                                    <input type="text" placeholder="Your Name" />
                                                </div>
                                                <div className="quitoinput">
                                                    <input type="email" placeholder="Email Address" />
                                                </div>
                                                <div className="quitoinput">
                                                    <input type="tel" placeholder="Phone Number" />
                                                </div>
                                                <div className="quitoinput">
                                                    <textarea cols={30} rows={4} placeholder="Your Message" />
                                                </div>
                                                <button type="submit" className="quitobtn font-ks font-16 lineh-16 weight-700 color w-100">Submit Now <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span></button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*===== RELATED SERVICES =====*/}
                    <div className="serviceleftblog-section-area section-padding8">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="sericeleft text-center margin-b60">
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29">Explore Related Services</h1>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                {relatedServices.map((service, index) => (
                                    <div key={index} className="col-lg-4 col-md-6">
                                        <div className="service3-boxarea margin-b30 bgservice2">
                                            <div className="row">
                                                <div className="col-lg-6">
                                                    <div className="service3-text2">
                                                        <a href={service.href}>
                                                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">{service.name}</h1>
                                                        </a>
                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Explore our specialized services under {service.name.toLowerCase()}.</p>
                                                        <a href={service.href} className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2">View Services <span><i className="fa-solid fa-arrow-right" /></span></a>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="service3-imag1">
                                                        <img src="/assets/images/sectionimg/servicev1img1.png" alt={service.name} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/*===== FAQ STARTS=======*/}
                    <FAQAccordionClient faqs={faqs} />
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b text-capitalize">Ensure Compliance & Strengthen Governance</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Partner with SSGA CAs for audit and assurance services that add real value to your business. Contact us to discuss your requirements.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction d-flex flex-column flex-lg-row gap-3 justify-content-lg-end">
                                        <a href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center">
                                            Schedule Consultation
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </a>
                                        <a href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center">
                                            Get a Quote
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </a>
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