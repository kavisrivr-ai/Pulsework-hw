// import dotenv from "dotenv";
// dotenv.config();
// import app from "./app.js";
// import connectDB from "./config/db.js";
// const PORT = process.env.PORT;
// async function startServer() {
//     await connectDB();
//     app.listen(PORT, () => {
//         console.log(`Server is running on port ${PORT}`);
//     });
// }
// startServer();

import "dotenv/config";
import { createServer} from "node:http";
import { Server} from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js"
const PORT = process.env.PORT||5000;
//create HTTP server
const server = createServer(app);
//attach socket.io to HTTP server
const io=new Server(server,{
    cors:{
        origin:process.env.CLIENT_URL,
        credentials:true
    }
});
//Check JWT before allowing connection
io.use(socketAuth);

//When Frontend connects
io.on("connection",(socket)=>{
    console.log("User connected:",socket.id);
 //when frontend disconnects
    socket.on("disconnect",()=>{
        console.log("User disconnected");
    });
});

//start backend
async function startsServer(){
    await connectDB();
    server.listen(PORT,"0.0.0.0",()=>{
        console.log(`Server is running on port ${PORT}`);
    });

}
startsServer();