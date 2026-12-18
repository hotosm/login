import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../shared/Avatar';
import RowActions, { type RowAction } from './RowActions';

interface ListRowProps {
  avatar: { image?: string | null; name: string };
  title: string;
  /** In-app path the title links to; plain text when absent. */
  href?: string;
  /** Router state passed along with `href`. */
  hrefState?: unknown;
  badges?: ReactNode;
  /** Secondary line(s) under the title. */
  secondary?: ReactNode;
  /** The row's main button, left of the "⋯" menu. */
  primaryAction?: ReactNode;
  actions?: RowAction[];
}

// One full-width row of an admin list: avatar, title, badges and details on
// the left; the primary action and "⋯" menu on the right (below on mobile).
function ListRow({
  avatar,
  title,
  href,
  hrefState,
  badges,
  secondary,
  primaryAction,
  actions = [],
}: ListRowProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-3 px-3 hover:bg-hot-gray-50 transition-colors">
      <div className="flex items-start gap-3 min-w-0 flex-1">
        <Avatar
          image={avatar.image}
          name={avatar.name}
          className="flex-shrink-0 [--size:2.5rem]"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            {href ? (
              <Link
                to={href}
                state={hrefState}
                className="text-sm font-medium text-hot-gray-900 hover:underline truncate"
              >
                {title}
              </Link>
            ) : (
              <span className="text-sm font-medium text-hot-gray-900 truncate">
                {title}
              </span>
            )}
            {badges}
          </div>
          {secondary && (
            <div className="text-xs text-hot-gray-500 flex flex-col gap-0.5 mt-0.5">
              {secondary}
            </div>
          )}
        </div>
      </div>
      {(primaryAction || actions.length > 0) && (
        <div className="flex items-center gap-2 flex-shrink-0 pl-[3.25rem] sm:pl-0">
          {primaryAction}
          <RowActions actions={actions} />
        </div>
      )}
    </div>
  );
}

export default ListRow;
