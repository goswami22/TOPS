import React from 'react'
import callheader from '../../assets/image/call-header.png'
import logo from '../../assets/image/logo.png'
import menuImage from '../../assets/image/menu-image.avif'
function Header() {
    return (
        <div>
            <header>
                {/* top header start */}
                <div className="top-header">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-md-4 col-lg-4">
                                <div className="phone">
                                    <img src={callheader} alt="call headerphone image" className="img-fluid" />
                                    <span>call us:
                                    </span> +11 222 3333
                                </div>
                            </div>
                            <div className="col-md-5 col-lg-4">
                                <div className="search-bar">
                                    <div className="input-group">
                                        <input type="text" placeholder="Search your project" className="form-control" />
                                        <a href="#" className="search-btn input-group-text"><i className="fa-solid fa-magnifying-glass" /></a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 col-lg-4">
                                <div className="currency">
                                    <div className="dropdown">
                                        <a href="#" className="dropdown-toggle currency-btn" data-bs-toggle="dropdown">usd</a>
                                        <ul className="dropdown-menu">
                                            <li><a href="#">usd</a></li>
                                            <li><a href="#">eur</a></li>
                                            <li><a href="#">gbp</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Top header end */}
                {/* main navbar start */}
                <nav className="navbar navbar-expand-lg bg-light">
                    <div className="container">
                        <a className="navbar-brand" href="index.html">
                            <img src={logo} alt="logo" className="img-fluid" />
                        </a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo03" aria-controls="navbarTogglerDemo03" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon" />
                        </button>
                        <div className="collapse navbar-collapse" id="navbarTogglerDemo03">
                            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 center-menu">
                                <li className="nav-item">
                                    <a className="nav-link active" aria-current="page" href="index.html">Home</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="about-us.html">about us</a>
                                </li>
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="#">product</a>
                                    <ul className="dropdown-menu">
                                        <li><a href="product-detail.html" className="dropdown-item">simple product</a></li>
                                        <li><a href className="dropdown-item">variable product</a></li>
                                        <li><a href className="dropdown-item">affiliate product</a></li>
                                    </ul>
                                </li>
                                <li className="nav-item dropdown position-static">
                                    <a className="nav-link dropdown-toggle" href="category.html" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        shop
                                    </a>
                                    <ul className="dropdown-menu megamenu">
                                        <div className="row align-items-center">
                                            <li className="col-sm-12 col-md-3">
                                                <h5 className="menu-title">Drill bits</h5>
                                                <ul>
                                                    <li><a href="#">metal bit</a></li>
                                                    <li><a href="#">security bit</a></li>
                                                    <li><a href="#">masonry bit</a></li>
                                                    <li><a href="#">wire cutters</a></li>
                                                    <li><a href="#">scalpel</a></li>
                                                </ul>
                                            </li>
                                            <li className="col-sm-12 col-md-3">
                                                <h5 className="menu-title">toolbox</h5>
                                                <ul>
                                                    <li><a href="#">metal bit</a></li>
                                                    <li><a href="#">security bit</a></li>
                                                    <li><a href="#">masonry bit</a></li>
                                                    <li><a href="#">wire cutters</a></li>
                                                    <li><a href="#">scalpel</a></li>
                                                </ul>
                                            </li>
                                            <li className="col-sm-12 col-md-3">
                                                <h5 className="menu-title">hand tools</h5>
                                                <ul>
                                                    <li><a href="#">metal bit</a></li>
                                                    <li><a href="#">security bit</a></li>
                                                    <li><a href="#">masonry bit</a></li>
                                                    <li><a href="#">wire cutters</a></li>
                                                    <li><a href="#">scalpel</a></li>
                                                </ul>
                                            </li>
                                            <li className="col-sm-12 col-md-3">
                                                <a href="category.html"><img src={menuImage} alt="menu image" className="img-fluid" /></a>
                                            </li>
                                        </div>
                                    </ul>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#">blog</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#">contact us</a>
                                </li>
                            </ul>
                            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="#"><i className="fa-solid fa-gear" /></a>
                                    <ul className="dropdown-menu">
                                        <li><a href="login.html" className="dropdown-item">login</a></li>
                                        <li><a href="register.html" className="dropdown-item">regester</a></li>
                                        <li><a href="login.html" className="dropdown-item">my account</a></li>
                                        <li><a href className="dropdown-item">wishlist</a></li>
                                        <li><a href="cart.html" className="dropdown-item">cart page</a></li>
                                        <li><a href className="dropdown-item">checkout</a></li>
                                    </ul>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#"><i className="fa-regular fa-heart" /></a>
                                </li>
                                <li className="nav-item position-relative">
                                    <a className="nav-link" href="#"><i className="fa-solid fa-cart-shopping" /></a>
                                    <span>0</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
                {/* main navbar end */}
            </header>

        </div>
    )
}

export default Header
