import { faker, tr } from '@faker-js/faker';
import mysql from "mysql2";
import express from "express";
import path from "path";
import {fileURLToPath} from "url";
import { dirname } from "path";
import methodOverride from "method-override";
import { v4 as uuidv4 } from 'uuid';
const __filename = fileURLToPath(import.meta.url);
const __dirname=dirname(__filename);
const app = express();
const port= 3000;
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
const connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'getodb',
    password:'Qwert100@@'
});
let createRandomUser=()=> {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password()
  ]
}
app.listen(port,()=>{
    console.log("Server is lisitng at",port);
})
// Home route
let q = `SELECT COUNT(*) FROM user`;
app.get("/",(req,res)=>{
        connection.query(q,(err,result)=>{
            if (err) throw err;
            let count = result[0]['COUNT(*)'];
            console.log(count);
            res.render("home.ejs",{count})
        });
        
})

// show route
app.get("/show",(req,res)=>{
  let q = `SELECT * FROM user`;
  try{
    connection.query(q,(err,users)=>{
      if (err) throw err;
      res.render("show.ejs",{ users });
    
  });
    
    }catch(err){
      console.log(err);
      res.send("SOME ERROR IN DATABASE!");

  }
  
})

// edit route
app.get("/user/:id/edit",(req,res)=>{
  let {id} = req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try{
    connection.query(q,(err,result)=>{
      if (err) throw err;
      let user=result[0]
      res.render("edit.ejs",{user});
    
  });
    
    }catch(err){
      console.log(err);
      res.send("SOME ERROR IN DATABASE!");

  }
  
})

// update route
app.patch("/user/:id",(req,res)=>{
  let {id} = req.params;
  let{password:frmPwd,username:newUsrname}=req.body;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try{
    connection.query(q,(err,result)=>{
      if (err) throw err;
      let user=result[0]
      if(frmPwd!=user.password){
       res.send("wrong password");
      }else{
            let q2 = `UPDATE user SET username='${newUsrname}' WHERE id='${id}'`;
            connection.query(q2,(err,result)=>{
              if (err) throw err;
              res.redirect("/show");
            })
      }
  });
  
    
    }catch(err){
      console.log(err);
      res.send("SOME ERROR IN DATABASE!");

  }

})

// new user
app.get("/signup",(req,res)=>{  
  let id = uuidv4();
  res.render("newuser.ejs",{id})
})

// new user deatils
app.post("/newusr",(req,res)=>{
  let {id,username,email,password} = req.body;
  let newData=[[id,username,email,password]];
  let q = "INSERT INTO user(id,username,email,password) VALUES ?"
  try{
    connection.query(q,[newData],(err,result)=>{
      if (err) throw err;
      console.log(result);
      res.render("success.ejs");


    })
  }catch(err){
    console.log(err);
    res.send("SOME ERROR IN DATABASE");
  }
}
)
// delete
app.get("/user/:id/delete",(req,res)=>{
  let {id} = req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try{
    connection.query(q,(err,result)=>{
      if (err) throw err;
      let user=result[0]
      res.render("delete.ejs",{user});
    
  });
    
    }catch(err){
      console.log(err);
      res.send("SOME ERROR IN DATABASE!");

  }
  
})


// disable account
app.delete("/user/:id/delete",(req,res)=>{
  let {id}=req.params;
  let {email:usrEmail,password:frmPwd} = req.body;
  let q = `SELECT * FROM user where id='${id}'`;
  try{
    connection.query(q,(err,result)=>{
      if (err) throw err;
      let user = result[0];
      console.log(user);
      if(frmPwd!=user.password){
       res.send("wrong password");
      }else{
            let q2= `DELETE FROM USER WHERE id='${user.id}'`
            connection.query(q2,(err,result)=>{
              if (err) throw err;
              res.render("deltesucess.ejs");
            })
      }
    })
  }catch(err){
    console.log(err);
    res.send("SOME ERROR IN DATABSE");
  }
})




// // console.log(createRandomUser());

// let data=[]
// for(let i=0;i<=100;i++){
//     data.push(createRandomUser());
// }

// let q = "INSERT INTO user(id,username,email,password) VALUES ?"

// try{
//     connection.query(q,[data],(err,result)=>{
//     if(err){
//         console.log(err);
//     }else{
//         console.log(result)
//     }
// })
// }catch(err){
//     console.log(err);
// }

// connection.end();

