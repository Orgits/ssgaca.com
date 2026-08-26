import CounterUp from "@/components/elements/CounterUp";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

export const metadata = {
    title: "About SSGA CAs | Leading Chartered Accountants Firm",
    description: "Learn about SSGA CAs - a premier Chartered Accountants firm with 9+ years of experience, 500+ clients served, and a team of 25+ professionals delivering excellence in audit, tax, and advisory services.",
    keywords: ["About SSGA CAs", "Chartered Accountants Firm", "Audit Firm India", "Tax Advisory Firm", "CA Firm", "Professional Services"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgaca.com/about",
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
        images: ["/assets/images/logo/logo3.webp"],
    },
};

const teamMembers = [
    {
        name: "CA Sahil Goyal",
        role: "Partner – Taxation & Advisory",
        expertise: " Direct & Indirect Taxation, Tax Litigation, Transfer Pricing, Cross-Border Taxation",
        image: "/assets/images/team/CA-Sahil-Goel.webp",
        linkedin: "#",
    },
    {
        name: "CA Shanky Mangla",
        role: "Partner – Audit & Assurance",
        expertise: "Statutory Audit, Internal Audit, Tax Audit, Financial & Accounting Advisory",
        image: "/assets/images/team/CA-Shanky-Mangla-2.webp",
        linkedin: "#",
    },
    {
        name: "CA Sunny Garg",
        role: "Partner – Audit, Risk & Forensic",
        expertise: "Statutory Audit, Internal Audit, IND AS & IFRS, Forensic Accounting & Fraud Detection",
        image: "/assets/images/team/CA-Sunny-Garg.webp",
        linkedin: "#",
    },

];

const coreValues = [
    {
        icon: "/assets/images/icons/check1.webp",
        title: "Integrity",
        description: "Uncompromising honesty, transparency, and ethical conduct in every engagement we undertake.",
    },
    {
        icon: "/assets/images/icons/check1.webp",
        title: "Excellence",
        description: "Commitment to the highest standards of professional competence and service quality delivery.",
    },
    {
        icon: "/assets/images/icons/check1.webp",
        title: "Client-Centricity",
        description: "Deep understanding of client needs with tailored, practical solutions that drive real outcomes.",
    },
    {
        icon: "/assets/images/icons/check1.webp",
        title: "Innovation",
        description: "Leveraging technology and modern methodologies to deliver superior, efficient outcomes.",
    },
];

const differentiators = [
    {
        title: "Cross-Domain Expertise",
        description: "Integrated audit, tax, and advisory services under one roof for seamless, holistic solutions.",
    },
    {
        title: "Proactive Approach",
        description: "Identifying opportunities and risks before they become issues, not just reacting to them.",
    },
    {
        title: "Global Perspective",
        description: "International tax and compliance expertise for cross-border operations and expansions.",
    },
    {
        title: "Technology-Driven",
        description: "Modern tools and platforms for efficient, transparent, and collaborative service delivery.",
    },
];

