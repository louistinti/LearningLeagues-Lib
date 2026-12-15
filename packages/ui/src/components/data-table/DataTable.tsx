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

export function DataTable({ caption, hideCaption = false, columns, rows, note }: DataTableProps) {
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
    <div className={`ll-data-table${hasMore ? " ll-data-table--more" : ""}`}>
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
        <table className="ll-data-table-table">
          <caption className="ll-data-table-caption">{caption}</caption>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" className={`${dataTableCellClass(c)} ll-data-table-th`}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className={`ll-data-table-row${row.highlight ? " ll-data-table-row--you" : ""}`}
              >
                {columns.map((c) => {
                  const content = (
                    <>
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
                      className={`${dataTableCellClass(c)} ll-data-table-name`}
                    >
                      {content}
                    </th>
                  ) : (
                    <td key={c.key} className={dataTableCellClass(c)}>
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
