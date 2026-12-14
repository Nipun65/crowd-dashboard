import { DateField } from './DateField';

export const PageHeader = ({ title }: { title: string }) => (
  <header className="page-header">
    <h1>{title}</h1>
    <DateField />
  </header>
);
