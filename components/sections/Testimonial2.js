'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 3,
    spaceBetween: 30,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    loop: true,

    // Navigation
    navigation: {
        nextEl: '.h1n',
        prevEl: '.h1p',
    },

    // Pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    }
}

const testimonials = [
    {
        name: "Rajiv Mehta",
        role: "Business Owner",
        text: "\"SSGA & Co. has been extremely reliable in handling our taxation and compliance requirements. Their team provides clear, practical advice and is always proactive in addressing potential issues.\"",
        image: "/assets/images/sectionimg/testomonial1.png"
    },
    {
        name: "Ankit Sharma",
        role: "Managing Director",
        text: "\"We have had an excellent experience with SSGA & Co. Their understanding of taxation, audit, and business requirements makes them a trusted partner for our organization.\"",
        image: "/assets/images/sectionimg/testimonial2.png"
    },
    {
        name: "Neha Agarwal",
        role: "Founder & Director",
        text: "\"The team at SSGA & Co. combines professional expertise with a very client-focused approach. They take the time to understand our business and provide solutions that are both practical and effective.\"",
        image: "/assets/images/sectionimg/testimonial3.png"
    },
    {
        name: "Vikram Malhotra",
        role: "CEO",
        text: "\"SSGA & Co. has supported us with audit and financial advisory services with exceptional professionalism. Their attention to detail and timely communication have made the entire process seamless.\"",
        image: "/assets/images/sectionimg/testomonial1.png"
    },
    {
        name: "Rohan Gupta",
        role: "Entrepreneur",
        text: "\"Working with SSGA & Co. has given us confidence in our financial and compliance matters. Their expertise and proactive approach have been valuable in helping us make better business decisions.\"",
        image: "/assets/images/sectionimg/testimonial2.png"
    }
];

export default function Testimonial2() {
    return (
        <>
            <div className="testimonial2-scetion-area section-padding5">
                <img src="/assets/images/elementor/elementor8.png" alt="" className="elementor-5 aniamtion-key-1" />
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12" data-aos="fade-down" data-aos-duration={800}>
                            <div className="testimonial2-header text-center margin-b60">
                                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">Client Testimonials</span>
                                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">What Our Clients Say</h1>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12" data-aos="fade-down" data-aos-duration={1200}>
                            <Swiper {...swiperOptions} className="testomonial2-carousel-area owl-carousel">
                                {testimonials.map((testimonial, index) => (
                                    <SwiperSlide key={index} className="testimonial-autor-area">
                                        <div className="qutio1 margin-b">
                                            <img src="/assets/images/icons/quito1.svg" alt="" />
                                        </div>
                                        <div className="star-list">
                                            <ul>
                                                <li><span className="color-24"><i className="fa-solid fa-star" /></span></li>
                                                <li><span className="color-24"><i className="fa-solid fa-star" /></span></li>
                                                <li><span className="color-24"><i className="fa-solid fa-star" /></span></li>
                                                <li><span className="color-24"><i className="fa-solid fa-star" /></span></li>
                                                <li><span className="color-24"><i className="fa-solid fa-star" /></span></li>
                                            </ul>
                                        </div>
                                        <p className="font-outfit font-18 lineh-28 weight-400 color-17 margin-b24 margin-t">{testimonial.text}</p>
                                        <div className="border-4 margin-b24" />
                                        <div className="mans-author">
                                            <div className="mans">
                                                <img src={testimonial.image} alt="Client" />
                                            </div>
                                            <div className="names-text">
                                                <h1 className="font-16 font-outfit lineh-16 color-17 weight-600 margin-b11">{testimonial.name}</h1>
                                                <p className="font-14 weight-400 color-15 font-outfit ">{testimonial.role}</p>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
                <img src="/assets/images/elementor/elementor11.png" alt="" className="elementor-11" />
            </div>
        </>
    )
}