export default function AboutPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="About SSGA CAs">
                <div>
                    {/*===== HERO / INTRO SECTION =====*/}
                    <div className="about3-section-area section-padding5">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6" data-aos="fade-right" data-aos-duration={1000}>
                                    <div className="about3-images1">
                                        <img src="/assets/images/sectionimg/about3-img1.webp" alt="SSGA CAs Team" className="img-fluid" />
                                        <img src="/assets/images/elementor/elementor17.webp" alt="" className="elementor-9 keyframe3" />
                                    </div>
                                </div>
                                <div className="col-lg-6" data-aos="fade-left" data-aos-duration={1000}>
                                    <div className="about3-textarea1">
                                        <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">About SSGA CAs</span>
                                        <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b24">Your Trusted Partner in Audit, Tax & Advisory</h1>
                                        <div className="margin-b24">
                                            <p className="font-ks font-16 lineh-28 weight-500 color-30 margin-b20">SSGA CAs is a premier Chartered Accountants firm committed to delivering excellence in audit, taxation, corporate compliance, and business advisory services. With a team of experienced CAs, Company Secretaries, and CPAs, we serve clients across diverse industries with integrity, professionalism, and deep domain expertise.</p>
                                            <p className="font-ks font-16 lineh-28 weight-500 color-30">Our approach combines technical excellence with practical business insights. We don't just ensure compliance—we help you identify opportunities, mitigate risks, and achieve your strategic objectives. From startups to established enterprises, from domestic operations to cross-border transactions, SSGA CAs is your trusted advisor at every stage of your business journey.</p>
                                        </div>
                                        <div className="counter3-area3 margin-b32">
                                            <div className="row g-3">
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center p-3">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600"><CounterUp count={9} />+</h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Years of Experience</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center p-3">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600"><CounterUp count={500} />+</h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Clients Served</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center p-3">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600"><CounterUp count={75} />+</h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Professional Team</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center p-3">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600"><CounterUp count={30} />+</h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Industries Served</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <Link href="/contact" className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 margin-t16 d-inline-flex align-items-center">
                                            Get in Touch
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*===== MISSION SECTION =====*/}
                    <div className="mission-area-starts section-padding5 bg-light-gray">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6 order-lg-2" data-aos="fade-left" data-aos-duration={1000}>
                                    <div className="missionimg">
                                        <img src="/assets/images/sectionimg/missionimg1.webp" alt="SSGA CAs Mission" className="missionimg2 img-fluid" />
                                        <img src="/assets/images/elementor/elementor17.webp" alt="" className="elementor-9 keyframe3" />
                                    </div>
                                </div>
                                <div className="col-lg-6 order-lg-1" data-aos="fade-right" data-aos-duration={1000}>
                                    <div className="missiontextarea">
                                        <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b20">Our Mission</span>
                                        <h1 className="font-lora font-44 lineh-52 weight-600 color-29 margin-b24">Empowering Businesses Through Expert Guidance</h1>
                                        <p className="font-ks font-16 lineh-28 weight-500 color-30 margin-b20">To deliver exceptional professional services that empower businesses to achieve compliance, optimize tax efficiency, and drive sustainable growth through expert guidance and innovative solutions.</p>
                                        <p className="font-ks font-16 lineh-28 weight-500 color-30 margin-b32">We are dedicated to achieving favorable results for our clients. Whether it's a complex tax matter, audit engagement, or strategic advisory, we strive for excellence in all aspects of our work.</p>
                                        
                                        <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">Core Values</span>
                                        
                                        <div className="row g-4 margin-b32">
                                            {coreValues.map((value, index) => (
                                                <div key={index} className="col-lg-6 col-md-6" data-aos="fade-up" data-aos-duration={800} data-aos-delay={index * 100}>
                                                    <div className="value-card h-100 p-4 border rounded-4 bg-white shadow-sm hover-shadow transition-all">
                                                        <div className="d-flex align-items-start gap-3">
                                                            <div className="value-icon flex-shrink-0 d-inline-flex align-items-center justify-content-center rounded-circle" style={{ width: '56px', height: '56px', backgroundColor: 'rgba(37, 99, 235, 0.1)' }}>
                                                                <i className="fa-solid fa-check text-primary" style={{ fontSize: '20px' }} />
                                                            </div>
                                                            <div>
                                                                <h3 className="font-lora font-20 lineh-28 weight-600 color-29 margin-b8">{value.title}</h3>
                                                                <p className="font-ks font-15 lineh-26 weight-400 color-30 margin-b0">{value.description}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        
                                        <Link href="/services" className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 d-inline-flex align-items-center margin-t8">
                                            Explore Our Services
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*===== VISION & VALUES SECTION =====*/}
                    <div className="vission-section-area section-padding5">
                        <img src="/assets/images/elementor/elementor23.webp" alt="" className="elementor24" />
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12 text-center margin-b60" data-aos="fade-up" data-aos-duration={800}>
                                    <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b20">Vision & Values</span>
                                    <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20">Guiding Principles That Define Us</h1>
                                    <p className="font-ks font-16 lineh-28 weight-500 color-30 mx-auto" style={{ maxWidth: '720px' }}>To be the most trusted and respected professional services firm in India, recognized for our unwavering commitment to client success, technical excellence, and ethical practice.</p>
                                </div>
                            </div>
                            <div className="row g-4 margin-b50">
                                {coreValues.map((value, index) => (
                                    <div key={index} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-duration={800} data-aos-delay={index * 100}>
                                        <div className="value-card h-100 p-4 text-center border rounded-4 bg-white shadow-sm hover-shadow transition-all">
                                            <div className="value-icon margin-b20 mx-auto d-inline-flex align-items-center justify-content-center rounded-circle" style={{ width: '72px', height: '72px', backgroundColor: 'rgba(37, 99, 235, 0.1)' }}>
                                                <i className="fa-solid fa-check text-primary" style={{ fontSize: '24px' }} />
                                            </div>
                                            <h3 className="font-lora font-22 lineh-30 weight-600 color-29 margin-b12">{value.title}</h3>
                                            <p className="font-ks font-15 lineh-26 weight-400 color-30">{value.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="border7 margin-b40 mx-auto" style={{ maxWidth: '200px' }} />
                            <div className="row g-4 margin-b40">
                                {differentiators.map((diff, index) => (
                                    <div key={index} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-duration={800} data-aos-delay={index * 100}>
                                        <div className="diff-card h-100 p-4 text-center border rounded-4 bg-white shadow-sm hover-shadow transition-all">
                                            <h3 className="font-lora font-20 lineh-28 weight-600 color-29 margin-b12">{diff.title}</h3>
                                            <p className="font-ks font-15 lineh-26 weight-400 color-30">{diff.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="text-center" data-aos="fade-up" data-aos-duration={800}>
                                <Link href="/contact" className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 d-inline-flex align-items-center justify-content-center">
                                    Partner with Us
                                    <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                </Link>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor23.webp" alt="" className="elementor25" />
                    </div>

                    {/*===== LEADERSHIP TEAM SECTION =====*/}

<div className="team1-section-area section-padding5 bg-light-gray">
    <div className="container">
        <div className="row">
            <div
                className="col-lg-12 text-center margin-b60"
                data-aos="fade-up"
                data-aos-duration={800}
            >
                <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b20">
                    Our Leadership
                </span>

                <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20">
                    Meet Our Expert Team
                </h1>

                <p
                    className="font-ks font-16 lineh-28 weight-500 color-30 mx-auto"
                    style={{ maxWidth: "720px" }}
                >
                    Our partners bring decades of combined experience across
                    audit, taxation, international tax, and corporate advisory.
                    Each leader is deeply committed to delivering exceptional
                    value and building lasting client relationships.
                </p>
            </div>
        </div>

        {/* Centered 3 Team Members */}
        <div
            className="row justify-content-center g-4"
            style={{ maxWidth: "1100px", margin: "0 auto" }}
        >
            {teamMembers.slice(0, 3).map((member, index) => (
                <div
                    key={member.name || index}
                    className="col-lg-4 col-md-6 col-sm-10"
                    data-aos="fade-up"
                    data-aos-duration={800}
                    data-aos-delay={index * 100}
                >
                    <div
                        className="project-item-two bg-white rounded-4 overflow-hidden shadow-sm hover-shadow-lg transition-all d-flex flex-column"
                        style={{
                            width: "100%",
                            maxWidth: "330px",
                            height: "100%",
                            margin: "0 auto",
                        }}
                    >
                        {/* Image */}
                        <div
                            className="project-thumb-two position-relative"
                            style={{
                                width: "100%",
                                flexShrink: 0,
                            }}
                        >
                            <div
                                style={{
                                    position: "relative",
                                    width: "100%",
                                    height: "330px",
                                    overflow: "hidden",
                                }}
                            >
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="img-fluid"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        objectPosition: "center top",
                                        display: "block",
                                    }}
                                />
                            </div>

                            {/* LinkedIn Overlay */}
                            <div
                                className="project-content-two position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-primary-opacity opacity-0 hover-opacity-100 transition-all"
                                style={{
                                    top: 0,
                                    left: 0,
                                    width: "100%",
                                    height: "100%",
                                }}
                            >
                                <ul className="d-flex gap-3 justify-content-center">
                                    <li>
                                        <a
                                            href={member.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="d-flex align-items-center justify-content-center rounded-circle bg-white text-primary"
                                            style={{
                                                width: "40px",
                                                height: "40px",
                                            }}
                                        >
                                            <i className="fa-brands fa-linkedin-in" />
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Content */}
                        <div
                            className="team-pera text-center d-flex flex-column"
                            style={{
                                padding: "22px 18px 24px",
                                flex: 1,
                            }}
                        >
                            <h3
                                className="font-lora font-22 lineh-28 color-29 weight-600"
                                style={{ marginBottom: "5px" }}
                            >
                                {member.name}
                            </h3>

                            <p
                                className="font-ks font-15 lineh-24 weight-500 color-29"
                                style={{ marginBottom: "8px" }}
                            >
                                {member.role}
                            </p>

                            <p
                                className="font-ks font-14 lineh-22 weight-400 color-30"
                                style={{ marginBottom: 0 }}
                            >
                                {member.expertise}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
</div>
                    {/*  */}
                    
                    
                    
                    {/*===== APPROACH / METHODOLOGY SECTION =====*/}
                    <div className="approach-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12 text-center margin-b60" data-aos="fade-up" data-aos-duration={800}>
                                    <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b20">Our Approach</span>
                                    <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20">A Structured Process for Consistent Excellence</h1>
                                    <p className="font-ks font-16 lineh-28 weight-500 color-30 mx-auto" style={{ maxWidth: '720px' }}>We follow a disciplined four-step methodology that ensures every engagement delivers measurable value and actionable insights.</p>
                                </div>
                            </div>
                            <div className="row g-4">
                                <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-duration={800} data-aos-delay={0}>
                                    <div className="approach-card h-100 border rounded-4 bg-white shadow-sm position-relative text-center" style={{ padding: '80px 16px 16px 16px' }}>
                                        <div className="approach-number position-absolute top-0 start-50 translate-middle-x" style={{ top: '16px' }}>
                                            <span className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white font-lora font-32 weight-700" style={{ width: '64px', height: '64px' }}>01</span>
                                        </div>
                                        <div>
                                            <h3 className="font-lora font-22 lineh-30 weight-600 color-29 margin-b16">Discovery & Understanding</h3>
                                            <p className="font-ks font-15 lineh-26 weight-400 color-30">We invest time to deeply understand your business, challenges, objectives, and regulatory landscape before proposing solutions.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-duration={800} data-aos-delay={100}>
                                    <div className="approach-card h-100 border rounded-4 bg-white shadow-sm position-relative text-center" style={{ padding: '80px 16px 16px 16px' }}>
                                        <div className="approach-number position-absolute top-0 start-50 translate-middle-x" style={{ top: '16px' }}>
                                            <span className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white font-lora font-32 weight-700" style={{ width: '64px', height: '64px' }}>02</span>
                                        </div>
                                        <div>
                                            <h3 className="font-lora font-22 lineh-30 weight-600 color-29 margin-b16">Strategic Planning</h3>
                                            <p className="font-ks font-15 lineh-26 weight-400 color-30">We develop tailored strategies aligned with your goals, leveraging cross-domain expertise to create comprehensive, actionable roadmaps.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-duration={800} data-aos-delay={200}>
                                    <div className="approach-card h-100 border rounded-4 bg-white shadow-sm position-relative text-center" style={{ padding: '80px 16px 16px 16px' }}>
                                        <div className="approach-number position-absolute top-0 start-50 translate-middle-x" style={{ top: '16px' }}>
                                            <span className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white font-lora font-32 weight-700" style={{ width: '64px', height: '64px' }}>03</span>
                                        </div>
                                        <div>
                                            <h3 className="font-lora font-22 lineh-30 weight-600 color-29 margin-b16">Execution & Delivery</h3>
                                            <p className="font-ks font-15 lineh-26 weight-400 color-30">Our experienced professionals execute with precision, maintaining transparent communication and rigorous quality control throughout.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                    <div className="approach-card h-100 border rounded-4 bg-white shadow-sm position-relative text-center" style={{ padding: '80px 16px 16px 16px' }}>
                                        <div className="approach-number position-absolute top-0 start-50 translate-middle-x" style={{ top: '16px' }}>
                                            <span className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white font-lora font-32 weight-700" style={{ width: '64px', height: '64px' }}>04</span>
                                        </div>
                                        <div>
                                            <h3 className="font-lora font-22 lineh-30 weight-600 color-29 margin-b16">Ongoing Support</h3>
                                            <p className="font-ks font-15 lineh-26 weight-400 color-30">We remain engaged post-delivery, providing continuous advisory, monitoring regulatory changes, and adapting strategies as your business evolves.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*===== CTA SECTION =====*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-7" data-aos="fade-right" data-aos-duration={1000}>
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b24">Ready to Work with a Trusted Advisor?</h1>
                                        <p className="font-ks font-16 lineh-28 weight-500 color-30">Discover how SSGA CAs can help your business achieve compliance excellence, tax optimization, and sustainable growth. Schedule a no-obligation consultation with our partners today.</p>
                                    </div>
                                </div>
                                <div className="col-lg-5 text-lg-end" data-aos="fade-left" data-aos-duration={1000}>
                                    <div className="cta5-btn5-sexction d-flex flex-column flex-lg-row gap-3 justify-content-lg-end">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center">
                                            Schedule Consultation
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </Link>
                                        <Link href="tel:+919953856288" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center">
                                            Call Us Now
                                            <span className="ms-2"><i className="fa-solid fa-phone" /></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors73" />
                    </div>
                </div>
            </Layout>
        </>
    );
}