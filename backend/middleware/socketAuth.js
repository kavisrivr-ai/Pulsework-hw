import jwt from "jsonwebtoken";
const socketAuth=(socket,next)=>{
    try{
        const cookieHeader=socket.handshake.headers.cookie||"";
    
    //Find Token cookie
    const token= cookieHeader.split(";").
    find((item)=>item.trim().startsWith("token="))?.split("=")[1];
    //check token
    if(!token){
        return console.log("Authentication Required");
    }
    //verify JWT
    const decoded=jwt.verify(
        decodeURIComponent(token),
        process.env.JWT_SECRET

    );
    //store user details
    socket.user=decoded;
    next();
  
}
catch(error){
next(new Error ("Invalid or expired token"));
}

};
export default socketAuth;
