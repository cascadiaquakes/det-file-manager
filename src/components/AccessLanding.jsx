import React from 'react';
import './AccessLanding.css';

const contacts = [
    {
        name: 'Amanda M. Thomas',
        affiliation: ['Department of Earth and Planetary Sciences', 'University of California, Davis'],
        email: 'amthom@ucdavis.edu',
    },
    {
        name: 'William Marfo',
        affiliation: ['Cascadia Region Earthquake Science Center', 'Department of Earth and Planetary Sciences', 'University of California, Davis'],
        email: 'wmarfo@ucdavis.edu',
    },
    {
        name: 'Loïc Bachelot',
        affiliation: ['Cascadia Region Earthquake Science Center', 'Department of Earth Sciences', 'University of Oregon'],
        email: 'lbachelo@uoregon.edu',
    },
];

const review = 'The CRESCENT cyberinfrastructure team reviews each request. If your request is approved, the team will create your account and email you when it’s ready.';
const followUp = 'If you haven’t received that email within 7 days of submitting your request, please email any of the project contacts';
const acknowledgment = [
    'We received your request for a CRESCENT Platform account.',
    review,
    followUp + ' below.',
    ...contacts.map(({ name, email }) => name + ' — ' + email),
].join('\n\n');

function AccessRequest() {
    return (
        <section className="access-panel" aria-labelledby="request-access">
            <h2 id="request-access" tabIndex="-1">Request access</h2>
            <p>Submit this form to request a CRESCENT Platform account. {review}</p>
            <form action="https://formsubmit.co/24e4d1639dbcb61c2a2336fc53efb929" method="POST">
                <input type="hidden" name="_subject" value="DET uploader Access Request" />
                <input type="hidden" name="_template" value="box" />
                <input type="hidden" name="_autoresponse" value={acknowledgment} />
                <label>Full name<input type="text" name="name" autoComplete="name" required /></label>
                <label>Email address<input type="email" name="email" autoComplete="email" required /></label>
                <label>Affiliation <span>(optional)</span><input type="text" name="affiliation" autoComplete="organization" /></label>
                <button type="submit">Request access</button>
            </form>
            <p className="access-followup">If you haven’t received that email within <strong>7 days</strong> of submitting your request, please email any of the <a href="#project-contacts">project contacts</a> below.</p>
        </section>
    );
}

export default function AccessLanding({ children }) {
    return (
        <main className="access-page">
            <header className="access-banner">
                <div className="access-width">
                    <img src={import.meta.env.BASE_URL + 'Crescent_Logo.png'} alt="Cascadia Region Earthquake Science Center" />
                    <h1>Welcome to the CRESCENT Platform</h1>
                </div>
            </header>
            <div className="access-width">
                <div className="access-panels">
                    <section className="access-panel" aria-labelledby="sign-in-title">
                        <h2 id="sign-in-title">Sign in</h2>
                        <p>New to the platform? <a href="#request-access">Request access</a>.</p>
                        {children}
                    </section>
                    <AccessRequest />
                </div>
                <section className="access-contacts" aria-labelledby="project-contacts">
                    <h2 id="project-contacts" tabIndex="-1">Project Contacts</h2>
                    <div className="access-directory">
                        {contacts.map(({ name, affiliation, email }) => (
                            <address key={email}>
                                <h3>{name}</h3>
                                {affiliation.map(line => <div key={line}>{line}</div>)}
                                <a href={'mailto:' + email}>{email}</a>
                            </address>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}
