import { promises } from "dns";
import fs from "fs"
import { resolve } from "path";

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


fs.readdir("..\\14-12-2025", "utf-8", (err, files) => {
    if (err) console.log(err);
    else files.forEach(file => {
        fs.lstat(file ,(err, stats) => {
            if (err) console.log(err);
            else if (stats.isFile()) console.log(file);
        })
    })
})

function counter() {
    let c = 5
    while (c <= 0) {
        setTimeout(() => {console.log(c);}, 1000)
        c--
    }
}

console.log(counter())




