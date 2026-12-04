console.log("start")
//for(let i=0;i<5_000_000_000;i++){}

// setTimeout(()=>
// {
//     console.log("Hello World 1..")
// },2000)

// setTimeout(()=>{
//     console.log("Hello World 2..")
// },0)

// Promise.resolve().then(()=>{
//     console.log("calling promise");
// })

// setInterval(()=>{
//     console.log("hi")
// },2001)

// async function ready()
// {
//     console.log("calling async function...")
// }
// console.log("end")

// ready();






// pushed to callstack -> pop()
//callback,microtask queue(Promise)
//macrotask queue(Callback)  settimeout is macrotask
//pushed to callstack->pop()


//priority
//callstack->microtask->macrotask

//npm init -y to initialize the node js


//Modules->os,fs,path,http
//operating system -op
//filesystem -fs
//want to access the another folder -path

// os — information about the operating system
// fs — read, write, and manage files
// path — work with file and folder paths
// http — create servers and make HTTP requests/responses

// const os=require('os')
// console.log(os);
// console.log(os.freemem());
// console.log(os.hostname());


// const fs=require('fs');
// fs.writeFile('Data.txt', 'Node js content', (err) => {
//     if (err) {
//         console.error('Error creating file:', err);
//         return;
//     }
//     console.log('File is created...');
// })


// fs.appendFile('Data.txt',"\n Adding express js",(err,data)=>
// {
//     if(err) throw new err;
//     console.log(data);
// })


// fs.readFile('Data.txt', 'utf-8', (err, data) => {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     console.log(data);
// })

// Also, readFile runs before the asynchronous append is guaranteed to finish, so it might not include the new text. Read the file inside the append callback:

// fs.appendFile('Data.txt', '\n Adding express js', (err) => {
//     if (err) {
//         console.error('Error appending to file:', err);
//         return;
//     }

//     fs.readFile('Data.txt', 'utf-8', (err, data) => {
//         if (err) {
//             console.error('Error reading file:', err);
//             return;
//         }
//         console.log(data);
//     });
// });






// fs.unlink('Data.txt',()=>
// {
//     console.log("File is deleted...");
// })  to delete the file


const path=require('path')
const fs=require('fs')
const http=require('http');
const { dirname } = require('path');
const PORT = 3000;

const server=http.createServer((req,res)=>
{
    // console.log(req.url)
    if(req.url==='/home')
    { 
        const filepath=path.join(__dirname,'Home.html');
        console.log(filepath)
        console.log(__dirname)
        fs.readFile(filepath,'utf-8',(err,data)=>
        {
            if(err)
            {   res.writeHead(500,{'content-type':'text/html'})
                res.end("<h1>Internal server error</h1>")
            }
            else{
                res.end(data)
            }
        })  
       
    }
    else if(req.url==='/contact')
    {
        res.writeHead(200,{"content-type":"text/html"})
        res.end('<h1>welcome to contact page</h1>')
    }
    else if(req.url==='/products')
    {   res.writeHead(200,{"content-type":'application/json'}) // it is used when we try to pass the data to postman
        const products=[
            {prod_id:100,
                prod_name:'Mobile'}
        ]
        res.end(JSON.stringify(products))
        // res.end("Display Products")
    }
    else
    {
        res.writeHead(404,{'content-type':'text/html'})
        res.end("<h1>page not found</h1>")
    }
    // res.end("The Node js server is running")
    // console.log("Hello Node js");
    // console.log("hee");
})

// server.listen(3000,()=>{
//     console.log("Server is running on http://localhost:3000")  output:server is running on 3000
// })

server.listen(PORT,()=>{
   console.log(`server is running on http://localhost:${PORT}/`);
})


const express=require('express')
const PORT1=4000;
const server1=express();

server1.get('/home',(req,res)=>{
    res.status(200).send("Welcome to home page")
})

server1.listen(PORT1,()=>{
    console.log(`server is running on http://localhost:${PORT1}`);
})

server1.get('/products',(req,res)=>{
    res.status(200).json([
        { prod_id: 100, prod_name: 'Mobile' }
    ])
})


server1.use((req,res)=>{
    res.status(404).send("Invalid Page")
})
111

