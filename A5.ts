type EmailTask = { type: "email"; address: string };
type LogTask = { type: "log"; message: string };
type Task = EmailTask | LogTask;

const tasks: Task[] = [
  { type: "email", address: "test@test.com" },
  { type: "log", message: "User logged in" }
];

function processTask(task: Task): string {
  if (task.type === "email") {
    return `Sent email to ${task.address}`;
  } else if (task.type === "log") {
    return `Log: ${task.message}`;
  }
  return "Unknown task type";
}

// Process all tasks
tasks.forEach(task => {
  console.log(processTask(task));
});
