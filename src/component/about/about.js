import React from 'react'

export default class About extends React.Component {
  render() {
    const me = this.props.resumeData;

    return (
      <section id="about" aria-labelledby="about-heading">
        <div className="about-layout">
          <aside className="about-profile">
            <img className="profile-pic" alt={`Portrait of ${me.name}`} src="/images/jongmin_profile.png" />
            <h3>{me.name}</h3>
            <p className="about-role">{me.role.join(' · ')}</p>
            <p className="about-location"><i className="fa fa-map-marker" aria-hidden="true" /> {me.city}, {me.country}</p>
          </aside>

          <div className="about-content">
            <p className="about-eyebrow">About me</p>
            <h2 id="about-heading">I build digital experiences that work for people and teams.</h2>
            <p className="about-lead">
              I’m a Sydney-based Senior Web Developer and Tech Lead with more than 12 years of experience delivering enterprise websites and digital services. I lead technical direction and hands-on delivery across Sitecore, .NET and front-end engineering, helping teams turn complex requirements into clear, accessible experiences that are practical to maintain.
            </p>
            <p>
              Across automotive, travel, government and health, I’ve contributed to customer-facing websites, member platforms, intranets and multilingual services. I bring hands-on implementation together with technical consulting—from reusable components and responsive interfaces to delivery planning and documentation.
            </p>

            <div className="about-credentials" aria-label="Education and professional recognition">
              <div>
                <strong>Bachelor of Information Technology</strong>
                <span>University of Canberra</span>
              </div>
              <div>
                <strong>ACS Professional Developer</strong>
                <span>Australian Computer Society</span>
              </div>
            </div>

            <div className="about-actions">
              <a className="button about-contact smoothscroll" href="#contact">Let’s talk <i className="fa fa-arrow-right" aria-hidden="true" /></a>
              <a className="button about-resume" href="/download/Long.jongmin.kim.pdf" download>Download resume <i className="fa fa-download" aria-hidden="true" /></a>
            </div>
            <p className="about-email"><a href={`mailto:${me.email}`}>{me.email}</a></p>
          </div>
        </div>
      </section>
    );
  }
}
