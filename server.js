const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let shipments = [];

app.post("/add-shipment", (req,res)=>{
    const shipment = {
        id: Date.now(),
        origin: req.body.origin,
        destination: req.body.destination,
        status: "Dispatched"
    };
    shipments.push(shipment);
    res.send({message:"Shipment added"});
});

app.post("/update-status", (req,res)=>{
    const {id, status} = req.body;
    shipments = shipments.map(s =>
        s.id === id ? {...s, status} : s
    );
    res.send({message:"Status updated"});
});

app.get("/shipments",(req,res)=>{
    res.send(shipments);
});

app.listen(3000,()=>console.log("SCM tracker running on port 3000"));