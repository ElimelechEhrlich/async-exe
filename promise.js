import { readFile } from "fs";

const p = new Promise((resolve, reject) => {
    readFile("./exe3.js", "utf-8", (err, data) => {
        if (err) reject(err);
        resolve(data)
    })})

p.then((v => console.log(v))).catch(e => console.log(e ))