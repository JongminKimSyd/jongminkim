import React, { Component } from 'react'
import SocialList from '../shared/sociallist'

export default class Footer extends Component {
    render() {
        return (
            <footer>
                <div className="row">
                    <div className="twelve columns">
                        <SocialList sns={this.props.resumeData.sns} listType="social-links" />

                        <ul className="copyright">
                            <li>&copy; {new Date().getFullYear()} Jongmin Kim</li>
                            <li>Built with care in Sydney</li>
                        </ul>

                    </div>

                    <div id="go-top"><a className="smoothscroll" title="Back to Top" href="#home"><i className="icon-up-open"></i></a></div>

                </div>

            </footer>
        );
    }
}