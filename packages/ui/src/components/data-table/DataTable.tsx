import React from "react";
import { Icon } from "../icon/Icon.tsx";

export interface DataTableColumn {
  key: string;
  label: React.ReactNode;
  align?: "start" | "end";
  mono?: boolean;
  rowHeader?: boolean;
}

export interface DataTableRow {
  id: string;
  cells: Record<string, React.ReactNode>;
  highlight?: boolean;
}

export interface DataTableProps {
  caption: string;
  hideCaption?: boolean;
  columns: DataTableColumn[];
  rows: DataTableRow[];
  note?: React.ReactNode;
  stacked?: boolean;
}

function dataTableCellClass(column: DataTableColumn): string {
  return [
    "ll-data-table-cell",
    column.align === "end" && "ll-data-table-cell--end",
    column.mono && "ll-data-table-cell--mono",
  ]
    .filter(Boolean)
    .join(" ");
}

export function DataTable({
  caption,
  hideCaption = false,
  columns,
  rows,
  note,
  stacked = false,
}: DataTableProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = React.useState(false);
  const [hasMore, setHasMore] = React.useState(false);
  const readEnd = (box: HTMLElement) =>
    setHasMore(box.scrollWidth - box.clientWidth - Math.abs(box.scrollLeft) > 1);

  // A tab stop and a landmark only while there is something to scroll to.
  React.useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;
    const measure = () => {
      setScrolls(box.scrollWidth > box.clientWidth);
      readEnd(box);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    if (box.firstElementChild) observer.observe(box.firstElementChild);
    return () => observer.disconnect();
  }, []);

  const markKey = (columns.find((c) => c.rowHeader) ?? columns[0])?.key;
  const hasNote = note !== undefined && note !== null && note !== false && note !== "";

  return (
    <div className={`ll-data-table${stacked ? " ll-data-table--stacked" : ""}`}>
      {(!hideCaption || hasNote) && (
        <div className="ll-data-table-head">
          {/* The real caption is in the table; this copy is for the eye. */}
          {!hideCaption && <span aria-hidden="true">{caption}</span>}
          {hasNote && <span className="ll-data-table-note">{note}</span>}
        </div>
      )}
      <div
        ref={scrollRef}
        className="ll-data-table-scroll"
        role={scrolls ? "region" : undefined}
        aria-label={scrolls ? caption : undefined}
        tabIndex={scrolls ? 0 : undefined}
        onScroll={(e) => readEnd(e.currentTarget)}
      >
        {/* Stacked rows are blocks, and a browser drops the table meaning of a
            block: the roles keep it. */}
        <table className="ll-data-table-table" role="table">
          <caption className="ll-data-table-caption">{caption}</caption>
          <thead role="rowgroup">
            <tr role="row">
              {columns.map((c) => (
                <th
                  key={c.key}
                  scope="col"
                  role="columnheader"
                  className={`${dataTableCellClass(c)} ll-data-table-th`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map((row) => (
              <tr
                key={row.id}
                role="row"
                className={`ll-data-table-row${row.highlight ? " ll-data-table-row--you" : ""}`}
              >
                {columns.map((c) => {
                  const content = (
                    <>
                      {stacked && !c.rowHeader && (
                        <span className="ll-data-table-label" aria-hidden="true">
                          {c.label}
                        </span>
                      )}
                      {row.cells[c.key]}
                      {row.highlight && c.key === markKey && (
                        <span className="ll-data-table-you"> · You</span>
                      )}
                    </>
                  );
                  return c.rowHeader ? (
                    <th
                      key={c.key}
                      scope="row"
                      role="rowheader"
                      className={`${dataTableCellClass(c)} ll-data-table-name`}
                    >
                      {content}
                    </th>
                  ) : (
                    <td key={c.key} role="cell" className={dataTableCellClass(c)}>
                      {content}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {hasMore && (
        <span className="ll-data-table-more">
          <Icon name="chevron-right" size="sm" />
        </span>
      )}
    </div>
  );
}
