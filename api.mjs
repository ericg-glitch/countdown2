import express from "express";
import cors from "cors";

const app = express(); 

app.use(cors()); 
app.use(express.json()); 


app.use(express.static('.')); // added this line to tell Express to look in current folder for frontend files

// I commented this part out because it wasnt working for me
// app.get("/", (request, response) => {
//    response.json({ info: "An API that includes CORS headers." });
// });

// Listen for requests on port 3000
app.listen(3000, () => {
    console.log("API listening on port 3000");
});