import { EntriesTable } from '../components/organisms/EntriesTable';
import { PageHeader } from '../components/molecules/PageHeader';

export default function EntriesPage() {
  return (
    <>
      {/* The design titles this page "Overview". */}
      <PageHeader title="Overview" />
      <EntriesTable />
    </>
  );
}
