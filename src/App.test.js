require('@babel/register');
require.extensions['.css'] = () => {};

const assert = require('node:assert/strict');
const { afterEach, beforeEach, describe, it } = require('node:test');
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost',
});

global.window = dom.window;
global.document = dom.window.document;
Object.defineProperty(global, 'navigator', {
  configurable: true,
  value: dom.window.navigator,
});
global.HTMLElement = dom.window.HTMLElement;
global.IS_REACT_ACT_ENVIRONMENT = true;

const React = require('react');
const { act } = React;
const { createRoot } = require('react-dom/client');
const App = require('./App').default;

describe('portfolio app', () => {
  let container;
  let root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);

    act(() => {
      root.render(React.createElement(App));
    });
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('connects each navigation link to a page section', () => {
    const navigationLinks = container.querySelectorAll('#nav a.smoothscroll');

    assert.ok(navigationLinks.length > 0);
    navigationLinks.forEach((link) => {
      assert.ok(container.querySelector(link.getAttribute('href')));
    });
  });

  it('renders the about profile, credentials, and contact actions', () => {
    const about = container.querySelector('#about');

    assert.match(about.textContent, /more than 12 years of experience/);
    assert.match(about.textContent, /Sitecore, \.NET and front-end engineering/);
    assert.match(about.textContent, /University of Canberra/);
    assert.match(about.querySelector('.about-role').textContent, /Senior Web Developer · Tech Lead/);
    assert.match(container.querySelector('#home').textContent, /Senior Web Developer.*Tech Lead/);
    assert.ok(about.querySelector('img[alt="Portrait of Jongmin Kim"][src="/images/jongmin_profile.png"]'));
    assert.ok(about.querySelector('.about-contact[href="#contact"]'));
    assert.ok(about.querySelector('.about-email a[href="mailto:posthink2@gmail.com"]'));
    assert.ok(about.querySelector('a[download][href="/download/Long.jongmin.kim.pdf"]'));
    assert.doesNotMatch(about.textContent, /undefined/);
  });

  it('renders work history and clearly grouped, AI-era capabilities', () => {
    assert.equal(container.querySelectorAll('#resume .work-item').length, 3);
    assert.match(container.querySelector('#resume .work').textContent, /Present/);
    assert.match(container.querySelector('#resume .work').textContent, /Senior Web Developer & Tech Lead/);
    assert.match(container.querySelector('#resume .work').textContent, /end-to-end delivery/i);
    assert.match(container.querySelector('#resume .work').textContent, /cloud-based initiatives/i);
    assert.ok(container.querySelector('#resume .work-item .work-date'));
    assert.ok(container.querySelector('#resume .work-item .work-description'));
    assert.ok(container.querySelector('#resume .education-item'));
    assert.equal(container.querySelectorAll('#resume .skill-group').length, 4);
    assert.match(container.querySelector('#resume .skill-groups').textContent, /Sitecore/);
    assert.match(container.querySelector('#resume .skill-groups').textContent, /Sitecore JSS/);
    assert.match(container.querySelector('#resume .skill-groups').textContent, /Headless CMS/);
    assert.match(container.querySelector('#resume .skill-groups').textContent, /React/);
    assert.match(container.querySelector('#resume .skill-groups').textContent, /Figma/);
    assert.match(container.querySelector('#resume .skill-groups').textContent, /Microservices/);
    assert.match(container.querySelector('#resume .skill-groups').textContent, /API gateways/);
    assert.match(container.querySelector('#resume .skill-groups').textContent, /AWS Lambda/);
    assert.match(container.querySelector('#resume .skill-groups').textContent, /Accessibility/);
    assert.match(container.querySelector('#resume #skills-heading').textContent, /AI-accelerated/);
    assert.equal(container.querySelectorAll('#resume [role="progressbar"]').length, 0);
  });

  it('renders all testimonials without requiring the legacy slider', () => {
    const testimonials = container.querySelectorAll('#testimonials .testimonial-card');

    assert.equal(testimonials.length, 2);
    testimonials.forEach((testimonial) => {
      assert.ok(testimonial.querySelector('blockquote p').textContent.length > 0);
    });
    assert.equal(container.querySelector('#testimonials .flexslider'), null);
  });

  it('links each portfolio card to its matching project details', () => {
    const projectCards = container.querySelectorAll('#portfolio-wrapper .portfolio-item');

    assert.equal(projectCards.length, 8);
    assert.match(projectCards[0].textContent, /MyNRMA/);
    assert.match(
      container.querySelector(projectCards[0].querySelector('a').getAttribute('href')).textContent,
      /mynrma\.com\.au/
    );
    projectCards.forEach((card) => {
      const modalId = card.querySelector('a').getAttribute('href');
      assert.ok(container.querySelector(modalId));
      assert.ok(card.querySelector('.project-copy h3').textContent.length > 0);
      assert.ok(card.querySelector('.project-copy p').textContent.length > 0);
      assert.doesNotMatch(card.className, /\bcolumns\b/);
    });
    assert.doesNotMatch(container.querySelector('#portfolio-wrapper').className, /cf|bgrid|s-bgrid/);
    assert.match(container.querySelector('#modal-2').textContent, /thrifty\.com\.au/);
  });

  it('shows external project links only when a URL is provided', () => {
    assert.equal(
      container.querySelectorAll('#portfolio .link-box a:not(.popup-modal-dismiss)').length,
      6
    );
    assert.doesNotMatch(container.querySelector('#modal-3 .link-box').textContent, /Details/);
    assert.match(container.querySelector('#modal-1 .link-box').textContent, /Details/);
  });

  it('renders the contact form and phone contact link', () => {
    assert.ok(container.querySelector('#contact iframe[title="Contact form"][height="1032"]'));
    assert.match(
      container.querySelector('#contact a[href="tel:0422182898"]').textContent,
      /0422182898/
    );
    assert.ok(container.querySelector('#contact a[href="mailto:posthink2@gmail.com"]'));
    assert.doesNotMatch(container.querySelector('#contact').textContent, /undefined/);
  });
});
