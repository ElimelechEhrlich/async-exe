import fs from "fs"

function readfile_and_details(path) {
    fs.readFile(path, "utf-8", (err,data) => {
        if (err) console.log(err);
        console.log(data);
        fs.stat(path ,(err, stats) => {
            if (err) console.log(err);
            console.log(`Size: ${stats.size} bytes.`);
            console.log(`Created At: ` + stats.birthtime);
        })
    })
}


readfile_and_details(`b.js`)


fs.readdir("14-12-2025", "utf-8", (err,files) => {
    if (err) console.log(err);
    files.forEach(file => {
        console.log(file);
    }
    fs.lstat(path ,(err, stats) => {
        if (err) console.log(err);
        console.log(`Size: ${stats.size} bytes.`);
        console.log(`Created At: ` + stats.birthtime);
    })
}
