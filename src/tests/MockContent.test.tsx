import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MockContent from '../components/MockContent';

describe('MockContent', () => {
  const mockItems = [
    { id: 1, name: 'Item One' },
    { id: 2, name: 'Item Two' },
    { id: 3, name: 'Item Three' },
  ];

  it('renders the title correctly', () => {
    render(<MockContent items={mockItems} />);
    
    expect(screen.getByText('Fetched Items')).toBeInTheDocument();
  });

  it('renders all items in a list', () => {
    render(<MockContent items={mockItems} />);
    
    expect(screen.getByText('Item One')).toBeInTheDocument();
    expect(screen.getByText('Item Two')).toBeInTheDocument();
    expect(screen.getByText('Item Three')).toBeInTheDocument();
  });

  it('renders empty list when no items provided', () => {
    render(<MockContent items={[]} />);
    
    expect(screen.getByText('Fetched Items')).toBeInTheDocument();
    const listItems = screen.queryAllByRole('listitem');
    expect(listItems).toHaveLength(0);
  });

  it('handles items with special characters', () => {
    const specialItems = [
      { id: 1, name: 'Item with "quotes"' },
      { id: 2, name: 'Item with <tags>' },
      { id: 3, name: 'Item with & symbols' },
    ];
    
    render(<MockContent items={specialItems} />);
    
    expect(screen.getByText('Item with "quotes"')).toBeInTheDocument();
    expect(screen.getByText('Item with <tags>')).toBeInTheDocument();
    expect(screen.getByText('Item with & symbols')).toBeInTheDocument();
  });

  it('uses item IDs as keys correctly', () => {
    const { container } = render(<MockContent items={mockItems} />);
    
    const listItems = container.querySelectorAll('li');
    expect(listItems).toHaveLength(3);
    
    // Verify each item is rendered
    mockItems.forEach(item => {
      expect(screen.getByText(item.name)).toBeInTheDocument();
    });
  });

  it('handles duplicate names with different IDs', () => {
    const duplicateItems = [
      { id: 1, name: 'Duplicate Name' },
      { id: 2, name: 'Duplicate Name' },
      { id: 3, name: 'Unique Name' },
    ];
    
    render(<MockContent items={duplicateItems} />);
    
    const duplicateElements = screen.getAllByText('Duplicate Name');
    expect(duplicateElements).toHaveLength(2);
    expect(screen.getByText('Unique Name')).toBeInTheDocument();
  });
});
