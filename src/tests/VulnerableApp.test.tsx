/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../VulnerableApp';
import * as api from '../mock/api';

// Mock the API
vi.mock('../mock/api', () => ({
  fetchItems: vi.fn(),
  saveItem: vi.fn(),
}));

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

describe('VulnerableApp', () => {
  const mockItems = [
    { id: 1, name: 'Item One' },
    { id: 2, name: 'Item Two' },
    { id: 3, name: 'Item Three' },
  ];

  beforeEach(() => {
    vi.mocked(api.fetchItems).mockResolvedValue(mockItems);
    vi.mocked(api.saveItem).mockImplementation((item) =>
      Promise.resolve({ id: 4, name: item.name })
    );
    
    // Clear URL parameters before each test
    delete (window as any).location;
    (window as any).location = { 
      search: '', 
      href: '',
      assign: vi.fn(),
      replace: vi.fn(),
    };
    
    // Clear localStorage
    localStorage.clear();
    
    // Mock console methods to avoid noise in tests
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  describe('App Component', () => {
    it('renders the main app with title', async () => {
      render(<App />);
      
      expect(screen.getByText('scriptease SPA')).toBeInTheDocument();
      expect(screen.getByText('Load Mock Content')).toBeInTheDocument();
    });

    it('loads and displays mock content when button is clicked', async () => {
      render(<App />);
      
      const loadButton = screen.getByText('Load Mock Content');
      fireEvent.click(loadButton);
      
      await waitFor(() => {
        expect(screen.getByTestId('mock-content')).toBeInTheDocument();
      });
      
      expect(screen.getByText('Hide Mock Content')).toBeInTheDocument();
    });

    it('hides mock content when hide button is clicked', async () => {
      render(<App />);
      
      // Show content first
      fireEvent.click(screen.getByText('Load Mock Content'));
      await waitFor(() => {
        expect(screen.getByTestId('mock-content')).toBeInTheDocument();
      });
      
      // Hide content
      fireEvent.click(screen.getByText('Hide Mock Content'));
      expect(screen.queryByTestId('mock-content')).not.toBeInTheDocument();
    });
  });

  describe('Vulnerability 1: DOM-based XSS (SearchBar)', () => {
    it('displays XSS vulnerability with dangerouslySetInnerHTML', () => {
      // Mock URL with XSS payload
      delete (window as any).location;
      (window as any).location = { 
        search: '?q=<script>alert("xss")</script>',
        href: '',
      };

      render(<App />);
      
      const searchResults = screen.getByText('Search Results for:').parentElement;
      expect(searchResults?.innerHTML).toContain('<script>alert("xss")</script>');
    });

    it('handles empty query parameter', () => {
      delete (window as any).location;
      (window as any).location = { 
        search: '',
        href: '',
      };

      render(<App />);
      
      const searchSection = screen.getByText('Search Results for:').parentElement;
      expect(searchSection).toBeInTheDocument();
    });
  });

  describe('Vulnerability 2: Eval Injection (ItemCreator)', () => {
    it('executes eval with user input', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      const textarea = screen.getByPlaceholderText("e.g. 'Custom Item Name'");
      const addButton = screen.getByText('Add Item');
      
      await user.type(textarea, "'Test Item'");
      fireEvent.click(addButton);
      
      await waitFor(() => {
        expect(api.saveItem).toHaveBeenCalledWith({ name: 'Test Item' });
      });
    });

    it('shows alert for invalid eval result', async () => {
      const user = userEvent.setup();
      const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
      
      render(<App />);
      
      const textarea = screen.getByPlaceholderText("e.g. 'Custom Item Name'");
      const addButton = screen.getByText('Add Item');
      
      await user.type(textarea, '123'); // Number instead of string
      fireEvent.click(addButton);
      
      expect(alertSpy).toHaveBeenCalledWith('Evaluated code did not return a valid name string.');
    });

    it('demonstrates dangerous eval execution', async () => {
      const user = userEvent.setup();
      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
      
      render(<App />);
      
      const textarea = screen.getByPlaceholderText("e.g. 'Custom Item Name'");
      const addButton = screen.getByText('Add Item');
      
      // Dangerous payload that executes code and returns a string
      await user.type(textarea, 'console.log("EXECUTED"); "Evil Item"');
      fireEvent.click(addButton);
      
      expect(consoleSpy).toHaveBeenCalledWith('EXECUTED');
      await waitFor(() => {
        expect(api.saveItem).toHaveBeenCalledWith({ name: 'Evil Item' });
      });
    });
  });

  describe('Vulnerability 3: Open Redirect (Redirector)', () => {
    it('redirects to URL from query parameter', () => {
      delete (window as any).location;
      (window as any).location = { 
        search: '?redirect=https://evil.com',
        href: '',
      };

      render(<App />);
      
      expect(window.location.href).toBe('https://evil.com');
    });

    it('handles javascript: protocol redirect', () => {
      delete (window as any).location;
      (window as any).location = { 
        search: '?redirect=javascript:alert("xss")',
        href: '',
      };

      render(<App />);
      
      expect(window.location.href).toBe('javascript:alert("xss")');
    });

    it('does not redirect when no parameter provided', () => {
      delete (window as any).location;
      (window as any).location = { 
        search: '',
        href: 'https://original.com',
      };

      render(<App />);
      
      expect(window.location.href).toBe('https://original.com');
    });
  });

  describe('Vulnerability 4: Insecure Storage (StorageSaver)', () => {
    it('saves token to localStorage', async () => {
      const user = userEvent.setup();
      const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
      
      render(<App />);
      
      const tokenInput = screen.getByPlaceholderText('Enter auth token');
      const saveButton = screen.getByText('Save to localStorage');
      
      await user.type(tokenInput, 'secret-token-123');
      fireEvent.click(saveButton);
      
      expect(localStorage.getItem('authToken')).toBe('secret-token-123');
      expect(alertSpy).toHaveBeenCalledWith('Token saved in localStorage');
    });

    it('overwrites existing token in localStorage', async () => {
      const user = userEvent.setup();
      localStorage.setItem('authToken', 'old-token');
      
      render(<App />);
      
      const tokenInput = screen.getByPlaceholderText('Enter auth token');
      const saveButton = screen.getByText('Save to localStorage');
      
      await user.type(tokenInput, 'new-token');
      fireEvent.click(saveButton);
      
      expect(localStorage.getItem('authToken')).toBe('new-token');
    });
  });

  describe('Vulnerability 5: Prototype Pollution (ConfigLoader)', () => {
    it('displays default config', () => {
      render(<App />);
      
      expect(screen.getByText('Theme: light')).toBeInTheDocument();
      expect(screen.getByText('Admin: No')).toBeInTheDocument();
    });

    it('handles invalid JSON in config parameter', () => {
      delete (window as any).location;
      (window as any).location = { 
        search: '?config=invalid-json',
        href: '',
      };

      render(<App />);
      
      // Should fall back to default config
      expect(screen.getByText('Theme: light')).toBeInTheDocument();
      expect(screen.getByText('Admin: No')).toBeInTheDocument();
    });
  });
});
