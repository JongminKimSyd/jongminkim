import React from 'react'

export default class Social extends React.Component {
    render(){
        return(
            <li>
                <a
                    href={this.props.url}
                    aria-label={this.props.name}
                    target={this.props.url.startsWith('http') ? '_blank' : undefined}
                    rel={this.props.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                    <i className={`fa fa-${this.props.name}`} aria-hidden="true" />
                </a>
            </li>
        );
    }
}