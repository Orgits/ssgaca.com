import Layout from "@/components/layout/Layout"
import Link from "next/link"

const services = [
    {
        name: "Virtual Office Services",
        href: "/services/business-infrastructure/virtual-office",
        description: "In today's digital world, businesses no longer need a physical office to establish their presence. A Virtual Office allows you to register your company at a premium business address, access essential office facilities, and stay compliant — without the high costs of renting or maintaining physical space. At SSGA CAs, we provide Virtual Office solutions designed for startups, SMEs, and growing enterprises.",
        features: [
            "Premium Business Address – Use our address for company registration, GST, ROC, and mailing purposes",
            "Mail Handling & Forwarding – Receive, manage, and forward important business correspondence",
            "Dedicated Phone & Reception Services – Enhance your corporate image with professional call handling",
            "GST & Company Registration Support – Ensure your business stays compliant with local regulations",
            "Meeting Room Access (Optional) – Book professional spaces for client meetings when required",
            "Flexibility & Scalability – Upgrade to shared or dedicated office space as your business grows"
        ],
        whyChoose: [
            "Trusted by entrepreneurs, startups, and corporates",
            "Central and compliant office locations for official registrations",
            "Affordable pricing with no hidden costs",
            "Backed by a team of professionals for legal and tax compliance support",
            "One-stop solution combining virtual office + accounting + compliance services"
        ]
    },
    {
        name: "Resident Director Services",
        href: "/services/business-infrastructure/resident-director",
        description: "According to the Companies Act, 2013, every company incorporated in India must have at least one Resident Director — a person who has stayed in India for a minimum of 182 days during the previous calendar year. For foreign companies and startups entering India, fulfilling this requirement can be challenging. At SSGA CAs, we provide Resident Director Services to ensure smooth company incorporation and ongoing compliance, helping foreign investors and businesses establish their presence in India seamlessly.",
        features: [
            "Appointing a qualified Resident Director in compliance with Indian laws",
            "Ensuring statutory compliance with ROC and regulatory authorities",
            "Maintaining confidentiality & integrity of company affairs",
            "Support in Board Meetings & Filings – Signing necessary forms, resolutions, and documents",
            "Liaison with Authorities – Assisting in communication with banks, ROC, and government bodies",
            "Corporate Governance Oversight – Ensuring the company operates within legal frameworks"
        ],
        whyChoose: [
            "Experienced panel of professionals available as Resident Directors",
            "Complete confidentiality and professionalism in handling company matters",
            "Support not just for incorporation, but also for ongoing compliance and governance",
            "One-stop solution covering company formation, taxation, FEMA, and compliance for foreign businesses"
        ]
    },
]

export default function BusinessInfrastructurePage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Business Infrastructure">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Business Infrastructure Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Virtual office and resident director services for seamless business setup, compliance, and operational presence in India.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="serviceleft-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                {services.map((service, index) => (
                                    <div className="col-lg-12 margin-b60" key={index}>
                                        <div className="serviceauthior-area p-0">
                                            <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">{service.name}</h1>
                                            <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">{service.description}</p>
                                            <div className="border30" />
                                            <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                            <div className="row">
                                                {service.features.map((feature, fIndex) => (
                                                    <div className="col-lg-6 margin-b16" key={fIndex}>
                                                        <div className="checkservice-area">
                                                            <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.webp" alt="" /></span> {feature}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="border30 margin-t32" />
                                            <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                            <ul>
                                                {service.whyChoose.map((reason, rIndex) => (
                                                    <li key={rIndex} className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12">
                                                        <span><img src="/assets/images/icons/check1.webp" alt="" className="margin-r10" /></span> {reason}
                                                    </li>
                                                ))}
                                            </ul>
                                            {index < services.length - 1 && <hr className="margin-t60 margin-b60" />}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Establish Your Business Presence in India with Ease</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Virtual office and resident director solutions for foreign companies and startups entering India. Contact us to get started.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Schedule Consultation
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        <Link href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Get a Quote
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors73" />
                    </div>
                </div>
            </Layout>
        </>
    )
}