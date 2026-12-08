console.log("Event Start");

process.nextTick(() =>{
    console.log("nextTick callback");
});

setTimeout(() =>{
    console.log("Set Timeout")
},5000);
 setImmediate(() =>{
    console.log("Set Immediate");
},2000);
console.log("Event End");