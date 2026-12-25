import React, { Component } from 'react'
import SocialList from '../shared/sociallist'

export default class Header extends Component {
    render() {
        const data = this.props.resumeData;

        return (
            < header id = "home" >
                <nav id="nav-wrap">
                    <a className="mobile-btn" href="#nav-wrap" title="Show navigation">Show navigation</a>
                    <a className="mobile-btn" href="#home" title="Hide navigation">Hide navigation</a>
                    <ul id="nav" className="nav">
                        <li className="current"><a className="smoothscroll" href="#home">Home</a></li>
                        <li><a className="smoothscroll" href="#about">About</a></li>
                        <li><a className="smoothscroll" href="#resume">Resume</a></li>
                        <li><a className="smoothscroll" href="#portfolio">Works</a></li>
                        <li><a className="smoothscroll" href="#testimonials">Testimonials</a></li>
                        <li><a className="smoothscroll" href="#contact">Contact</a></li>
                    </ul> {/* end #nav */}
                </nav> {/* end #nav-wrap */ }
        <div className="row banner">
            <div className="banner-text">
                <p className="eyebrow">Digital experience · Sydney, Australia</p>
                <h1 className="responsive-headline">I'm {data.name}.</h1>
                <h3>A {data.location}-based <span>{data.role[0]}</span> and <span>{data.role[1]}</span> delivering reliable, accessible digital experiences for enterprise and government clients.</h3>
                <div className="hero-actions">
                    <a className="hero-button hero-button-primary smoothscroll" href="#portfolio">View my work</a>
                    <a className="hero-button hero-button-secondary smoothscroll" href="#contact">Get in touch</a>
                </div>
                <hr />
                <SocialList sns={data.sns} listType="social" />
            </div>
        </div>
            <p className="scrolldown">
                <a className="smoothscroll" href="#about"><i className="icon-down-circle" /></a>
            </p>
            </header>
          );
    }
}