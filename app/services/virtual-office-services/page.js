import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Virtual Office Services | SSGA CAs",
    description: "Virtual office solutions — premium business address for company registration/GST/ROC, mail handling & forwarding, dedicated phone/reception, meeting room access, GST & company registration support.",
    keywords: ["Virtual Office", "Business Address", "Company Registration Address", "GST Registration", "Mail Handling", "Meeting Rooms", "Remote Work"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/virtual-office-services", siteName: "SSGA CAs", title: "Virtual Office Services | SSGA CAs", description: "Professional business address and office services without physical space costs.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Virtual Office Services | SSGA CAs", description: "Professional business address and office services without physical space costs.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("virtual-office-services")
const relatedCategories = getRelatedCategories("/services/business-infrastructure")

const faqs = [
    { id: 1, question: "What is a virtual office?", answer: "A virtual office provides a professional business address and office services without the need for physical office space." },
    { id: 2, question: "Can I use it for company registration?", answer: "Yes, our premium business addresses are compliant for company registration, GST, and ROC filings." },
    { id: 3, question: "What mail handling services are included?", answer: "We receive, manage, and forward important business correspondence." },
    { id: 4, question: "Is meeting room access available?", answer: "Yes, meeting room access is available as an optional service." },
]

export default function VirtualOfficeServicesPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Virtual Office Services">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Virtual Office Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Professional business presence without physical office costs.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Virtual Office Services"
                        mainTitle="Virtual Office Services"
                        mainDescription="In today's digital world, businesses no longer need a physical office to establish their presence. A Virtual Office allows you to register your company at a premium business address, access essential office facilities, and stay compliant — without the high costs of renting or maintaining physical space."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Premium Business Address – Use our address for company registration, GST, ROC, and mailing purposes",
                            "Mail Handling & Forwarding – Receive, manage, and forward important business correspondence",
                            "Dedicated Phone & Reception Services – Enhance your corporate image with professional call handling",
                            "GST & Company Registration Support – Ensure your business stays compliant with local regulations",
                            "Meeting Room Access (Optional) – Book professional spaces for client meetings when required",
                            "Flexibility & Scalability – Upgrade to shared or dedicated office space as your business grows",
                        ]}
                        whyChoose={[
                            "Trusted by entrepreneurs, startups, and corporates",
                            "Central and compliant office locations for official registrations",
                            "Affordable pricing with no hidden costs",
                            "Backed by a team of professionals for legal and tax compliance support",
                            "One-stop solution combining virtual office + accounting + compliance services",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Establish Your Business Presence Cost-Effectively"
                        ctaSubtitle="Legal compliance for GST registration, company incorporation, and ROC filings without the high costs of physical office space."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Business Infrastructure Services"
                    
                        currentSlug="virtual-office-services"
                        currentCategoryHref="/services/business-infrastructure"/>
                </div>
            </Layout>
        </>
    )
}