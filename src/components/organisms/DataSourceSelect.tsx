import { useSyncExternalStore } from 'react';
import {
  getDataSource,
  getDataSourceVersion,
  setDataSource,
  subscribeDataSource,
} from '../../api'; // adjust path to your api file

// Use this in any screen that fetches: add `version` to your effect deps / query key
export function useDataSourceVersion() {
  return useSyncExternalStore(subscribeDataSource, getDataSourceVersion);
}

export function DataSourceSelect() {
  const source = useSyncExternalStore(subscribeDataSource, getDataSource);

  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <select value={source} className="site" onChange={(e) => setDataSource(e.target.value as 'mock' | 'real')}>
        <option value="mock">
          Sample data
        </option>
        <option value="real">
          Live API
        </option>
      </select>
    </label>
  );
}