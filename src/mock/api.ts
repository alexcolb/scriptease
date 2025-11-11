
export interface DataItem {
  id: number;
  name: string;
}

let nextId = 4;
const items: DataItem[] = [
  { id: 1, name: 'Item One' },
  { id: 2, name: 'Item Two' },
  { id: 3, name: 'Item Three' },
];

export async function fetchItems(): Promise<DataItem[]> {
  return Promise.resolve(items);
}

export async function saveItem(item: { name: string }): Promise<DataItem> {
  const newItem: DataItem = { id: nextId++, name: item.name };
  items.push(newItem);
  return Promise.resolve(newItem);
}
