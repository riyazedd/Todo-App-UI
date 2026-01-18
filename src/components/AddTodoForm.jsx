import { useState } from "react";

export function AddTodoForm({ onAdd, loading }) {
	const [title, setTitle] = useState("");
	const [dueDate, setDueDate] = useState("");
	const [error, setError] = useState("");

	async function handleSubmit(e) {
		e.preventDefault();
		setError("");

		const res = await onAdd(title, dueDate || undefined);
		if (!res.ok) {
			setError(res.error);
			return;
		}

		setTitle("");
		setDueDate("");
	}

	return (
		<section className="rounded-xl sm:rounded-2xl border border-zinc-200 bg-white p-3 sm:p-4 md:p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
			<form
				onSubmit={handleSubmit}
				className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4"
			>
				<div className="flex-1">
					<label className="mb-1 block text-sm font-medium" htmlFor="todo">
						New todo
					</label>
					<input
						id="todo"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						placeholder="e.g., Finish assignment"
						className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:focus:ring-zinc-700"
					/>
					{error ? <p className="mt-1 text-sm text-red-600">{error}</p> : null}
				</div>

				<div className="sm:w-44">
					<label className="mb-1 block text-sm font-medium" htmlFor="due">
						Due date (optional)
					</label>
					<input
						id="due"
						type="date"
						value={dueDate}
						onChange={(e) => setDueDate(e.target.value)}
						className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
					/>
				</div>

				<button
					type="submit"
					disabled={loading}
					className="w-full sm:w-auto rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 whitespace-nowrap"
				>
					{loading ? "Adding..." : "Add"}
				</button>
			</form>
		</section>
	);
}
