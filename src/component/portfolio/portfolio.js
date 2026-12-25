import React from 'react'

class PortfolioItem extends React.Component {
    render() {
        const item = this.props.portfolioItem;

        return (
            <div className="portfolio-item">
                <div className="item-wrap">
                    <a href={`#modal-${item.id}`} title={item.name} aria-label={`View ${item.name} project details`}>
                        <div className="project-image">
                            <img alt="" src={item.thumbnailImageUrl} />
                        </div>
                        <div className="project-copy">
                            <h3>{item.name}</h3>
                            <p>{item.metaDescription}</p>
                            <span className="project-link">View project <i className="fa fa-arrow-right" aria-hidden="true" /></span>
                        </div>
                    </a>
                </div>
            </div>
        );
    }
}

class PortfolioItemModal extends React.Component {
    render() {
        const item = this.props.portfolioItem;

        return (
            <div id={`modal-${item.id}`} className="popup-modal mfp-hide">
                <img className="scale-with-grid" src={item.heroImage} alt={item.name} />
                <div className="description-box">
                    <h4>{item.jobname}</h4>
                    <p>{item.jobdescription}</p>
                    <span className="categories"><i className="fa fa-tag" />{item.jobcategory}</span>
                </div>
                <div className="link-box">
                    {item.joburl.length > 0 &&
                    <a href={item.joburl} target="_blank" rel="noopener noreferrer">Details</a>}
                    <a className="popup-modal-dismiss" href="#portfolio">Close</a>
                </div>
            </div>
        );
    }
}

export default class Portfolio extends React.Component {
    render() {
        const portfolioItems = [];
        const portfolioModalItems = [];
        const portfolioItemsData = this.props.works;

        portfolioItemsData.forEach((portfolioItem) => {
            portfolioItems.push(<PortfolioItem portfolioItem={portfolioItem} key={portfolioItem.name} />);
            portfolioModalItems.push(<PortfolioItemModal portfolioItem={portfolioItem} key={portfolioItem.name} />);
        });

        return (
            <section id="portfolio">
                <div className="row">
                    <div className="twelve columns collapsed">
                        <h1>Selected Projects.</h1>
                        <p className="portfolio-intro">A selection of enterprise websites, digital platforms and public-sector services.</p>
                        {/* portfolio-wrapper */}
                        <div id="portfolio-wrapper" className="project-grid">
                            {portfolioItems}
                        </div> {/* portfolio-wrapper end */}
                    </div> {/* twelve columns end */}
                    {/* Modal Popup --------------------------------------------------------------- */}
                    {portfolioModalItems}
                </div> {/* row End */}
            </section>

        )
    }
}