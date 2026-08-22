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
                                <SwiperSlide className="testimonial-autor-area">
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
                                    <p className="font-outfit font-18 lineh-28 weight-400 color-17 margin-b24 margin-t">"SSGA CAs has been instrumental in streamlining our tax compliance and audit processes. Their team's deep expertise and proactive approach have saved us significant time and resources."</p>
                                    <div className="border-4 margin-b24" />
                                    <div className="mans-author">
                                        <div className="mans">
                                            <img src="/assets/images/sectionimg/testomonial1.png" alt="Client" />
                                        </div>
                                        <div className="names-text">
                                            <h1 className="font-16 font-outfit lineh-16 color-17 weight-600 margin-b11">Manufacturing Client</h1>
                                            <p className="font-14 weight-400 color-15 font-outfit ">[SSGA TO PROVIDE]</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="testimonial-autor-area">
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
                                    <p className="font-outfit font-18 lineh-28 weight-400 color-17 margin-b24 margin-t">"The international taxation advisory from SSGA CAs helped us structure our cross-border operations efficiently. Their knowledge of DTAA and transfer pricing is exceptional."</p>
                                    <div className="border-4 margin-b24" />
                                    <div className="mans-author">
                                        <div className="mans">
                                            <img src="/assets/images/sectionimg/testimonial2.png" alt="Client" />
                                        </div>
                                        <div className="names-text">
                                            <h1 className="font-16 font-outfit lineh-16 color-17 weight-600 margin-b11">Technology Client</h1>
                                            <p className="font-14 weight-400 color-15 font-outfit ">[SSGA TO PROVIDE]</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="testimonial-autor-area">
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
                                    <p className="font-outfit font-18 lineh-28 weight-400 color-17 margin-b24 margin-t">"Their NRI tax services made our expatriate compliance seamless. Quick turnaround, accurate filings, and excellent communication throughout the process."</p>
                                    <div className="border-4 margin-b24" />
                                    <div className="mans-author">
                                        <div className="mans">
                                            <img src="/assets/images/sectionimg/testimonial3.png" alt="Client" />
                                        </div>
                                        <div className="names-text">
                                            <h1 className="font-16 font-outfit lineh-16 color-17 weight-600 margin-b11">NRI Client</h1>
                                            <p className="font-14 weight-400 color-15 font-outfit ">[SSGA TO PROVIDE]</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="testimonial-autor-area">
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
                                    <p className="font-outfit font-18 lineh-28 weight-400 color-17 margin-b24 margin-t">"SSGA CAs handled our GST litigation matters with remarkable expertise. Their representation before authorities was professional and effective."</p>
                                    <div className="border-4 margin-b24" />
                                    <div className="mans-author">
                                        <div className="mans">
                                            <img src="/assets/images/sectionimg/testomonial1.png" alt="Client" />
                                        </div>
                                        <div className="names-text">
                                            <h1 className="font-16 font-outfit lineh-16 color-17 weight-600 margin-b11">Trading Client</h1>
                                            <p className="font-14 weight-400 color-15 font-outfit ">[SSGA TO PROVIDE]</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="testimonial-autor-area">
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
                                    <p className="font-outfit font-18 lineh-28 weight-400 color-17 margin-b24 margin-t">"The Virtual CFO service has transformed our financial management. We now have strategic financial insights without the cost of a full-time CFO."</p>
                                    <div className="border-4 margin-b24" />
                                    <div className="mans-author">
                                        <div className="mans">
                                            <img src="/assets/images/sectionimg/testimonial2.png" alt="Client" />
                                        </div>
                                        <div className="names-text">
                                            <h1 className="font-16 font-outfit lineh-16 color-17 weight-600 margin-b11">Startup Founder</h1>
                                            <p className="font-14 weight-400 color-15 font-outfit ">[SSGA TO PROVIDE]</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                </div>
                <img src="/assets/images/elementor/elementor11.png" alt="" className="elementor-11" />
            </div>
        </>
    )
}