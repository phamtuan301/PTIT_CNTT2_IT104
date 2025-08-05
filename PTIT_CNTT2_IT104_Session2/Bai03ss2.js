const typeConsole = (type = "log") => {
   console[type](`Day la type: ${type}`);
};
typeConsole("log");
typeConsole("error");
typeConsole("warn");
typeConsole();