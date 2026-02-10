const express = require("express");
const app = express();
const fs = require("fs").promises;

app.listen(3000, () => {
    console.log("Server is running: 3000");
});


//helper function
function simulateDelay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}


//in case URL is /callback
app.get("/callback", (req,res)=>{
    setTimeout(()=>{
        const data = { id: 1, name: "Kwanmin" };
        res.json({ data });
    }, 1000);
});

//I used helper function because it makes code simpler
// However, I used setTimeout() in callback
// async
app.get("/async", async(req,res) => {
    try{
        await simulateDelay(1000)
        const data = { id: 'n01763695', name: "Kwanmin" };
        res.json({ data });
    }catch(err){
        res.status(500).json({ error: err.message });
    }
});


// in case of file
app.get("/file", async (req, res) => {
    try{
        const data = await fs.readFile("example.txt", "utf-8");
        res.json({ data });
    }catch (err) {
        res.status(500).json({ error: err,message});
    }
});


//I don't know if you wanted usto use await or then
// but I just used then()
//in case of chain
app.get("/chain", (req, res) => {
    steps = [];
    simulateDelay(500)
        .then(() => {
            steps.push("Login completed")
            return simulateDelay(500);
        })
        .then(() => {
            steps.push("Fetched user data")
            return simulateDelay(500);
        })
        .then(() => {
            steps.push("Rendered UI")
            res.json({ steps });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

//promise
app.get("/promise", (req, res) => {
    simulateDelay(1000)
        .then(() => {
            const data = { id: 'n01763695', name: "Kwanmin" };
            res.json({ data });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});