import fs, { Stats } from "fs"

fs.writeFile("note.txt", "Hello from async writeFile", (err) => {
    if (err) {console.log(err);}
    else {console.log("File written successfully");}
})


 fs.readFile("note.txt", "utf8", (err, data) => {
    if (err) {console.log("Error reading file" + err);}
    else {console.log("Content: " + data);}
 }
) 

fs.appendFile("note.txt", "\nNew line added", () => console.log("Line appended"))

fs.mkdir("logs", (err) => {
    if (err) console.log("Error mkdir" + err);
    else console.log(`Directory 'logs' created`)
}) 

fs.writeFile("logs/log.txt", "First log line", (err) => {
    if (err) {
        console.log(`Error creating log file`);
        console.log(arr);
    }
    else console.log(`Log file created`);
})

fs.readdir("logs", (err, files) => {
    if (err) console.log(err);    
    console.log(`Files in logs:`)
    files.forEach(file => console.log(file))
})

fs.stat("note.txt", (err, stats) => {
    if (err) console.log(`Error getting stats`);    
    console.log(`Is file: ` + stats.isFile())
    console.log(`size: ` + stats.size)
})

 fs.unlink("logs/log.txt", (err) => {
    if (err) console.log(err)
    else console.log(`log.txt deleted`)
 })

fs.writeFile("note.txt", "New content here", (err) => {
    console.log(`note.txt overwritten`);
    fs.readFile(`note.txt`, "utf-8", (err, data) => {
        if (err) console.log(err);
        else console.log(data);
    })
})


 fs.mkdir("data", (err) => {
    if (err) console.log(err);
    else fs.writeFile("data/info.txt", "Some info", (err) => {
        if (err) console.log(err);       
    })
 })