export function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function dueNum(d) {
  return d ? new Date(d + "T00:00:00").getTime() : Number.POSITIVE_INFINITY;
}

export function sortTodos(todos, sort) {
  const copy = [...todos];
  switch (sort) {
    case "created_asc":
      return copy.sort((a, b) => a.createdAt - b.createdAt);
    case "created_desc":
      return copy.sort((a, b) => b.createdAt - a.createdAt);
    case "due_asc":
      return copy.sort((a, b) => dueNum(a.dueDate) - dueNum(b.dueDate));
    case "due_desc":
      return copy.sort((a, b) => dueNum(b.dueDate) - dueNum(a.dueDate));
    default:
      return copy;
  }
}
