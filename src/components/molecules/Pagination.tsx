import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { pageItems } from '../../utils/pagination';
import { Icon } from '../atoms/Icon';

interface Props { page: number; totalPages: number; onChange: (page: number) => void }

export const Pagination = ({ page, totalPages, onChange }: Props) => (
  <nav className="pagination" aria-label="Pagination">
    <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onChange(page - 1)}>
      <Icon icon={ArrowLeft01Icon} size={16} />
    </button>
    {pageItems(page, totalPages).map((item, i) =>
      item === null ? <span key={`gap${i}`}>…</span> : (
        <button type="button" key={item} aria-current={item === page ? 'page' : undefined} onClick={() => onChange(item)}>
          {item}
        </button>
      ),
    )}
    <button type="button" aria-label="Next page" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
      <Icon icon={ArrowRight01Icon} size={16} />
    </button>
  </nav>
);
