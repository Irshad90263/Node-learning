const fs = require('fs')

// File create
// fs.writeFileSync("text.py","print('hellow world')")
// console.log("file create successfully");

// fs.writeFile("dummy.jsx","print('hellow world')",(err) => {
//   if(err){
//     console.log("Error");
//   }
//   else{
//     console.log("File created successfully");
//   }
// })

// file read
// fs.readFile("text.py","utf-8",(err,data) => {
//   if(err){
//     console.log("error");
//   }
//   else{
//     console.log(data);
//   }
// })

// fs.writeFileSync("data.json","//")
// console.log("file created");

// file delete
// fs.unlink("text.py",(err) => {
//   if(err){
//     console.log(err);
//   }
//   else{
//     console.log("deleted");
//   }
// })


// Append file(update)

fs.writeFile("hellow.md","hellow from abhay",(err) => {
  if(err){
    console.log(err);
    return;
  }
  console.log("File created");
})

fs.appendFile("hellow.md","\nThid is new line using appendFile method",(err) => {
  if(err){
    console.log(err);
    return;
  }
  console.log("file updated successfully");
})