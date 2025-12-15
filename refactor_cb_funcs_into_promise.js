import { log } from "console"

function getUserName() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            const userName = "Moshe"
            res(userName)
        }, 1000)
    })
    return p
}

const p1 = getUserName()
p1.then(name => console.log("User name is: " + name))

function loadScore() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            const score = 85
            res(score)
        }, 1500)
    })
    return p
}

const p2 = loadScore()
p2.then(score => console.log(`Loaded score: ${score}`))

function checkLogin() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            const isLoggedIn = false
            isLoggedIn? res(`User is logged in`): rej(`User is NOT logged in`)
        }, 2000)
    })
    return p
}

const p3 = checkLogin()
p3.then(LoggedIn => console.log(LoggedIn)).catch(notLoggedIn => console.log(notLoggedIn))


function getProductPrice(productId) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            const price = 99.9
            res(`Price for product ${productId} is: ${price}`)
        }, 1200)
    })
    return p
}
console.log("Requesting product price...");
const p4 = getProductPrice(123)
p4.then(v => console.log(v))

function loadConfig() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            const config = {
                env: "dev",
                debug: true
            }
            res(`Config loaded: env - ${config.env}, debug - ${config.debug}`)
        }, 500)
    })
    return p
}

const p5 = loadConfig()
p5.then(v => console.log(v))

function  addAsync(a, b)  {
    const p = new Promise((res, rev) => {
        const sum = a+b
        setTimeout(() => {
            res(`Sum is: ${sum}`)
        }, 1000)
    })
    return p
}

const p6 = addAsync(5, 7)
p6.then(v => console.log(v))

function  getFirstAsync(array) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res(`first: ` + array[0])
        }, 700)
    })
    return p
}

const p7 = getFirstAsync([`a`, `b`, `c`])
p7.then(v => console.log(v))

function  isEvenAsync(number) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            !(number % 2)? res(`Even: ${true}`): rej(`Even: ${false}`)
        },800)
    })
    return p
}

const p8 = isEvenAsync(5)
p8.then(v => console.log(v)).catch(e => console.log(e))


function  downloadFile(url) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res(`Downloading from: ${url}`);    
        },1500)
    })
    return p
}

const p9 = downloadFile(`http://example.com/file`)
p9.then(v => {
    console.log(v)
    console.log(`Download finished`);    
})

function doubleAsync(value) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            const result = value * 2
            res(result)        
        },300)
    })
    return p
}

const p10 = doubleAsync(5)
p10.then(result => console.log(`result: ` + result))

