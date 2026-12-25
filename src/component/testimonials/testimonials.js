import React, { Component } from 'react'

const testimonials = [
    {
        quote: 'The exceptional work done with NRMA over the past 6-8 months on the current project pipeline of work. He has been without question standouts from Oakton and a clear sign that his effort should be heard within Oakton. His attention to the job in hand and detail and efficiency/quality of work has been exceptional.',
        attribution: 'Paul Henry, Project Manager, NRMA',
    },
    {
        quote: "I've worked with Jongmin on the Hyundai intranet project and NSW Health Yes Survey project and found that Jongmin has a fantastic attitude towards his work and consistently aims to exceed expectations.",
        attribution: 'Michael Carey, Senior Consultant, Oakton',
    },
];

export default class Testimonials extends Component {
    render() {
        return (
            <section id="testimonials">
                <div className="row">
                    <div className="twelve columns">
                        <p className="testimonials-eyebrow">Kind words</p>
                        <h2 className="testimonials-title">Client testimonials</h2>
                        <div className="testimonials-grid">
                            {testimonials.map((testimonial) => (
                                <article className="testimonial-card" key={testimonial.attribution}>
                                    <blockquote>
                                        <p>{testimonial.quote}</p>
                                        <cite>{testimonial.attribution}</cite>
                                    </blockquote>
                                </article>
                            ))}
                        </div>
                    </div> {/* row ends */}
                </div>
            </section>

        );
    }
}