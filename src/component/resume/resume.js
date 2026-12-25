import React from 'react'

class WorkHistoryRow extends React.Component {
    render() {
        const historyItem = this.props.historyItem;
        let endDate = historyItem.endDate === "" ? "Present" : historyItem.endDate;

        return (
            <article className="work-item">
                <div className="work-item-heading">
                    <div>
                        <h3>{historyItem.name}</h3>
                        <p className="work-position">{historyItem.position}</p>
                    </div>
                    <p className="work-date">{historyItem.startDate} – {endDate}</p>
                </div>
                <p className="work-description">{historyItem.workDescription}</p>
            </article>
        );
    }
}

export default class Resume extends React.Component {
    render() {
        const skillGroups = this.props.skillGroups;

        const workHistoryRows = this.props.workhistory.map((workhistoryItem) => (
            <WorkHistoryRow historyItem={workhistoryItem} key={workhistoryItem.name} />
        ));


        return (
            <section id="resume">
                {/* Work----------------------------------------------- */}
                <div className="row work">
                    <div className="three columns header-col">
                        <h1><span>Experience</span></h1>
                    </div>
                    <div className="nine columns main-col">
                        {workHistoryRows}
                    </div> {/* main-col end */}
                </div> {/* End Work */}
                {/* Skills----------------------------------------------- */}
                <div className="row skill">
                    <div className="three columns header-col">
                        <h1><span>Capabilities</span></h1>
                    </div>
                    <div className="nine columns main-col">
                        <div className="skills-intro">
                            <h2 id="skills-heading">Engineering for an AI-accelerated world</h2>
                            <p>AI can speed up implementation; successful digital products still need platform knowledge, thoughtful architecture and careful validation. I bring deep enterprise web experience to building accessible, maintainable experiences around real customer and business needs.</p>
                        </div>
                        <div className="skill-groups" aria-labelledby="skills-heading">
                            {skillGroups.map((group) => (
                                <article className="skill-group" key={group.name}>
                                    <h3>{group.name}</h3>
                                    <ul className="skill-tags">
                                        {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                                    </ul>
                                </article>
                            ))}
                        </div>{/* end skill-bars */}
                    </div> {/* main-col end */}
                </div> {/* End skills */}
                {/* Education----------------------------------------------- */}
                <div className="row education">
                    <div className="three columns header-col">
                        <h1><span>Education</span></h1>
                    </div>
                    <div className="nine columns main-col">
                        <article className="education-item">
                            <h3>University of Canberra</h3>
                            <p className="info">Bachelor of Information Technology <span>•</span> <em className="date">Dec 2013</em></p>
                            <p>This degree developed a strong foundation in software design, systems thinking, project delivery and communication. It included practical experience across .NET development, object-oriented programming, systems analysis and structured methodologies, equipping me to deliver effective technology solutions in real-world business settings.</p>
                        </article>
                    </div> {/* main-col end */}
                </div> {/* End Education */}
            </section>

        );
    }
}