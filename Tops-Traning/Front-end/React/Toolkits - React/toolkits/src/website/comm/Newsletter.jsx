import React from 'react'

function Newsletter() {
    return (
        <div>
            <section className="new-latter">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mx-auto">
                            <h2 className="title">sing up for newslatters</h2>
                            <p>Get e-mail updates about our latest shop and special offers.</p>
                            <div>
                                <div className="input-group">
                                    <input type="text" className="form-control" placeholder="your email address" />
                                    <a href="#" className="search-btn input-group-text">subscribe</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Newsletter
