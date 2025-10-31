"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Newsletter from "@/components/sections/home1/Newsletter";
import AnimatedTitle from "@/components/elements/AnimatedTitle";
export default function Faq_Page() {

    const [activeIndex, setActiveIndex] = useState<number | null>(1);
    
    const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="FAQ&apos;s">
            <section className="faq-two faq-page">
                <div className="container">
                    <div className="section-title text-center sec-title-animation animation-style1">
                        <div className="section-title__tagline-box">
                            <div className="section-title__tagline-shape-1"></div>
                            <span className="section-title__tagline">FAQS</span>
                            <div className="section-title__tagline-shape-2"></div>
                        </div>
                        <AnimatedTitle>
                        <h2 className="section-title__title title-animation">Get answers to the most common<br /> questions about
                            our products, services,<br /> and policies.
                        </h2>
                        </AnimatedTitle>
                    </div>
                    <div className="faq-two__right">
                        <div className="accrodion-grp faq-one-accrodion" data-grp-name="faq-one-accrodion">
                            <div
                                className={`accrodion ${activeIndex === 0 ? "active" : ""}`}
                                >
                                <div
                                    className="accrodion-title"
                                    onClick={() => toggleAccordion(0)}
                                >
                                    <h4>What services does your IT consultancy agency provide?</h4>
                                </div>
                                <div
                                    className="accrodion-content"
                                    style={{
                                    maxHeight: activeIndex === 0 ? "500px" : "0px",
                                    overflow: "hidden",
                                    opacity: activeIndex === 0 ? 1 : 0,
                                    }}
                                >
                                    <div className="inner">
                                        <p className="accrodion-content__text-1">We offer a wide range of IT consulting
                                            services, including software
                                            development, cloud computing solutions, cybersecurity, IT infrastructure
                                            management, and digital transformation strategies tailored to your
                                            business needs.</p>
                                        <p className="accrodion-content__text-2">Our IT consulting services help
                                            businesses improve efficiency, enhance
                                            security, reduce operational costs, and stay ahead of technology trends.
                                            We provide expert guidance to optimize your IT infrastructure and
                                            implement innovative solutions.</p>
                                    </div>
                                </div>
                            </div>

                            <div
                                className={`accrodion ${activeIndex === 1 ? "active" : ""}`}
                                >
                                <div
                                    className="accrodion-title"
                                    onClick={() => toggleAccordion(1)}
                                >
                                    <h4>How can IT consulting benefit my business?</h4>
                                </div>
                                <div
                                    className="accrodion-content"
                                    style={{
                                    maxHeight: activeIndex === 1 ? "500px" : "0px",
                                    overflow: "hidden",
                                    opacity: activeIndex === 1 ? 1 : 0,
                                    }}
                                >
                                    <div className="inner">
                                        <p className="accrodion-content__text-1">We offer a wide range of IT consulting
                                            services, including software
                                            development, cloud computing solutions, cybersecurity, IT infrastructure
                                            management, and digital transformation strategies tailored to your
                                            business needs.</p>
                                        <p className="accrodion-content__text-2">Our IT consulting services help
                                            businesses improve efficiency, enhance
                                            security, reduce operational costs, and stay ahead of technology trends.
                                            We provide expert guidance to optimize your IT infrastructure and
                                            implement innovative solutions.</p>
                                    </div>
                                </div>
                            </div>

                            <div
                                className={`accrodion ${activeIndex === 2 ? "active" : ""}`}
                                >
                                <div
                                    className="accrodion-title"
                                    onClick={() => toggleAccordion(2)}
                                >
                                    <h4>Do you offer customized IT solutions?</h4>
                                </div>
                                <div
                                    className="accrodion-content"
                                    style={{
                                    maxHeight: activeIndex === 2 ? "500px" : "0px",
                                    overflow: "hidden",
                                    opacity: activeIndex === 2 ? 1 : 0,
                                    }}
                                >
                                    <div className="inner">
                                        <p className="accrodion-content__text-1">We offer a wide range of IT consulting
                                            services, including software
                                            development, cloud computing solutions, cybersecurity, IT infrastructure
                                            management, and digital transformation strategies tailored to your
                                            business needs.</p>
                                        <p className="accrodion-content__text-2">Our IT consulting services help
                                            businesses improve efficiency, enhance
                                            security, reduce operational costs, and stay ahead of technology trends.
                                            We provide expert guidance to optimize your IT infrastructure and
                                            implement innovative solutions.</p>
                                    </div>
                                </div>
                            </div>

                            <div
                                className={`accrodion ${activeIndex === 3 ? "active" : ""}`}
                                >
                                <div
                                    className="accrodion-title"
                                    onClick={() => toggleAccordion(3)}
                                >
                                    <h4>How do you ensure data security and compliance?</h4>
                                </div>
                                <div
                                    className="accrodion-content"
                                    style={{
                                    maxHeight: activeIndex === 3 ? "500px" : "0px",
                                    overflow: "hidden",
                                    opacity: activeIndex === 3 ? 1 : 0,
                                    }}
                                >
                                    <div className="inner">
                                        <p className="accrodion-content__text-1">We offer a wide range of IT consulting
                                            services, including software
                                            development, cloud computing solutions, cybersecurity, IT infrastructure
                                            management, and digital transformation strategies tailored to your
                                            business needs.</p>
                                        <p className="accrodion-content__text-2">Our IT consulting services help
                                            businesses improve efficiency, enhance
                                            security, reduce operational costs, and stay ahead of technology trends.
                                            We provide expert guidance to optimize your IT infrastructure and
                                            implement innovative solutions.</p>
                                    </div>
                                </div>
                            </div>

                            <div
                                className={`accrodion ${activeIndex === 4 ? "active" : ""}`}
                                >
                                <div
                                    className="accrodion-title"
                                    onClick={() => toggleAccordion(4)}
                                >
                                    <h4>What IT services do you provide?</h4>
                                </div>
                                <div
                                    className="accrodion-content"
                                    style={{
                                    maxHeight: activeIndex === 4 ? "500px" : "0px",
                                    overflow: "hidden",
                                    opacity: activeIndex === 4 ? 1 : 0,
                                    }}
                                >
                                    <div className="inner">
                                        <p className="accrodion-content__text-1">We offer a wide range of IT consulting
                                            services, including software
                                            development, cloud computing solutions, cybersecurity, IT infrastructure
                                            management, and digital transformation strategies tailored to your
                                            business needs.</p>
                                        <p className="accrodion-content__text-2">Our IT consulting services help
                                            businesses improve efficiency, enhance
                                            security, reduce operational costs, and stay ahead of technology trends.
                                            We provide expert guidance to optimize your IT infrastructure and
                                            implement innovative solutions.</p>
                                    </div>
                                </div>
                            </div>

                            <div
                                className={`accrodion ${activeIndex === 5 ? "active" : ""}`}
                                >
                                <div
                                    className="accrodion-title"
                                    onClick={() => toggleAccordion(5)}
                                >
                                    <h4>How do I get started with your IT solutions?</h4>
                                </div>
                                <div
                                    className="accrodion-content"
                                    style={{
                                    maxHeight: activeIndex === 5 ? "500px" : "0px",
                                    overflow: "hidden",
                                    opacity: activeIndex === 5 ? 1 : 0,
                                    }}
                                >
                                    <div className="inner">
                                        <p className="accrodion-content__text-1">We offer a wide range of IT consulting
                                            services, including software
                                            development, cloud computing solutions, cybersecurity, IT infrastructure
                                            management, and digital transformation strategies tailored to your
                                            business needs.</p>
                                        <p className="accrodion-content__text-2">Our IT consulting services help
                                            businesses improve efficiency, enhance
                                            security, reduce operational costs, and stay ahead of technology trends.
                                            We provide expert guidance to optimize your IT infrastructure and
                                            implement innovative solutions.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="cta-two">
                <div className="cta-two__bg-color">
                    <div className="cta-two__shape-1 img-bounce">
                        <Image src="/assets/images/shapes/cta-two-shape-1.png" alt="Shape" width={174} height={392} priority />
                    </div>
                    <div className="cta-two__shape-2 float-bob-y">
                        <Image src="/assets/images/shapes/cta-two-shape-2.png" alt="Shape" width={207} height={393} priority />
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-xl-7 col-lg-7">
                            <div className="cta-two__left">
                                <div className="section-title text-left sec-title-animation animation-style2">
                                    <div className="section-title__tagline-box">
                                        <div className="section-title__tagline-shape-1"></div>
                                        <span className="section-title__tagline">Get In Touch</span>
                                        <div className="section-title__tagline-shape-2"></div>
                                    </div>
                                    <h2 className="section-title__title title-animation">If you have any questions,<br /> please
                                        contact us.
                                    </h2>
                                </div>
                                <div className="cta-two__btn-box">
                                    <Link href="/contact" className="thm-btn">Get in Touch<span
                                            className="icon-right-arrow"></span></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-5 col-lg-5">
                            <div className="cta-two__right wow slideInRight" data-wow-delay="100ms" data-wow-duration="2500ms">
                                <h3 className="cta-two__title">Quick Support </h3>
                                <p className="cta-two__text">Get Instant and Reliable Support Anytime, Anywhere with Ease</p>
                                <ul className="cta-two__list list-unstyled">
                                    <li>
                                        <div className="icon">
                                            <span className="icon-mail"></span>
                                        </div>
                                        <div className="content">
                                            <h4>Email Us</h4>
                                            <p><Link href="mailto:info@domain.com">info@domain.com</Link></p>
                                            <p><Link href="mailto:support@domain.com">support@domain.com</Link></p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="icon-phone-call"></span>
                                        </div>
                                        <div className="content">
                                            <h4>Contact</h4>
                                            <p>Tel: <Link href="tel:1200456789000">+12 (00) 456 7890 00</Link></p>
                                            <p>Mob: <Link href="tel:9900567780">+99 (00) 567 780</Link></p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Newsletter/>
        </Layout>
    )
}
