const fs=require('fs')

//create a Asynchoronous directory
fs.mkdir('NewDir',(err)=>{
    if(err){
        return console.log(err);      
    }
    console.log('Directory created successfully');
})



//create Synchronous directory
fs.mkdirSync('NewDir1',(err)=>{
    if(err){
        return console.log(err);
    }
    console.log('Directory created successfully');
})



//read directory
fs.readdir('./',(err,files)=>{
    if(err){
        return console.log(err);
    }
    console.log(files);
    
})



//read directory synchronous
const files=fs.readdirSync('./')
console.log(files);



//rename a directory
fs.rename('NewDir','Directory',(err)=>{
    if(err){
        return console.log(err);
    }
    console.log('Renamed Successfully');
    
})



//remove directory
fs.rmdir('NewDir1',(err)=>{
    if(err){
        return console.log(err);
        
    }
    console.log('Deleted successfully');
    
})




//remove directory that contains files
fs.rm('Directory',{recursive:true},(err)=>{
    if(err){
        return console.log(err);
        
    }
    console.log('Deleted successfully');
    
})



//stats
fs.stat('./',(err,stats)=>{
    if(err){
        return console.error(err);
    }
    console.log(stats);
})



//watch
fs.watch('./',(eventType,filename)=>{
    if(eventType){
        console.log(eventType);
    }
    console.log(filename);
})