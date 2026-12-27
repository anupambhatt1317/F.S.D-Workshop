import express from "express";
import {buildSchema} from "graphql";
import {createHandler} from "graphql-http/lib/use/express";

const app = express();

const users = [
    {id: 1, name: "Anupam" ,rollno: " 253"},
    {id: 2, name: "Ankit" ,rollno : " 254"},
    {id: 4, name: "Anshika" ,rollno : " 256"},
    {id: 5, name: "Anup patel" ,rollno : "257"},
];
 const schema = buildSchema(`
    type User {
        id: Int
       rollNo: String
        name: String
    }
    type Query {    
    users: [User]
    user(id: Int!): User
    }
    type Mutation {
        createUser(name: String!, rollno: Int!): User
    }
 `);
 const rootValue = {
    users: () => users,
    user: ({id}) => users.find(user => user.id === id), 
    createUser: ({name, rollno}) => {   
        const newUser = {id: users.length + 1, name, rollno};
        users.push(newUser);
        return newUser;
    }
};
 app.all("/graphql", createHandler({schema, rootValue}));
app.listen(9000, () => {
    console.log("Server is running on http://localhost:9000/graphql");
});