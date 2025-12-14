import fs from "fs"


function getUserName(callback) {
    setTimeout(() => {
        const userName = "Moshe"
        callback(userName)
    }, 1000)
}

getUserName(name => console.log("User name is: " + name))

function loadScore(callback) {
    setTimeout(() => {
        const score = 85
        callback(score)
    }, 1500)
}

loadScore(score => console.log(`Loaded score: ${score}`))

console.log("End of script")


function checkLogin(callback) {
    setTimeout(() => {
        const isLoggedIn = true
        callback(isLoggedIn)
    }, 2000)
}

checkLogin(isLoggedIn => isLoggedIn? console.log(`User is logged in`): console.log(`User is NOT logged in`))


function getProductPrice(productId, callback) {
    setTimeout(() => {
        const price = 99.9
        callback(price)
    }, 1200)
}
console.log("Requesting product price...");
getProductPrice(123, price => console.log(`Price for product is: ${price}`))

function loadConfig(callback) {
    setTimeout(() => {
        const config = {
            env: "dev",
            debug: true
        }
        callback(config)
    }, 500)
}

loadConfig(config => console.log(`Config loaded: env - ${config.env}, debug - ${config.debug}`))

function  addAsync(a, b, callback)  {
    const sum = a+b
    setTimeout(() => {
        callback(sum)
    }, 1000)
}

addAsync(5, 7, sum => console.log(`Sum is: ${sum}`))

function  getFirstAsync(array, callback) {
    setTimeout(() => {
        callback(array[0])
    }, 700)
}

getFirstAsync([`a`, `b`, `c`], element => console.log(`first: ` + element))

function  isEvenAsync(number, callback) {
    setTimeout(() => {
        callback(number)
    },800)
}

isEvenAsync(5, num => !(num % 2)? console.log(`Even: ${true}`): console.log(`Even: ${false}`))


function  downloadFile(url, callback) {
    setTimeout(() => {
        console.log(`Downloading from: ${url}`);
        callback(`Download finished`)        
    },1500)
}

downloadFile(`http://example.com/file`, print => console.log(`${print}`))

function doubleAsync(value, callback) {
    setTimeout(() => {
        const result = value * 2
        callback(result)        
    },300)
}

doubleAsync(5, result => console.log(`result: ` + result))

