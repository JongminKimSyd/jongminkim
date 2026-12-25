import React, { Component } from 'react'

export default class Contact extends Component {
    render() {
        const me = this.props.resumeData;

        return (
            <section id="contact" aria-labelledby="contact-heading">
                <div className="row section-head">
                    <div className="two columns header-col">
                        <h1 id="contact-heading"><span>Get In Touch.</span></h1>
                    </div>
                    <div className="ten columns">
                        <p className="lead">I welcome new opportunities to collaborate on digital products, enterprise websites and user-focused web experiences. Please get in touch using the form below or contact details provided.</p>
                    </div>
                </div>
                <div className="row contact-layout">
                    <div className="eight columns contact-form-column">
                        <iframe
                            title="Contact form"
                            src="https://docs.google.com/forms/d/e/1FAIpQLScopB-JhDoNvHJ32rUexm_2MFzRGIlrLEM2_4vOeN5_U1yVUA/viewform?embedded=true"
                            width="100%"
                            height="1032"
                            loading="lazy"
                        >Loading...</iframe>
                    </div>
                    <aside className="four columns contact-details-column">
                        <div className="widget widget_contact">
                            <h4>Contact details</h4>
                            <p className="address">
                                <span>{me.name}</span><br />
                                <span>{me.city}, {me.state}, {me.country}</span><br />
                                <span><a href={`tel:${me.mobile}`}>{me.mobile}</a></span><br />
                                <span><a href={`mailto:${me.email}`}>{me.email}</a></span>
                            </p>
                        </div>
                    </aside>
                </div>
            </section>
        );
    }
}