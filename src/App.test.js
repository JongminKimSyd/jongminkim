import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

global.IS_REACT_ACT_ENVIRONMENT = true;

describe('portfolio app', () => {
  let container;
  let root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);

    act(() => {
      root.render(<App />);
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

    expect(navigationLinks.length).toBeGreaterThan(0);
    navigationLinks.forEach((link) => {
      expect(container.querySelector(link.getAttribute('href'))).not.toBeNull();
    });
  });

  it('renders the work history and skill list', () => {
    expect(container.querySelectorAll('#resume .work .item')).toHaveLength(3);
    expect(container.querySelector('#resume .work').textContent).toContain('Present');
    expect(container.querySelectorAll('#resume .skills li')).toHaveLength(9);
  });

  it('links each portfolio card to its matching project details', () => {
    const projectCards = container.querySelectorAll('#portfolio-wrapper .portfolio-item');

    expect(projectCards).toHaveLength(8);
    projectCards.forEach((card) => {
      const modalId = card.querySelector('a').getAttribute('href');
      expect(container.querySelector(modalId)).not.toBeNull();
    });
    expect(container.querySelector('#modal-1').textContent).toContain('thrifty.com.au');
  });

  it('shows external project links only when a URL is provided', () => {
    expect(container.querySelectorAll('#portfolio .link-box a:not(.popup-modal-dismiss)')).toHaveLength(6);
    expect(container.querySelector('#modal-3 .link-box').textContent).not.toContain('Details');
    expect(container.querySelector('#modal-1 .link-box').textContent).toContain('Details');
  });

  it('renders the contact form and phone contact link', () => {
    expect(container.querySelector('#contact iframe[title="contact me"]')).not.toBeNull();
    expect(container.querySelector('#contact a[href="callto:0422182898"]').textContent).toContain('0422182898');
  });
});
