let express = require("express");
let fs = require("fs").promises;

let app = express();
let Port = 5000;


app.use(express.json());


app.get("/all_Data" , async(req, res)=>{
    try{
        let data = await fs.readFile("Datastore.json" , "utf-8")
        let result = JSON.parse(data);
        res.json({message : "Data fetched successfully" , result});

    }catch(err){
        res.json({message : err.message});
    }
    
});

app.post("/add_Data" , async(req, res)=>{
    try{

        let {name , email , password} = req.body;
        if(!name || !email || !password){
            return res.json({message:"All fields are required", success:false});
        }

        let data = await fs.readFile("Datastore.json" , "utf-8");
        let result = JSON.parse(data);

        let existUser = result.find((user)=> user.email === email);

        if(existUser){
            return res.json({message:"User already exists" , success:false});
        }

        let obj = {
            ...req.body,
            id : Date.now()
        }

        result.push(obj);

        await fs.writeFile("Datastore.json" , JSON.stringify(result , null , 2));

        res.json({message : "Data added successfully" , success: true});
    }catch(err){
        res.json({message : err.message , success : false});
    }
})


app.post("/update_Data/:id" , async(req,res)=>{
    try{
        let id = req.params.id;
        let data = await fs.readFile("./Datastore.json", "utf-8");
        let result = JSON.parse(data);

        let userIndex = result.findIndex((v)=> v.id == id);

        result[userIndex] = {
            ...result[userIndex],
            ...req.body
        };

        await fs.writeFile("./Datastore.json" , JSON.stringify(result , null , 2));
        res.json({message: "data updated successfully" , success: true});
    }catch(e){
        res.json({message: e.message , success: false});
    }
});



app.delete("/delete/:id", async(req,res)=>{
    try{

        let id = req.params.id;

        let data = await fs.readFile("./Datastore.json" , "utf-8");

        let result = JSON.parse(data);

        let filterId = result.findIndex((v)=> v.id == id);

        result.splice(filterId,1);

        await fs.writeFile("./Datastore.json" , JSON.stringify(result , null , 2));

        res.json({message: "User deleted successfully" , success:true});


    }catch(e){

        res.json({message:e.message , success:false});
        
    }
})




app.listen(Port, () => {
    console.log("Port is runnig at 5000");
})
