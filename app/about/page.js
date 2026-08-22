import CounterUp from "@/components/elements/CounterUp";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

export const metadata = {
    title: "About SSGA CAs | Leading Chartered Accountants Firm",
    description: "Learn about SSGA CAs - a premier Chartered Accountants firm with 15+ years of experience, 500+ clients served, and a team of 25+ professionals delivering excellence in audit, tax, and advisory services.",
    keywords: ["About SSGA CAs", "Chartered Accountants Firm", "Audit Firm India", "Tax Advisory Firm", "CA Firm", "Professional Services"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgacas.com/about",
        siteName: "SSGA CAs",
        title: "About SSGA CAs | Leading Chartered Accountants Firm",
        description: "Learn about SSGA CAs - a premier Chartered Accountants firm delivering excellence in audit, tax, and advisory services.",
        images: [
            {
                url: "/assets/images/logo/ssgaca-logo.svg",
                width: 1200,
                height: 630,
                alt: "SSGA CAs Team",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "About SSGA CAs | Leading Chartered Accountants Firm",
        description: "Learn about SSGA CAs - a premier Chartered Accountants firm delivering excellence in audit, tax, and advisory services.",
        images: ["/assets/images/logo/logo3.png"],
    },
}

export default function AboutPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="About SSGA CAs">
                <div>
                    {/*===== ABOUT STARTS=======*/}
                    <div className="about3-section-area section-padding5">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="about3-images1">
                                        <img src="/assets/images/sectionimg/about3-img1.png" alt="SSGA CAs Team" />
                                        <img src="/assets/images/elementor/elementor17.png" alt="" className="elementor-9 keyframe3" />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="about3-textarea1">
                                        <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">About SSGA CAs</span>
                                        <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20">Your Trusted Partner in Audit, Tax & Advisory</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ">SSGA CAs is a premier Chartered Accountants firm committed to delivering excellence in audit, taxation, corporate compliance, and business advisory services. With a team of experienced CAs, Company Secretaries, and CPAs, we serve clients across diverse industries with integrity, professionalism, and deep domain expertise.</p>
                                        <div className="counter3-area3">
                                            <div className="row">
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center margin-b20 margin-t32">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600">
                                                                <CounterUp count={15} />+
                                                            </h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Years of Experience</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center margin-b20 margin-t32">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600">
                                                                <CounterUp count={500} />+
                                                            </h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Clients Served</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600">
                                                                <CounterUp count={25} />+
                                                            </h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Professional Team</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600">
                                                                <CounterUp count={10} />+
                                                            </h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Industries Served</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <Link href="/contact" className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 margin-t32">
                                            Get in Touch
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*===== ABOUT END=======*/}
                    {/*===== MISSION & VALUES =======*/}
                    <div className="mission-area-starts section-padding5">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="missionimg">
                                        <img src="/assets/images/sectionimg/missionimg1.png" alt="SSGA CAs Mission" className="missionimg2" />
                                        <img src="/assets/images/elementor/elementor17.png" alt="" className="elementor-9 keyframe3" />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="missiontextarea">
                                        <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20">Our Mission</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b">To deliver exceptional professional services that empower businesses to achieve compliance, optimize tax efficiency, and drive sustainable growth through expert guidance and innovative solutions.</p>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b">We are dedicated to achieving favorable results for our clients. Whether it's a complex tax matter, audit engagement, or strategic advisory, we strive for excellence in all aspects of our work.</p>
                                        <ul>
                                            <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                                                <span>
                                                    <img src="/assets/images/icons/check1.png" alt="" />
                                                </span>
                                                Client-Focused Solutions and Results
                                            </li>
                                            <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                                                <span>
                                                    <img src="/assets/images/icons/check1.png" alt="" />
                                                </span>
                                                Integrity, Ethics & Professional Independence
                                            </li>
                                            <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                                                <span>
                                                    <img src="/assets/images/icons/check1.png" alt="" />
                                                </span>
                                                Technical Excellence with Practical Insights
                                            </li>
                                            <li className="font-ks font-16 lineh-16 weight-600 color-17">
                                                <span>
                                                    <img src="/assets/images/icons/check1.png" alt="" />
                                                </span>
                                                Long-Term Partnerships Built on Trust
                                            </li>
                                        </ul>
                                        <Link href="/services" className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 margin-t32">
                                            Explore Our Services
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*===== MISSION END=======*/}
                    {/*===== VISION & VALUES=======*/}
                    <div className="vission-section-area section-padding5" style={{ paddingTop: '60px', paddingBottom: '40px' }}>
                        <img src="/assets/images/elementor/elementor23.png" alt="" className="elementor24" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="vission-textarea">
                                        <h1 className="font-48 lineh-56 font-lora weight-600 color-29 margin-b20">Our Vision & Values</h1>
                                        <p className="font-16 lineh-26 weight-500 color-30 margin-b24">To be the most trusted and respected professional services firm in India, recognized for our unwavering commitment to client success, technical excellence, and ethical practice.</p>
                                        <div className="border7 margin-b20" />
                                        <div className="nav-section-area">
                                            <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                                                <li className="nav-item" role="presentation">
                                                    <button className="nav-link active nav-btn1" id="pills-home-tab" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-controls="pills-home" aria-selected="true">
                                                        Our Vision
                                                    </button>
                                                </li>
                                                <li className="nav-item" role="presentation">
                                                    <button className="nav-link nav-btn1" id="pills-profile-tab" data-bs-toggle="pill" data-bs-target="#pills-profile" type="button" role="tab" aria-controls="pills-profile" aria-selected="false">
                                                        Core Values
                                                    </button>
                                                </li>
                                                <li className="nav-item" role="presentation">
                                                    <button className="nav-link nav-btn1" id="pills-contact-tab" data-bs-toggle="pill" data-bs-target="#pills-contact" type="button" role="tab" aria-controls="pills-contact" aria-selected="false">
                                                        Why Choose SSGA CAs
                                                    </button>
                                                </li>
                                            </ul>
                                            <div className="tab-content" id="pills-tabContent">
                                                <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab" tabIndex={0}>
                                                    <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">
                                                        <span className="weight-700 color-29">Trusted Advisor:</span> To be the first choice for businesses seeking reliable, expert guidance across audit, tax, and advisory domains.
                                                    </p>
                                                    <p className="font-ks font-16 weight-500 lineh-26 color-30">
                                                        <span className="weight-700 color-29">Excellence Delivered:</span> Consistently exceeding client expectations through technical rigor, innovative thinking, and proactive service delivery.
                                                    </p>
                                                </div>
                                                <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab" tabIndex={0}>
                                                    <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">
                                                        <span className="weight-700 color-29">Integrity:</span> Uncompromising honesty, transparency, and ethical conduct in every engagement.
                                                    </p>
                                                    <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">
                                                        <span className="weight-700 color-29">Excellence:</span> Commitment to the highest standards of professional competence and service quality.
                                                    </p>
                                                    <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">
                                                        <span className="weight-700 color-29">Client-Centricity:</span> Deep understanding of client needs with tailored, practical solutions.
                                                    </p>
                                                    <p className="font-ks font-16 weight-500 lineh-26 color-30">
                                                        <span className="weight-700 color-29">Innovation:</span> Leveraging technology and modern methodologies to deliver superior outcomes.
                                                    </p>
                                                </div>
                                                <div className="tab-pane fade" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab" tabIndex={0}>
                                                    <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">
                                                        <span className="weight-700 color-29">Cross-Domain Expertise:</span> Integrated audit, tax, and advisory services under one roof.
                                                    </p>
                                                    <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">
                                                        <span className="weight-700 color-29">Proactive Approach:</span> Identifying opportunities and risks before they become issues.
                                                    </p>
                                                    <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">
                                                        <span className="weight-700 color-29">Global Perspective:</span> International tax and compliance expertise for cross-border operations.
                                                    </p>
                                                    <p className="font-ks font-16 weight-500 lineh-26 color-30">
                                                        <span className="weight-700 color-29">Technology-Driven:</span> Modern tools and platforms for efficient, transparent service delivery.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <Link href="/contact" className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 margin-t32">
                                            Partner with Us
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="vissionimages">
                                        <img src="/assets/images/sectionimg/vissionimg.png" alt="SSGA CAs Vision" />
                                        <img src="/assets/images/elementor/elementor17.png" alt="" className="elementor-23 keyframe3" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor23.png" alt="" className="elementor25" />
                    </div>
                    {/*===== VISION END=======*/}
                    {/*===== TEAM SECTION=======*/}
                    <div className="team1-section-area section-padding5" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="team-section-textarea text-center margin-b60">
                                        <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">Our Leadership</span>
                                        <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                                            Meet Our Expert Team
                                        </h1>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-lg-3 margin-b30 col-md-6">
                                    <div className="project-item-two">
                                        <div className="project-thumb-two">
                                            <img src="/assets/images/sectionimg/team1.png" alt="Partner" />
                                        </div>
                                        <div className="project-content-two">
                                            <ul>
                                                <li>
                                                    <Link href="#">
                                                        <i className="fa-brands fa-linkedin" />
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="team-pera text-center margin-t">
                                            <h1 className="font-lora font-24 lineh-24 color-29 weight-600 margin-b12">
                                                <Link href="/team" className="color-29">
                                                    [SSGA TO PROVIDE]
                                                </Link>
                                            </h1>
                                            <p className="font-16 lineh-16 weight-500 color-30 font-ks">Managing Partner</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 margin-b30 col-md-6">
                                    <div className="project-item-two">
                                        <div className="project-thumb-two">
                                            <img src="/assets/images/sectionimg/team2.png" alt="Partner" />
                                        </div>
                                        <div className="project-content-two">
                                            <ul>
                                                <li>
                                                    <Link href="#">
                                                        <i className="fa-brands fa-linkedin" />
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="team-pera text-center margin-t">
                                            <h1 className="font-lora font-24 lineh-24 color-29 weight-600 margin-b12">
                                                <Link href="/team" className="color-29">
                                                    [SSGA TO PROVIDE]
                                                </Link>
                                            </h1>
                                            <p className="font-16 lineh-16 weight-500 color-30 font-ks">Partner - Tax & Litigation</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 margin-b30 col-md-6">
                                    <div className="project-item-two">
                                        <div className="project-thumb-two">
                                            <img src="/assets/images/sectionimg/team3.png" alt="Partner" />
                                        </div>
                                        <div className="project-content-two">
                                            <ul>
                                                <li>
                                                    <Link href="#">
                                                        <i className="fa-brands fa-linkedin" />
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="team-pera text-center margin-t">
                                            <h1 className="font-lora font-24 lineh-24 color-29 weight-600 margin-b12">
                                                <Link href="/team" className="color-29">
                                                    [SSGA TO PROVIDE]
                                                </Link>
                                            </h1>
                                            <p className="font-16 lineh-16 weight-500 color-30 font-ks">Partner - Audit & Assurance</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 margin-b30 col-md-6">
                                    <div className="project-item-two">
                                        <div className="project-thumb-two">
                                            <img src="/assets/images/sectionimg/team1.png" alt="Partner" />
                                        </div>
                                        <div className="project-content-two">
                                            <ul>
                                                <li>
                                                    <Link href="#">
                                                        <i className="fa-brands fa-linkedin" />
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="team-pera text-center margin-t">
                                            <h1 className="font-lora font-24 lineh-24 color-29 weight-600 margin-b12">
                                                <Link href="/team" className="color-29">
                                                    [SSGA TO PROVIDE]
                                                </Link>
                                            </h1>
                                            <p className="font-16 lineh-16 weight-500 color-30 font-ks">Partner - International Tax</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*===== TEAM END=======*/}
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Ready to Work with a Trusted Advisor?</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Discover how SSGA CAs can help your business achieve compliance excellence, tax optimization, and sustainable growth. Schedule a consultation today.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">
                                            Schedule Consultation
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                        <Link href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">
                                            Contact Us
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors73" />
                    </div>
                    {/*===== CTA END=======*/}
                </div>
            </Layout>
        </>
    );
}