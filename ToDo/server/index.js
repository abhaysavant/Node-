let express = require("express");
let cors = require("cors");
let fs = require("fs").promises;

let app = express();
let port = 5000;

app.use(cors());
app.use(express.json());

app.get("/allTodos", async (req, res) => {

    try {
        let { status, priority } = req.query;

        let data = await fs.readFile("database.json", "utf-8");
        let todos = JSON.parse(data);


        if (status) {
            todos = todos.filter((v) => v.status == status);
        }
        if (priority) {
            todos = todos.filter((v) => v.priority == priority);
        }


        res.json({ message: "Todos Fetched Successfully", success: true, todos });


    } catch (err) {

    }
})


app.post("/addTodo", async (req, res) => {
    try {

        let { title, priority } = req.body;

        if (!title || !priority) {
            return res.json({ message: "All fields are required", success: false });
        }

        let data = await fs.readFile("database.json", "utf-8");
        let todos = JSON.parse(data);

        let newTodo = {
            ...req.body,
            id: Date.now(),
            status: "Pending"
        }

        todos.push(newTodo);

        await fs.writeFile("database.json", JSON.stringify(todos, null, 2));

        res.json({ message: "Todo Added Successfully", success: true });
    } catch (err) {
        res.json({ message: err.message, success: false });
    }
});


app.delete("/deleteTodo/:id", async (req, res) => {
    try {
        let id = req.params.id;

        let data = await fs.readFile("database.json", "utf-8");
        let todos = JSON.parse(data);

        let idx = todos.findIndex((v) => v.id == id);

        if (idx === -1) {
            return res.json({ message: "Todo not found", success: false });
        }

        todos.splice(idx, 1);

        await fs.writeFile("database.json", JSON.stringify(todos, null, 2));

        res.json({ message: "Todo Deletes Successfully", success: true });
    } catch (err) {
        res.json({ message: err.message, success: false });
    }
});


app.post("/updateTodo/:id", async (req, res) => {
    try {
        let id = req.params.id;

        let data = await fs.readFile("database.json", "utf-8");
        let todos = JSON.parse(data);

        let todo = todos.findIndex((v) => v.id == id);

        if (todo === -1) {
            return res.json({ message: "Todo not found", success: false });
        }

        todos[todo].status = todos[todo].status == "Pending" ? "Completed" : "Pending";

        await fs.writeFile("database.json", JSON.stringify(todos, null, 2));

        res.json({ message: "Todo Updated Successfully", success: true });

    } catch (err) {
        res.json({ message: err.message, success: false });
    }
})


app.listen(port, () => {
    console.log("Server is Runnig on port 5000");
});