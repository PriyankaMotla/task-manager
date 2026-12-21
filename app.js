const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const taskRoutes = require("./routes/taskRoutes");
app.use("/api/tasks", taskRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).send({ message: "API route not found" });
});

app.listen(port, (err) => {
    if (err) {
        return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
});



module.exports = app;