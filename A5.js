var tasks = [
    { type: "email", address: "test@test.com" },
    { type: "log", message: "User logged in" }
];
function processTask(task) {
    if (task.type === "email") {
        return "Sent email to ".concat(task.address);
    }
    else if (task.type === "log") {
        return "Log: ".concat(task.message);
    }
    return "Unknown task type";
}
// Process all tasks
tasks.forEach(function (task) {
    console.log(processTask(task));
});
