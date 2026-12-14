import { Trash2, Bookmark } from 'lucide-react';

export interface SavedRecord {
  id: string;
  title: string;
  summary: string;
  detail: string;
  createdAt: string;
}

interface SavedHistoryProps {
  records: SavedRecord[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function SavedHistory({
  records,
  onDelete,
  onClearAll,
}: SavedHistoryProps) {
  return (
    <section
      id="saved-history"
      aria-label="최근 계산 저장 기록"
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
            최근 계산 기록
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            저장한 결과는 브라우저에 보관되며 언제든 비교할 수 있습니다.
          </p>
        </div>
        {records.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="min-h-[38px] rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            전체 삭제
          </button>
        )}
      </div>

      {records.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-8 px-4 text-center dark:border-slate-800 dark:bg-slate-950/40">
          <Bookmark
            className="h-6 w-6 text-slate-400 dark:text-slate-500 mb-2"
            aria-hidden="true"
          />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            아직 저장된 계산 기록이 없습니다
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            계산기 결과 하단의 &lsquo;계산 결과 저장&rsquo; 버튼을 누르면 여기에 기록됩니다.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {records.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {item.title}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.createdAt}</span>
                </div>
                <p className="font-mono-num text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                  {item.summary}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {item.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDelete(item.id)}
                aria-label={`${item.title} 기록 (${item.summary}) 삭제`}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400 transition-colors cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
