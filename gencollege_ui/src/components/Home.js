import "../App.css";
import Navbar from "./Navbar";

import cinematography from "../images/cinematography.png";

import Ai_card_img from "../images/Ai_card_img.png";

import AOS from 'aos';
import 'aos/dist/aos.css';

import { useEffect, useState } from 'react';
import { Link, NavLink } from "react-router-dom";


import genlogo from "../images/GEN_SKILL_COLLEGE_LOGO.png";

function Home() {

    useEffect(() => {
        AOS.init({
            duration: 1000,   // animation speed
            once: true        // animate only once
        });
    }, []);

    const partner_logos = [
        { id: 1, src: genlogo, alt: 'GEN Skill College' },
        { id: 2, src: genlogo, alt: 'GEN Skill College' },
        { id: 3, src: genlogo, alt: 'GEN Skill College' },
    ];

    const repeatedLogos = [...partner_logos, ...partner_logos, ...partner_logos, ...partner_logos, ...partner_logos, ...partner_logos];

    const [showVideo, setShowVideo] = useState(false);

    return(
    <div>
        <Navbar/>

        <div className="container-fluid">
            <div className="row">
                <div className="col">                    

                    <div id="myCarousel"
                        className="carousel slide"
                        data-bs-ride="carousel"
                        data-bs-interval="3000"
                        data-bs-pause="false"
                        data-bs-wrap="true">

                        <div className="carousel-inner">

                            <div className="carousel-item active">
                                <div className="carousel-slide-content container-fluid py-5">
                                    <div className="row align-items-center px-md-5 px-3" id="carousel-content">
                                        <div className="col-md-8 slide-text mb-4 mb-md-0 floating-txt" data-aos="fade-right">
                                            <h3 className="bg-text">Build a Future-Ready Career in</h3>
                                            <h2 className="display-3 carousel-head">AI FILMMAKING<br />
                                                <span className="fs-2">& DIGITAL MEDIA PRODUCTION</span>
                                            </h2>
                                            <p className="carousel-txt">B.Voc 3-Year<br />Degree Program</p>
                                            <div className="btn-group-row">
                                                <NavLink to="/" className="join-btn">Join Now</NavLink>
                                                <NavLink to="/" className="more-btn">Learn more</NavLink>
                                            </div>
                                        </div>
                                        <div className="col-md-4 slide-img" data-aos="fade-left">
                                            <img src={cinematography} className="img-fluid floating-img" alt="Slide 1" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="carousel-item">
                                <div className="carousel-slide-content container-fluid py-5">
                                    <div className="row align-items-center px-md-5 px-3">
                                        <div className="col-md-8 slide-text mb-4 mb-md-0 floating-txt" data-aos="fade-right">
                                            <h3 className="bg-text">Build a Future-Ready Career in</h3>
                                            <h2 className="display-3 carousel-head">AI FILMMAKING<br />
                                                <span className="fs-2">& DIGITAL MEDIA PRODUCTION</span>
                                            </h2>
                                            <p className="carousel-txt">B.Voc 3-Year<br />Degree Program</p>
                                            <div className="btn-group-row">
                                                <NavLink to="/" className="join-btn">Join Now</NavLink>
                                                <NavLink to="/" className="more-btn">Learn more</NavLink>
                                            </div>
                                        </div>
                                        <div className="col-md-4 slide-img" data-aos="fade-left">
                                            <img src={cinematography} className="img-fluid floating-img" alt="Slide 1" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
        </div>

        {/* ----------------------------------------------------------------- Course Section -----------------------------------------------------------------*/}
        
        <div className="container">
            <div className="row mt-5">
                <div className="col text-center" data-aos="fade-up">
                    <h1 className="tw-bold">The Courses</h1>
                        <p className="out-text">From BVoc degrees to professional diplomas, certificates, and micro-credentials, Transorze gives
                            you flexible routes to build expertise and turn it into a career.</p>
                </div>
            </div>

            <div className="row mt-2 row-cols-1 row-cols-md-3 g-4">

                <div className="col" data-aos="zoom-in" data-aos-delay="100">
                        <div className="card h-100">
                            <img src={Ai_card_img} className="card-img-top img-fluid" alt="card_dummy_image" />
                            <div className="card-body">
                                <h5 className="card-title">Lorem Ipsum</h5>
                                <p className="card-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy. </p>                                    
                                <Link href="#" className="btn btn-end btn-more-datails">More Datails<i className="bi bi-arrow-right"></i></Link>
                            </div>
                        </div>
                </div>

                <div className="col" data-aos="zoom-in" data-aos-delay="100">
                        <div className="card h-100">
                            <img src={Ai_card_img} className="card-img-top img-fluid" alt="card_dummy_image" />
                            <div className="card-body">
                                <h5 className="card-title">Lorem Ipsum</h5>
                                <p className="card-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy. </p>                                    
                                <Link href="#" className="btn btn-end btn-more-datails">More Datails<i className="bi bi-arrow-right"></i></Link>
                            </div>
                        </div>
                </div>

                <div className="col" data-aos="zoom-in" data-aos-delay="100">
                        <div className="card h-100">
                            <img src={Ai_card_img} className="card-img-top img-fluid" alt="card_dummy_image" />
                            <div className="card-body">
                                <h5 className="card-title">Lorem Ipsum</h5>
                                <p className="card-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy. </p>                                    
                                <Link href="#" className="btn btn-end btn-more-datails">More Datails<i className="bi bi-arrow-right"></i></Link>
                            </div>
                        </div>
                </div>

                <div className="col" data-aos="zoom-in" data-aos-delay="100">
                        <div className="card h-100">
                            <img src={Ai_card_img} className="card-img-top img-fluid" alt="card_dummy_image" />
                            <div className="card-body">
                                <h5 className="card-title">Lorem Ipsum</h5>
                                <p className="card-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy. </p>                                    
                                <Link href="#" className="btn btn-end btn-more-datails">More Datails<i className="bi bi-arrow-right"></i></Link>
                            </div>
                        </div>
                </div>

                <div className="col" data-aos="zoom-in" data-aos-delay="100">
                        <div className="card h-100">
                            <img src={Ai_card_img} className="card-img-top img-fluid" alt="card_dummy_image" />
                            <div className="card-body">
                                <h5 className="card-title">Lorem Ipsum</h5>
                                <p className="card-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy. </p>                                    
                                <Link href="#" className="btn btn-end btn-more-datails">More Datails<i className="bi bi-arrow-right"></i></Link>
                            </div>
                        </div>
                </div>

                <div className="col" data-aos="zoom-in" data-aos-delay="100">
                        <div className="card h-100">
                            <img src={Ai_card_img} className="card-img-top img-fluid" alt="card_dummy_image" />
                            <div className="card-body">
                                <h5 className="card-title">Lorem Ipsum</h5>
                                <p className="card-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy. </p>                                    
                                <Link href="#" className="btn btn-end btn-more-datails">More Datails<i className="bi bi-arrow-right"></i></Link>
                            </div>
                        </div>
                </div>


                    </div>
                </div>
            </div>


        {/* ----------------------------------------------------------------- partners Section -----------------------------------------------------------------*/}       
        
        <div className="container-fluid py-5 mt-5 partners">
            
            <div className="row">

                <div className="col text-center" data-aos="fade-up">
                    <h1 className="tw-bold">Professional Collaboration Partners</h1>
                </div>

            </div>

            <div className="row">
                <div className="col">

                   <div className="marquee-wrapper" data-aos="zoom-in">
                        <div className="marquee-track">

                            {/* First copy */}
                            {repeatedLogos.map((logo, index) => (
                            <div className="logo-card" key={index}>
                                <img src={logo.src} alt={logo.alt} className="logo-img" />
                            </div>
                            ))}

                            {/* Duplicate for seamless loop */}
                            {repeatedLogos.map((logo, index) => (
                            <div className="logo-card" key={`copy-${index}`}>
                                <img src={logo.src} alt={logo.alt} className="logo-img" />
                            </div>
                            ))}

                        </div>
                    </div>

                </div>
            </div>

        </div>

        
        {/* ----------------------------------------------------------------- Course Section -----------------------------------------------------------------*/}
        
        <div className="container py-5 mt-5">
            
            <div className="row">

                <div className="col text-center" data-aos="fade-up">
                    <h1 className="tw-bold">Not Just a College… A Launchpad for Your Future</h1>
                    <p className="out-text mt-2">From BVoc degrees to professional diplomas, certificates, and micro-credentials, Transorze gives
                        you flexible routes to build expertise and turn it into a career.</p>
                </div>

            </div>
            
            <div className="row mt-5">
                <div className="col">
                
                <div className="youtube" data-aos="fade-up">

                {!showVideo ? (
                    <div className="ratio ratio-16x9 position-relative" style={{ cursor: "pointer" }} onClick={() => setShowVideo(true)}>
                    <img src={Ai_card_img} alt="thumbnail" className="w-100 h-100 rounded-3" style={{ objectFit: "cover" }} />
                    <div className="position-absolute top-50 start-50 translate-middle bg-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: "60px", height: "60px" }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#111" style={{ marginLeft: "3px" }}>
                        <polygon points="5,3 19,12 5,21" />
                        </svg>
                    </div>
                    </div>
                ) : (
                    <div className="ratio ratio-16x9">
                    <iframe
                        src="https://www.youtube-nocookie.com/embed/4y9q55FRpS4?si=UKqcsXJ4lJgMGEnZ&autoplay=1&modestbranding=1&rel=0"
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                    </div>
                )}

                </div>  

                </div>
            </div>
        </div>




    </div>
    )
}

export default Home;