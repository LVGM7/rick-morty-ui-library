export interface TableAction<T> {
  action: 'view' | 'delete';
  row: T;
}