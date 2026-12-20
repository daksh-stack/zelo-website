import { Link } from 'react-router-dom';

/* Visible breadcrumb trail matching BreadcrumbList schema in seo.js.
   items: [[label, path], ...] — last item is current page. */
export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map(([label, path], i) => (
          <li key={path + label}>
            {i < items.length - 1 ? <Link to={path}>{label}</Link> : <span aria-current="page">{label}</span>}
            {i < items.length - 1 && <span aria-hidden="true"> / </span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
