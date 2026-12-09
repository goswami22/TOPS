import React, { useEffect, useRef } from 'react'
import $ from 'jquery'
import p1 from '../../assets/image/p1.avif'
import p2 from '../../assets/image/p-2.avif'

function Singleproduct() {
    const sliderRef = useRef(null)

    useEffect(() => {
        const $slider = $(sliderRef.current)
        if (!$slider.length) return

        $slider.owlCarousel({
            loop: false,
            margin: 10,
            nav: true,
            dots: false,
            responsive: {
                0: { items: 1 },
                600: { items: 3 },
                991: { items: 4 },
                1200: { items: 5 },
            },
        })

        return () => {
            if ($slider.data('owl.carousel')) {
                $slider.owlCarousel('destroy')
            }
        }
    }, [])

    return (
        <div>
            <section className="single-product">
                <div className="container">
                    <section className="section-header">hand tools</section>
                    <div ref={sliderRef} className="single-product-slider owl-carousel owl-theme">
                        <div className="item">
                            <div className="card">
                                <div className="image-box">
                                    <img src={p1} alt="product image" className="top-image img-fluid" />
                                    <img src={p2} alt="product image" className="bottom-image " />
                                    <span className="discount-tag">-38%</span>
                                </div>
                                <div className="product-detail">
                                    <div className="review">
                                        <ul>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                        </ul>
                                    </div>
                                    <p className="product-title"><a href="#">simple product</a></p>
                                    <div className="price-box">
                                        <span className="current-price">$220.00</span>
                                    </div>
                                    <div className="cart-area">
                                        <a href="#"><i className="fa-solid fa-heart" /></a>
                                        <a href="#">Add To cart</a>
                                        <a href="#"><i className="fa-regular fa-eye" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="item">
                            <div className="card">
                                <div className="image-box">
                                    <img src={p1} alt="product image" className="top-image img-fluid" />
                                    <img src={p2} alt="product image" className="bottom-image " />
                                    <span className="discount-tag">-38%</span>
                                </div>
                                <div className="product-detail">
                                    <div className="review">
                                        <ul>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                        </ul>
                                    </div>
                                    <p className="product-title"><a href="#">simple product</a></p>
                                    <div className="price-box">
                                        <span className="current-price">$220.00</span>
                                    </div>
                                    <div className="cart-area">
                                        <a href="#"><i className="fa-solid fa-heart" /></a>
                                        <a href="#">Add To cart</a>
                                        <a href="#"><i className="fa-regular fa-eye" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="item">
                            <div className="card">
                                <div className="image-box">
                                    <img src={p1} alt="product image" className="top-image img-fluid" />
                                    <img src={p2} alt="product image" className="bottom-image " />
                                </div>
                                <div className="product-detail">
                                    <div className="review">
                                        <ul>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                        </ul>
                                    </div>
                                    <p className="product-title"><a href="#">simple product</a></p>
                                    <div className="price-box">
                                        <span className="current-price">$210.00</span>
                                        <span className="old-price">$240.00</span>
                                    </div>
                                    <div className="cart-area">
                                        <a href="#"><i className="fa-solid fa-heart" /></a>
                                        <a href="#">Add To cart</a>
                                        <a href="#"><i className="fa-regular fa-eye" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="item">
                            <div className="card">
                                <div className="image-box">
                                    <img src={p1} alt="product image" className="top-image img-fluid" />
                                    <img src={p2} alt="product image" className="bottom-image " />
                                    <span className="discount-tag">-38%</span>
                                </div>
                                <div className="product-detail">
                                    <div className="review">
                                        <ul>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                        </ul>
                                    </div>
                                    <p className="product-title"><a href="#">simple product</a></p>
                                    <div className="price-box">
                                        <span className="current-price">$220.00</span>
                                    </div>
                                    <div className="cart-area">
                                        <a href="#"><i className="fa-solid fa-heart" /></a>
                                        <a href="#">Add To cart</a>
                                        <a href="#"><i className="fa-regular fa-eye" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="item">
                            <div className="card">
                                <div className="image-box">
                                    <img src={p1} alt="product image" className="top-image img-fluid" />
                                    <img src={p2} alt="product image" className="bottom-image " />
                                    <span className="discount-tag">-38%</span>
                                </div>
                                <div className="product-detail">
                                    <div className="review">
                                        <ul>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                        </ul>
                                    </div>
                                    <p className="product-title"><a href="#">simple product</a></p>
                                    <div className="price-box">
                                        <span className="current-price">$220.00</span>
                                    </div>
                                    <div className="cart-area">
                                        <a href="#"><i className="fa-solid fa-heart" /></a>
                                        <a href="#">Add To cart</a>
                                        <a href="#"><i className="fa-regular fa-eye" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="item">
                            <div className="card">
                                <div className="image-box">
                                    <img src={p1} alt="product image" className="top-image img-fluid" />
                                    <img src={p2} alt="product image" className="bottom-image " />
                                    <span className="discount-tag">-38%</span>
                                </div>
                                <div className="product-detail">
                                    <div className="review">
                                        <ul>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-solid fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                            <li><i className="fa-regular fa-star" /></li>
                                        </ul>
                                    </div>
                                    <p className="product-title"><a href="#">simple product</a></p>
                                    <div className="price-box">
                                        <span className="current-price">$220.00</span>
                                    </div>
                                    <div className="cart-area">
                                        <a href="#"><i className="fa-solid fa-heart" /></a>
                                        <a href="#">Add To cart</a>
                                        <a href="#"><i className="fa-regular fa-eye" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Singleproduct
