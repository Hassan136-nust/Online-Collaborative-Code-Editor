import express from 'express';
import {createServer} from 'http';
import { Server } from 'socket.io';
import * as YSocketIO from 'y-socket.io';


const app = express();
const httpServer = createServer(app);
app.use(express.static("./public"))

const io = new Server(httpServer,{
    cors:{
        origin:"*",
        methods:["GET","POST"]
    }
})

// app.get("/",(req,res)=>{
//     res.status(200).json({
//         message:"hello",
//         succerss:true
//     })
// })

app.get("/health",(req,res)=>{
    res.status(200).json({
        message:"hello",
        succerss:true
    })
})

httpServer.listen(3000, () => {
    console.log("Server running on 3000");
});
