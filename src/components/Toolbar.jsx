function Chip({ active, onClick, children }) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={[
				"rounded-full px-3 py-1 text-sm transition",
				active
					? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
					: "bg-zinc-100 text-zinc-800 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800",
			].join(" ")}
		>
			{children}
		</button>
	);
}

export function Toolbar({
	filter,
	setFilter,
	sort,
	setSort,
	theme,
	toggleTheme,
}) {
	const primaryColor = "var(--primary-color)";

	return (
		<div className="flex flex-col gap-3 sm:gap-4 sm:items-end">
			<div className="flex flex-wrap items-center gap-2 md:gap-3">
				<Chip active={filter === "all"} onClick={() => setFilter("all")}>
					All
				</Chip>
				<Chip
					active={filter === "pending"}
					onClick={() => setFilter("pending")}
				>
					Pending
				</Chip>
				<Chip
					active={filter === "completed"}
					onClick={() => setFilter("completed")}
				>
					Completed
				</Chip>

				<button
					type="button"
					onClick={toggleTheme}
					className="ml-1 rounded-full border border-zinc-200 bg-gray-100 px-3 py-1 text-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-900"
					aria-label="Toggle dark mode"
				>
					{theme === "dark" ? "☀️" : "🌙"}
				</button>
			</div>

			<div className="flex items-center gap-2">
				<label
					className="text-sm text-zinc-600 dark:text-zinc-300"
					htmlFor="sort"
				>
					Sort
				</label>
				<select
					id="sort"
					value={sort}
					onChange={(e) => setSort(e.target.value)}
					className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-900"
				>
					<option value="created_desc">Created (newest)</option>
					<option value="created_asc">Created (oldest)</option>
					<option value="due_asc">Due (soonest)</option>
					<option value="due_desc">Due (latest)</option>
				</select>
			</div>
		</div>
	);
}
