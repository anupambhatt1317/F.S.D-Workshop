import{EventEmitter}from'node:events';
const task=new EventEmitter();

//Register bLitener
task.on("greet",(name)=>{
    console.log(`Hello, ${name}! Welcome to the session.`);
});
task.off("farewell",(name)=>{
    console.log(`Goodbye, ${name}! See you next time.`);
}   );
task.on("greet",(name)=>{
    console.log(`Hi, ${name}! How are you doing?`);
});

//Emit events
task.emit("greet","Anupam");
task.emit("farewell","Bob");
task.emit("greet","Apoorv");


