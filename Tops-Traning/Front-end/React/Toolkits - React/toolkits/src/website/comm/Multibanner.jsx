import React from 'react'
import sigglebanner from '../../assets/image/siggle-banner.avif'
import sigglebanner2 from '../../assets/image/siggle-banner2.avif'
import sigglebanner3 from '../../assets/image/siggle-banner3.avif'

function Multibanner() {
    return (
        <div>
            <section className="multiple-banner">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">
                            <div className="single-banner">
                                <a href="#">
                                    <img src={sigglebanner} alt="single banner image" className="img-fluid" />
                                </a>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="single-banner">
                                <a href="#">
                                    <img src={sigglebanner2} alt="single banner image" className="img-fluid" />
                                </a>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="single-banner">
                                <a href="#">
                                    <img src={sigglebanner3} alt="single banner image" className="img-fluid" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Multibanner
