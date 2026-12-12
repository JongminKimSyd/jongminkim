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

  it('renders the work history and skill list', () => {
    assert.equal(container.querySelectorAll('#resume .work .item').length, 3);
    assert.match(container.querySelector('#resume .work').textContent, /Present/);
    assert.equal(container.querySelectorAll('#resume .skills li').length, 9);
  });

  it('links each portfolio card to its matching project details', () => {
    const projectCards = container.querySelectorAll('#portfolio-wrapper .portfolio-item');

    assert.equal(projectCards.length, 8);
    projectCards.forEach((card) => {
      const modalId = card.querySelector('a').getAttribute('href');
      assert.ok(container.querySelector(modalId));
    });
    assert.match(container.querySelector('#modal-1').textContent, /thrifty\.com\.au/);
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
    assert.ok(container.querySelector('#contact iframe[title="contact me"]'));
    assert.match(
      container.querySelector('#contact a[href="callto:0422182898"]').textContent,
      /0422182898/
    );
  });
});
