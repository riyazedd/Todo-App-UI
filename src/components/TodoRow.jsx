import { useState } from "react";

export function TodoRow({
	todo,
	isUpdating,
	isDeleting,
	onToggle,
	onDelete,
	onSave,
}) {
	const [isEditing, setIsEditing] = useState(false);
	const [title, setTitle] = useState(todo.title);
	const [dueDate, setDueDate] = useState(todo.dueDate ?? "");
	const [error, setError] = useState("");

	async function handleSave() {
		setError("");
		const res = await onSave(todo.id, title, dueDate || undefined);
		if (!res.ok) {
			setError(res.error);
			return;
		}
		setIsEditing(false);
	}

	return (
		<li className="px-3 sm:px-4 py-2 sm:py-3">
			<div className="flex items-start gap-2 sm:gap-3">
				<input
					type="checkbox"
					checked={todo.completed}
					onChange={onToggle}
					disabled={isUpdating || isDeleting}
					className="mt-1 h-4 w-4 accent-zinc-900 disabled:opacity-60 dark:accent-white"
					aria-label="Toggle completed"
				/>

				<div className="min-w-0 flex-1">
					{!isEditing ? (
						<>
							<div className="flex flex-wrap items-center gap-1 sm:gap-2">
								<p
									className={[
										"truncate text-xs sm:text-sm font-medium",
										todo.completed
											? "line-through text-zinc-500 dark:text-zinc-400"
											: "",
									].join(" ")}
								>
									{todo.title}
								</p>

								{todo.dueDate ? (
									<span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 whitespace-nowrap">
										Due: {todo.dueDate}
									</span>
								) : null}
							</div>

							<p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
								{isUpdating
									? "Saving..."
									: todo.completed
										? "Completed"
										: "Pending"}
							</p>
						</>
					) : (
						<div className="space-y-2">
							<div className="grid gap-2 sm:grid-cols-[1fr_140px]">
								<input
									value={title}
									onChange={(e) => setTitle(e.target.value)}
									className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs sm:text-sm dark:border-zinc-800 dark:bg-zinc-900"
									placeholder="Todo title"
								/>
								<input
									type="date"
									value={dueDate}
									onChange={(e) => setDueDate(e.target.value)}
									className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs sm:text-sm dark:border-zinc-800 dark:bg-zinc-900"
								/>
							</div>
							{error ? (
								<p className="text-xs sm:text-sm text-red-600">{error}</p>
							) : null}
						</div>
					)}
				</div>

				<div className="flex shrink-0 items-center gap-1 sm:gap-2 flex-wrap">
					{!isEditing ? (
						<button
							type="button"
							onClick={() => {
								setTitle(todo.title);
								setDueDate(todo.dueDate ?? "");
								setError("");
								setIsEditing(true);
							}}
							disabled={isUpdating || isDeleting}
							className="rounded-lg border border-zinc-200 bg-white px-2 sm:px-3 py-1 sm:py-2 text-xs hover:bg-zinc-50 disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800"
						>
							Edit
						</button>
					) : (
						<>
							<button
								type="button"
								onClick={handleSave}
								disabled={isUpdating || isDeleting}
								className="rounded-lg bg-zinc-900 px-2 sm:px-3 py-1 sm:py-2 text-xs text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
							>
								{isUpdating ? "Saving..." : "Save"}
							</button>

							<button
								type="button"
								onClick={() => {
									setIsEditing(false);
									setError("");
									setTitle(todo.title);
									setDueDate(todo.dueDate ?? "");
								}}
								disabled={isUpdating || isDeleting}
								className="rounded-lg border border-zinc-200 bg-white px-2 sm:px-3 py-1 sm:py-2 text-xs hover:bg-zinc-50 disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800"
							>
								Cancel
							</button>
						</>
					)}

					<button
						type="button"
						onClick={onDelete}
						disabled={isUpdating || isDeleting}
						className="rounded-lg border border-red-200 bg-white px-2 sm:px-3 py-1 sm:py-2 text-xs text-red-700 hover:bg-red-50 disabled:opacity-60 dark:border-red-900/50 dark:bg-zinc-900 dark:text-red-300 dark:hover:bg-red-950/30"
					>
						{isDeleting ? "Deleting..." : "Delete"}
					</button>
				</div>
			</div>
		</li>
	);
}
