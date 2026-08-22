import Layout from "@/components/layout/Layout"
import Link from "next/link"

const services = [
    {
        name: "Financial Planning",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img1.png",
        href: "/services/accounting-finance"
    },
    {
        name: "Business Growth Plan",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img2.png",
        href: "/services/corporate-compliance"
    },
    {
        name: "Best Marketing Analysis",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img3.png",
        href: "/services/audit-assurance"
    },
    {
        name: "Tax Management Plan",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img4.png",
        href: "/services/taxation"
    },
    {
        name: "Estate Planning",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img5.png",
        href: "/services/corporate-compliance"
    },
    {
        name: "Investment Management",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img6.png",
        href: "/services/accounting-finance"
    },
    {
        name: "Regulatory Consulting",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img7.png",
        href: "/services/corporate-compliance"
    },
    {
        name: "Real Estate Consulting",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img8.png",
        href: "/services/corporate-compliance"
    },
    {
        name: "Transfer Pricing",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img1.png",
        href: "/services/international-taxation"
    },
    {
        name: "NRI Tax Filing",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img2.png",
        href: "/services/nri-services"
    },
    {
        name: "GST Compliance",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img3.png",
        href: "/services/gst-compliance"
    },
    {
        name: "Virtual CFO Services",
        description: "Our team comprises certified financial experts with years of experience in diverse areas of finance.",
        image: "/assets/images/sectionimg/servicev1img4.png",
        href: "/services/accounting-finance"
    },
]

export default function ServiceV2Page() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Our Services">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Comprehensive Professional Services for Your Business Success</h1>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                {services.map((service, index) => (
                                    <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-duration={800 + index * 100}>
                                        <div className="service3-boxarea margin-b30 bgservice2">
                                            <div className="row">
                                                <div className="col-lg-6 ">
                                                    <div className="service3-text2">
                                                        <Link href={service.href}>
                                                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">{service.name}</h1>
                                                        </Link>
                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">{service.description}</p>
                                                        <Link href={service.href} className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="service3-imag1">
                                                        <img src={service.image} alt={service.name} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Need Help Choosing the Right Service?</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our experts can guide you to the most suitable solutions for your specific business requirements. Schedule a consultation to discuss your needs.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Schedule Consultation
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        <Link href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Contact Us
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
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