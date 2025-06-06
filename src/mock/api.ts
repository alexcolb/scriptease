export interface DataItem {
  id: number;
  name: string;
}

export async function fetchItems(): Promise<DataItem[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Item One' },
        { id: 2, name: 'Item Two' },
        { id: 3, name: 'Item Three' },
      ]);
    }, 500);
  });
}