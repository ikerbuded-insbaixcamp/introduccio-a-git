document.querySelectorAll('#taskTable tr').forEach(row => {
    row.addEventListener('click', () => {
        row.style.textDecoration = 'line-through';
        row.style.color = 'gray';
        console.log("Tarea marcada como completada.");
    });
});