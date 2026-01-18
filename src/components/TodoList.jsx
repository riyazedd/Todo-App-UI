import { TodoRow } from "./TodoRow.jsx";

export function TodoList({
	todos,
	updatingIds,
	deletingIds,
	onToggle,
	onDelete,
	onSave,
}) {
	return (
		<section className="rounded-xl sm:rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden">
			<div className="border-b border-zinc-200 px-3 sm:px-4 py-3 dark:border-zinc-800">
				<h2 className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-200">
					Todos ({todos.length})
				</h2>
			</div>

			{todos.length === 0 ? (
				<div className="px-3 sm:px-4 py-8 sm:py-10 text-center text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
					No todos found for this filter.
				</div>
			) : (
				<ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
					{todos.map((t) => (
						<TodoRow
							key={t.id}
							todo={t}
							isUpdating={!!updatingIds[t.id]}
							isDeleting={!!deletingIds[t.id]}
							onToggle={() => onToggle(t.id)}
							onDelete={() => onDelete(t.id)}
							onSave={onSave}
						/>
					))}
				</ul>
			)}
		</section>
	);
}
