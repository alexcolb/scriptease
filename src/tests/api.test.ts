import { describe, it, expect, beforeEach } from 'vitest';
import { fetchItems, saveItem } from '../mock/api';

describe('API Functions', () => {
  beforeEach(() => {
    // Reset the items array state if needed
    // Note: Since items is module-scoped, it persists between tests
  });

  describe('fetchItems', () => {
    it('returns a promise with initial items', async () => {
      const items = await fetchItems();
      
      expect(items).toHaveLength(3);
      expect(items[0]).toEqual({ id: 1, name: 'Item One' });
      expect(items[1]).toEqual({ id: 2, name: 'Item Two' });
      expect(items[2]).toEqual({ id: 3, name: 'Item Three' });
    });

    it('returns consistent data on multiple calls', async () => {
      const items1 = await fetchItems();
      const items2 = await fetchItems();
      
      expect(items1).toEqual(items2);
    });
  });

  describe('saveItem', () => {
    it('saves a new item and returns it with an ID', async () => {
      const newItem = await saveItem({ name: 'New Test Item' });
      
      expect(newItem).toHaveProperty('id');
      expect(newItem.name).toBe('New Test Item');
      expect(typeof newItem.id).toBe('number');
    });

    it('increments ID for each new item', async () => {
      const item1 = await saveItem({ name: 'First Item' });
      const item2 = await saveItem({ name: 'Second Item' });
      
      expect(item2.id).toBe(item1.id + 1);
    });

    it('adds item to the items array', async () => {
      const initialItems = await fetchItems();
      const initialCount = initialItems.length;
      
      await saveItem({ name: 'Added Item' });
      
      const updatedItems = await fetchItems();
      expect(updatedItems).toHaveLength(initialCount + 1);
      expect(updatedItems[updatedItems.length - 1].name).toBe('Added Item');
    });

    it('handles empty name string', async () => {
      const newItem = await saveItem({ name: '' });
      
      expect(newItem.name).toBe('');
      expect(newItem).toHaveProperty('id');
    });

    it('handles special characters in name', async () => {
      const specialName = '<script>alert("test")</script>';
      const newItem = await saveItem({ name: specialName });
      
      expect(newItem.name).toBe(specialName);
    });
  });
});
