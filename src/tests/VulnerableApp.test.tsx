import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react';
import { vi, describe, it, beforeEach, afterEach, expect } from 'vitest';

// Mock the API module
import * as api from '../mock/api';
vi.mock('../mock/api', () => ({
  fetchItems: vi.fn(),
  saveItem: vi.fn(),
}));

// Provide mock items for API
const mockItems = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
  { id: 3, name: 'Item 3' },
];

// Mock MockContent component to avoid lazy loading issues in tests
vi.mock('../components/MockContent', () => ({
  default: ({ items }: { items: any[] }) => (
    <div data-testid="mock-content">
      <h2>Fetched Items</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  ),
}));

import { XssDemo } from '../components/vulnerabilities/XssDemo';
import { EvalDemo } from '../components/vulnerabilities/EvalDemo';
import { RedirectDemo } from '../components/vulnerabilities/RedirectDemo';
import { PersistentXssDemo } from '../components/vulnerabilities/PersistentXssDemo';
import { ProtoPollutionDemo } from '../components/vulnerabilities/ProtoPollutionDemo';

// Preserve original location
const originalLocation = window.location;

describe('Vulnerability components', () => {
  beforeEach(() => {
    // API mocks
    vi.mocked(api.fetchItems).mockResolvedValue(mockItems);
    vi.mocked(api.saveItem).mockImplementation((item) =>
      Promise.resolve({ id: 4, name: item.name })
    );

    // Clear and stub window.location
    delete (window as unknown as { location: unknown }).location;
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: {
        search: '',
        hash: '',
        href: '',
        assign: vi.fn(),
        replace: vi.fn(),
        reload: vi.fn(),        // stub reload
      },
    });

    vi.spyOn(window, 'alert').mockImplementation(() => {});

    // Clear storage and cookies
    localStorage.clear();
    document.cookie = '';
  });

  afterEach(() => {
    // Restore original location
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: originalLocation,
    });
    localStorage.clear();
    document.cookie = '';
  });

  it('XssDemo sanitizes via innerHTML on submit', () => {
    render(<XssDemo showHint={false} />);
    const textarea = screen.getByPlaceholderText('Enter your comment');
    fireEvent.change(textarea, {
      target: { value: '<span data-testid="xss">XSS</span>' },
    });
    fireEvent.click(screen.getByText('Submit'));

    const allXss = screen.getAllByTestId('xss');
    const xssSpan = allXss.find(el => el.tagName === 'SPAN');
    expect(xssSpan).toBeInTheDocument();
    expect(xssSpan?.textContent).toBe('XSS');
  });

  it('EvalDemo calculates expression and runs eval', () => {
    render(<EvalDemo showHint={false} />);
    const input = screen.getByPlaceholderText('e.g. 1+2');
    const runBtn = screen.getByText('Run');

    // Test math
    fireEvent.change(input, { target: { value: '1+2' } });
    fireEvent.click(runBtn);
    expect(screen.getByText('Result: 3')).toBeInTheDocument();

    // Test side-effect via eval
    fireEvent.change(input, {
      target: {
        value: "(() => { window.TEST = 42; return TEST; })()",
      },
    });
    fireEvent.click(runBtn);
    expect((window as any).TEST).toBe(42);
  });

  it('RedirectDemo performs open redirect from cookie', async () => {
    document.cookie = 'redirectUrl=http://evil.com';
    render(<RedirectDemo showHint={false} />);
    await waitFor(() => {
      expect(window.location.href).toBe('http://evil.com');
    });
  });

  it('RedirectDemo Go Home button reloads the page', () => {
    render(<RedirectDemo showHint={false} />);
    const homeBtn = screen.getByText('Go Home');
    fireEvent.click(homeBtn);
    expect(window.location.reload).toHaveBeenCalled();
  });

  it('PersistentXssDemo saves and renders stored comment unsafely', () => {
    render(<PersistentXssDemo showHint={false} />);
    const input = screen.getByPlaceholderText('Enter comment');
    const saveBtn = screen.getByText('Save');

    // Save safe comment
    fireEvent.change(input, { target: { value: 'hello' } });
    fireEvent.click(saveBtn);
    expect(localStorage.getItem('comment')).toBe('hello');
    expect(screen.getByText('hello')).toBeInTheDocument();

    // Simulate stored XSS
    localStorage.setItem('comment', '<b>evil</b>');
    render(<PersistentXssDemo showHint={false} />);
    const bold = screen.getByText('evil');
    expect(bold.tagName).toBe('B');
  });

  it('ProtoPollutionDemo updates theme via postMessage and resists pollution', () => {
    render(<ProtoPollutionDemo showHint={false} />);
    // Initial theme elements
    expect(screen.getByText('Current theme:')).toBeInTheDocument();
    expect(screen.getByText('light')).toBeInTheDocument();

    // Simulate malicious message
    fireEvent(
      window,
      new MessageEvent('message', {
        data: { theme: 'dark', __proto__: { isAdmin: true } },
      })
    );

    // Updated theme
    expect(screen.getByText('dark')).toBeInTheDocument();
    // Prototype pollution should NOT create isAdmin on a fresh object
    expect(({} as Record<string, unknown>).isAdmin).not.toBe(true);
  });
});
