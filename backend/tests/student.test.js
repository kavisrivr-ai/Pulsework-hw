// import mongoose from "mongoose";
import request from "supertest";
import app from "../app.js";
// import connectDB from "../config/db.js"
import dotenv from "dotenv";
dotenv.config();
import { connectTestDB,clearTestDB,closeTestDB } from "./setup.js";

beforeAll(async ()=>{
    await connectTestDB();
});

beforeEach(async()=>{
    await clearTestDB();
});
afterAll(async ()=>{
    await closeTestDB();
});
describe("Student API Testing",()=>{
    //test case 1
    test("GET students",async()=>{
        const response =await request(app).get("/api/students");
        expect(response.statusCode).toBe(200);
    });
    //test case 2
    test("POST student",async()=>{
        const newStudent={
             name:"Kavisri",
            email:"kavisrivr@gmail.com",
            department:"CSBS",
            age:18,
            password:"Kavi@2008",
            imageUrl:"http://example.com/image.jpg",        
            imagePublicId:"image123"
            
        };
        const response=await request(app).post("/api/students").send(newStudent);
        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully")
    });
    //test case 3
   
    test("put student",async()=>{
        const newStudent={
            name:"Kavisri",
            email:"kavisrivr@gmail.com",
            department:"CSBS",
            age:18,
            password:"Kavi@2008",
            imageUrl:"http://example.com/image.jpg",        
            imagePublicId:"image123"
            
        };

        const response=await request(app).post("/api/students").send(newStudent);
        let studentId=response.body.student._id;
         const updatedStudent={
            name:"sri",
            email:"sri@gmail.com",
             department:"CSE",
            age:18,
            password:"sri",
            imageUrl:"http://example.com/image.jpg",        
            imagePublicId:"image123"};
        const respons=await request(app).put(`/api/students/${studentId}`)
        .send(updatedStudent)
        expect(respons.statusCode).toBe(200);
        
    });
    //Test Case 4
    test("DELETE student",async ()=>{
        const newStudent ={
            name: "sri",
            email:"sri@gmail.com",
            department:"CSE",
            age:18,
            password:"sri",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response = await request(app)
        .post("/api/students/")
        .send(newStudent)

        let studentId=response.body.student._id;

        

        //Update Student
        const respons=await request(app)
        .delete(`/api/students/${studentId}`)

        expect(respons.statusCode).toBe(200)
        expect(respons.body.message).toBe("Deleted successfully")
        
    })


});

// //Create an agent to maintain login cookies
// const agent = request.agent(app);
// let studentId;
// //unique email for evry test run
// const testStudent={
//     name:"Test Student",
//     email:"test@gmail.com",
//     department:"Computer Science",
//     age:22,
//     password:"test123456",
//     imageUrl:"imageUrl",        
//     imagePublicId:"imagePublicId"
// };
// beforeAll(async()=>{
//     await connectDB();
//     const login =await agent.post("/api/students/login")
//     .set("Content-Type","application/json;charset=utf-8").send({
//         email:process.env.TEST_EMAIL,
//         password:process.env.TEST_PASSWORD
//     });
//     console.log("Login status:",login.status);
//     console.log("Login response:",login.body);
//     expect(login.status).toBe(200);
// },30000);

// //close DB after all testa
// afterAll(async()=>{
//     await mongoose.disconnect();
// },10000);
  
// describe("Student CRUD Testing",()=>{
//     //1.create student
//         test("POST-ADd student",async()=>{
//         const response =await agent
//         .post("/api/students")
//         .send(testStudent);

//         expect(response.status).toBe(201);
//         expect(response.body.message).toBe("Student created successfully")
//         studentId=response.body.student._id;
//     });
// });

// //Runs before all tests
// beforeAll(async()=>{
//     await connectDB();
// });
// //runs after all tests
// afterAll(async()=>{
//     await mongoose.disconnect();
// });

// describe("Student API Testing",()=>{
//     //test 1:Public API
//     test("GET /api/student should return success",async()=>{
//         const response=await request(app)
//         .get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("student api");
//     });


// //test 2:api route for student
// test("GET/api/students should return 401",async()=>{
//     const response=await request(app).get("/api/students");
//     expect(response.status).toBe(401);
// });
// });