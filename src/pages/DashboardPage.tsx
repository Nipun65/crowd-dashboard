import { DemographicsChart } from '../components/organisms/DemographicsChart';
import { DemographicsDonut } from '../components/organisms/DemographicsDonut';
import { OccupancyCards } from '../components/organisms/OccupancyCards';
import { OccupancyChart } from '../components/organisms/OccupancyChart';
import { PageHeader } from '../components/molecules/PageHeader';

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Overview" />
      <h2>Occupancy</h2>
      <OccupancyCards />
      <OccupancyChart />
      <h2>Demographics</h2>
      <div className="demographics">
        <DemographicsDonut />
        <DemographicsChart />
      </div>
    </>
  );
}
