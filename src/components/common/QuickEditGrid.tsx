import {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type QuickEditGridEditor = "text" | "number" | "select";

type RowKey = string | number;

export interface QuickEditGridColumn<T extends { id: RowKey }> {
  key: keyof T;
  header: string;
  width?: string;
  editable?: boolean;
  editor?: QuickEditGridEditor;
  options?: Array<{ label: string; value: string }>;
  placeholder?: string;
  render?: (value: T[keyof T], row: T, rowIndex: number) => ReactNode;
}

export interface QuickEditGridBulkAction<T extends { id: RowKey }> {
  label: string;
  icon?: ReactNode;
  onClick: (rows: T[]) => void;
}

export interface QuickEditGridProps<T extends { id: RowKey }> {
  title?: string;
  columns: QuickEditGridColumn<T>[];
  data: T[];
  onChange?: (rows: T[]) => void;
  bulkActions?: QuickEditGridBulkAction<T>[];
  emptyState?: ReactNode;
}

interface ActiveCell {
  rowIndex: number;
  colIndex: number;
}

export function QuickEditGrid<T extends { id: RowKey }>(
  {
    title,
    columns,
    data,
    onChange,
    bulkActions,
    emptyState,
  }: QuickEditGridProps<T>,
) {
  const [rows, setRows] = useState<T[]>(data);
  const [selected, setSelected] = useState<Set<RowKey>>(new Set());
  const [activeCell, setActiveCell] = useState<ActiveCell | null>(null);
  const cellRefs = useRef(new Map<string, HTMLTableCellElement>());

  useEffect(() => {
    setRows(data);
    setSelected((prev) => {
      const validIds = new Set<RowKey>(data.map((row) => row.id));
      const next = new Set<RowKey>();
      prev.forEach((value) => {
        if (validIds.has(value)) {
          next.add(value);
        }
      });
      return next;
    });
  }, [data]);

  const selectedRows = useMemo(
    () => rows.filter((row) => selected.has(row.id)),
    [rows, selected],
  );

  const everyRowSelected = useMemo(
    () => rows.length > 0 && rows.every((row) => selected.has(row.id)),
    [rows, selected],
  );

  const registerCellRef = useCallback(
    (rowIndex: number, colIndex: number, node: HTMLTableCellElement | null) => {
      const key = `${rowIndex}-${colIndex}`;
      if (node) {
        cellRefs.current.set(key, node);
      } else {
        cellRefs.current.delete(key);
      }
    },
    [],
  );

  const focusCell = useCallback((rowIndex: number, colIndex: number) => {
    const key = `${rowIndex}-${colIndex}`;
    const node = cellRefs.current.get(key);
    node?.focus();
  }, []);

  const clampIndex = useCallback(
    (value: number, max: number) => Math.max(0, Math.min(max, value)),
    [],
  );

  const moveFocus = useCallback(
    (rowIndex: number, colIndex: number) => {
      const safeRow = clampIndex(rowIndex, rows.length - 1);
      const safeCol = clampIndex(colIndex, columns.length - 1);
      focusCell(safeRow, safeCol);
      setActiveCell({ rowIndex: safeRow, colIndex: safeCol });
    },
    [clampIndex, columns.length, focusCell, rows.length],
  );

  const handleCellNavigation = useCallback(
    (
      event: React.KeyboardEvent<HTMLTableCellElement>,
      rowIndex: number,
      colIndex: number,
    ) => {
      switch (event.key) {
        case "ArrowRight":
          event.preventDefault();
          moveFocus(rowIndex, colIndex + 1);
          return;
        case "ArrowLeft":
          event.preventDefault();
          moveFocus(rowIndex, colIndex - 1);
          return;
        case "ArrowUp":
          event.preventDefault();
          moveFocus(rowIndex - 1, colIndex);
          return;
        case "ArrowDown":
          event.preventDefault();
          moveFocus(rowIndex + 1, colIndex);
          return;
        case "Enter":
          event.preventDefault();
          if (columns[colIndex]?.editable) {
            setActiveCell({ rowIndex, colIndex });
          }
          return;
        default:
          return;
      }
    },
    [columns, moveFocus],
  );

  const updateRowValue = useCallback(
    (rowIndex: number, column: QuickEditGridColumn<T>, value: string) => {
      setRows((prev) => {
        const next = [...prev];
        const current = { ...next[rowIndex] };
        const editorType = column.editor ?? "text";
        const castValue =
          editorType === "number" ? (value === "" ? "" : Number(value)) : value;
        (current as Record<string, unknown>)[column.key as string] = castValue;
        next[rowIndex] = current;
        onChange?.(next);
        return next;
      });
    },
    [onChange],
  );

  const exitEditMode = useCallback(() => setActiveCell(null), []);

  const handleEditorKeyDown = useCallback(
    (
      event: React.KeyboardEvent<HTMLInputElement | HTMLSelectElement>,
      rowIndex: number,
      colIndex: number,
    ) => {
      if (event.key === "Enter") {
        event.preventDefault();
        exitEditMode();
        moveFocus(rowIndex + 1, colIndex);
      } else if (event.key === "Escape") {
        event.preventDefault();
        exitEditMode();
        moveFocus(rowIndex, colIndex);
      }
    },
    [exitEditMode, moveFocus],
  );

  const handleSelectRow = useCallback((rowId: RowKey) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(rowId)) {
        next.delete(rowId);
      } else {
        next.add(rowId);
      }
      return next;
    });
  }, []);

  const handleSelectAll = useCallback((checked: boolean) => {
    if (checked) {
      setSelected(new Set(rows.map((row) => row.id)));
    } else {
      setSelected(new Set());
    }
  }, [rows]);

  const emitBulkAction = useCallback(
    (action: QuickEditGridBulkAction<T>) => {
      if (selectedRows.length === 0) {
        return;
      }
      action.onClick(selectedRows);
    },
    [selectedRows],
  );

  const renderEditor = (
    column: QuickEditGridColumn<T>,
    row: T,
    rowIndex: number,
    colIndex: number,
  ) => {
    const editorType = column.editor ?? "text";
    const currentValue = row[column.key] ?? "";

    if (editorType === "select" && column.options) {
      return (
        <select
          className="w-full rounded border border-emerald-500/40 bg-slate-900 px-1 py-0.5 text-[11px] text-slate-50 focus:border-emerald-400 focus:outline-none"
          value={String(currentValue)}
          onChange={(event) => updateRowValue(rowIndex, column, event.target.value)}
          onBlur={exitEditMode}
          onKeyDown={(event) => handleEditorKeyDown(event, rowIndex, colIndex)}
          autoFocus
        >
          {column.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
    }

    return (
      <input
        className="w-full rounded border border-emerald-500/40 bg-slate-900 px-1 py-0.5 text-[11px] text-slate-50 focus:border-emerald-400 focus:outline-none"
        type={editorType === "number" ? "number" : "text"}
        placeholder={column.placeholder}
        value={String(currentValue)}
        onChange={(event) => updateRowValue(rowIndex, column, event.target.value)}
        onBlur={exitEditMode}
        onKeyDown={(event) => handleEditorKeyDown(event, rowIndex, colIndex)}
        autoFocus
      />
    );
  };

  if (!rows.length && emptyState) {
    return <div className="text-xs text-slate-400">{emptyState}</div>;
  }

  return (
    <div className="space-y-2 rounded-2xl border border-slate-800 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.95),_rgba(2,6,23,0.9))] p-4 shadow-[0_25px_45px_rgba(2,6,23,0.65)]">
      <div className="flex items-center justify-between">
        <div>
          {title && <p className="font-semibold leading-tight text-slate-100">{title}</p>}
          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
            {rows.length} dòng · {selectedRows.length} chọn
          </p>
        </div>
        {bulkActions && bulkActions.length > 0 && (
          <div className="flex items-center gap-2">
            {bulkActions.map((action) => (
              <button
                key={action.label}
                type="button"
                disabled={selectedRows.length === 0}
                onClick={() => emitBulkAction(action)}
                className="inline-flex items-center gap-1 rounded border border-emerald-500/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-200 transition hover:border-emerald-300 hover:text-white disabled:cursor-not-allowed disabled:border-slate-700 disabled:text-slate-600"
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="max-h-[540px] overflow-auto rounded-xl border border-slate-800">
        <table className="min-w-full border-collapse text-[11px] text-slate-100" role="grid">
          <thead className="sticky top-0 bg-slate-900/90 backdrop-blur">
            <tr>
              <th className="w-8 border-b border-slate-800 px-2 py-2 text-left text-[10px] uppercase tracking-[0.2em] text-slate-500">
                <input
                  type="checkbox"
                  className="h-3.5 w-3.5 accent-emerald-400"
                  checked={everyRowSelected}
                  onChange={(event) => handleSelectAll(event.target.checked)}
                  aria-label="Select all rows"
                />
              </th>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className="border-b border-slate-800 px-2 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400"
                  style={{ width: column.width }}
                  scope="col"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={row.id}
                className={
                  selected.has(row.id)
                    ? "bg-emerald-500/5"
                    : rowIndex % 2 === 0
                      ? "bg-slate-900/40"
                      : "bg-slate-950/30"
                }
              >
                <td className="border border-slate-800 px-2 py-1 align-middle">
                  <input
                    type="checkbox"
                    className="h-3.5 w-3.5 accent-emerald-400"
                    checked={selected.has(row.id)}
                    onChange={() => handleSelectRow(row.id)}
                    aria-label={`Select row ${rowIndex + 1}`}
                  />
                </td>
                {columns.map((column, colIndex) => {
                  const isEditing =
                    activeCell?.rowIndex === rowIndex && activeCell?.colIndex === colIndex;
                  const displayValue = column.render
                    ? column.render(row[column.key], row, rowIndex)
                    : row[column.key];

                  return (
                    <td
                      key={`${row.id}-${String(column.key)}`}
                      ref={(node) => registerCellRef(rowIndex, colIndex, node)}
                      tabIndex={0}
                      role="gridcell"
                      className={`${
                        isEditing ? "ring-1 ring-emerald-400/80" : "ring-0"
                      } border border-slate-800 px-2 py-1 text-[11px] text-slate-100 focus:outline-none`}
                      onClick={() =>
                        column.editable && setActiveCell({ rowIndex, colIndex })
                      }
                      onKeyDown={(event) =>
                        !isEditing && handleCellNavigation(event, rowIndex, colIndex)
                      }
                    >
                      {isEditing && column.editable
                        ? renderEditor(column, row, rowIndex, colIndex)
                        : (
                          <span className="block truncate text-[11px] text-slate-100">
                            {displayValue as ReactNode}
                          </span>
                          )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
