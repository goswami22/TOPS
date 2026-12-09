import React from 'react'

function Footer() {
    return (
        <div>
            <footer>
                <div className="top-footer">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-4 col-md-7 col-sm-6">
                                <h3 className="footer-title">Contact us</h3>
                                <div className="footer-content">
                                    <div className="address-loc">
                                        <span><i className="fa-solid fa-location-dot" />your address goes here</span>
                                        <span><i className="fa-regular fa-envelope" />mail us: info@example.com</span>
                                        <span><i className="fa-solid fa-phone" />phone : +91 5631561515</span>
                                    </div>
                                    <div className="payment-method">
                                        <a href="#"><img src="./image/paymenrt.avif" alt="payment" className="img-fluid w-auto" /></a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-2 col-md-5 col-sm-6">
                                <h3 className="footer-title">Information</h3>
                                <ul className="footer-menu">
                                    <li><a href="#">site map</a></li>
                                    <li><a href="#">specials</a></li>
                                    <li><a href="#">jobs</a></li>
                                    <li><a href="#">devilvery information</a></li>
                                    <li><a href="#">order history</a></li>
                                    <li><a href="#">privacy policy</a></li>
                                </ul>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6">
                                <h3 className="footer-title">My account</h3>
                                <ul className="footer-menu">
                                    <li><a href="login.html">login</a></li>
                                    <li><a href="login.html">my account</a></li>
                                    <li><a href="#">checkout</a></li>
                                    <li><a href="#">address</a></li>
                                    <li><a href="#">order status</a></li>
                                    <li><a href="#">site map</a></li>
                                </ul>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6">
                                <h3 className="footer-title">customer services</h3>
                                <ul className="footer-menu">
                                    <li><a href="#">My account</a></li>
                                    <li><a href="#">news</a></li>
                                    <li><a href="#">gift cards</a></li>
                                    <li><a href="#">return policy</a></li>
                                    <li><a href="#">your orders</a></li>
                                    <li><a href="#">subway</a></li>
                                </ul>
                            </div>
                            <div className="col-lg-2 col-md-4 col-sm-6">
                                <h3 className="footer-title">let us help you</h3>
                                <ul className="footer-menu">
                                    <li><a href="#">my account</a></li>
                                    <li><a href="#">my orders</a></li>
                                    <li><a href="#">shipping</a></li>
                                    <li><a href="#">amezon prime</a></li>
                                    <li><a href="#">replacements</a></li>
                                    <li><a href="#">manage</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="container">
                        <div className="footer-bottom-content">
                            <p>Copyright © Toolkits All Rights Reserved.</p>
                            <ul>
                                <li><a href="#"><i className="fa-brands fa-twitter" /></a></li>
                                <li><a href="#"><i className="fa-solid fa-wifi" /></a></li>
                                <li><a href="#"><i className="fa-brands fa-google-plus-g" /></a></li>
                                <li><a href="#"><i className="fa-brands fa-facebook-f" /></a></li>
                                <li><a href="#"><i className="fa-brands fa-youtube" /></a></li>
                            </ul>
                        </div>
                    </div>
                    <a href="#" className="top-move"><i className="fa-solid fa-angle-up" /></a>
                </div>
            </footer>

        </div>
    )
}

export default Footer
