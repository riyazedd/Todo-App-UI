import { useEffect, useMemo, useState } from "react";
import { sleep, sortTodos } from "./lib/utils.js";
import { loadTodos, saveTodos } from "./lib/storage.js";
import { applyTheme, getInitialTheme } from "./lib/theme.js";

import { Toolbar } from "./components/Toolbar.jsx";
import { AddTodoForm } from "./components/AddTodoForm.jsx";
import { TodoList } from "./components/TodoList.jsx";

export default function App() {
	const [todos, setTodos] = useState([]);
	const [filter, setFilter] = useState("all");
	const [sort, setSort] = useState("created_desc");

	const [theme, setTheme] = useState("light");

	const [loadingAdd, setLoadingAdd] = useState(false);
	const [updatingIds, setUpdatingIds] = useState({});
	const [deletingIds, setDeletingIds] = useState({});

	useEffect(() => {
		setTodos(loadTodos());
		const t = getInitialTheme();
		setTheme(t);
		applyTheme(t);
	}, []);

	useEffect(() => {
		saveTodos(todos);
	}, [todos]);

	const pendingCount = useMemo(
		() => todos.filter((t) => !t.completed).length,
		[todos],
	);

	const visibleTodos = useMemo(() => {
		const filtered =
			filter === "all"
				? todos
				: filter === "completed"
					? todos.filter((t) => t.completed)
					: todos.filter((t) => !t.completed);

		return sortTodos(filtered, sort);
	}, [todos, filter, sort]);

	function toggleTheme() {
		const next = theme === "dark" ? "light" : "dark";
		setTheme(next);
		applyTheme(next);
	}

	async function addTodo(title, dueDate) {
		const trimmed = title.trim();
		if (!trimmed) return { ok: false, error: "Todo title cannot be empty." };

		setLoadingAdd(true);
		await sleep(300);

		const todo = {
			id: crypto.randomUUID(),
			title: trimmed,
			completed: false,
			createdAt: Date.now(),
			dueDate: dueDate || undefined,
		};

		setTodos((prev) => [todo, ...prev]);
		setLoadingAdd(false);
		return { ok: true };
	}

	async function toggleComplete(id) {
		setUpdatingIds((s) => ({ ...s, [id]: true }));
		await sleep(200);

		setTodos((prev) =>
			prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
		);
		setUpdatingIds((s) => ({ ...s, [id]: false }));
	}

	async function saveEdit(id, title, dueDate) {
		const trimmed = title.trim();
		if (!trimmed) return { ok: false, error: "Todo title cannot be empty." };

		setUpdatingIds((s) => ({ ...s, [id]: true }));
		await sleep(300);

		setTodos((prev) =>
			prev.map((t) =>
				t.id === id
					? { ...t, title: trimmed, dueDate: dueDate || undefined }
					: t,
			),
		);

		setUpdatingIds((s) => ({ ...s, [id]: false }));
		return { ok: true };
	}

	async function deleteTodo(id) {
		setDeletingIds((s) => ({ ...s, [id]: true }));
		await sleep(250);

		setTodos((prev) => prev.filter((t) => t.id !== id));
		setDeletingIds((s) => ({ ...s, [id]: false }));
	}

	return (
		<div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50">
			<main className="mx-auto w-full max-w-3xl px-3 py-4 sm:px-4 sm:py-6 md:px-6 md:py-8 lg:px-8">
				<div className="space-y-4 md:space-y-6">
					<header className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
						<div>
							<h1 className="text-2xl font-semibold tracking-tight">
								Todo App
							</h1>
							<p className="text-sm text-zinc-600 dark:text-zinc-300">
								Pending: <span className="font-medium">{pendingCount}</span>
							</p>
						</div>

						<Toolbar
							filter={filter}
							setFilter={setFilter}
							sort={sort}
							setSort={setSort}
							theme={theme}
							toggleTheme={toggleTheme}
						/>
					</header>

					<AddTodoForm onAdd={addTodo} loading={loadingAdd} />

					<TodoList
						todos={visibleTodos}
						updatingIds={updatingIds}
						deletingIds={deletingIds}
						onToggle={toggleComplete}
						onDelete={deleteTodo}
						onSave={saveEdit}
					/>
				</div>
			</main>
		</div>
	);
}
