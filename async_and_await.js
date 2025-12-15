function getMessage() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res(`Hello from promise`);            
        }, 500)
    })
    return p
}

const p1 = getMessage()
p1.then(v => console.log(v))


function getRandomNumber() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res(Math.floor(Math.random()*10)+1);            
        }, 700)
    })
    return p
}

const p2 = getRandomNumber()
p2.then(v => console.log(v))

function checkEven(n) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            if (!(n % 2)) res("Even number")
            rej("Odd number")
        },500)
    })
    return p
}

const p3 = checkEven(7)
p3.then(v => console.log(v)).catch(e => console.log(e))

function validateUser(username) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            username === "admin"? res("Valid user"): rej("Unknown user")
        }, 1000)
    })
    return p
}

const p4 = validateUser(`admi`)
p4.then(v => console.log(v)).catch(e => console.log(e))

function fetchData() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res({ id: 1, name: "Dana" })
        },1200)
    })
    return p
}

const p5 = fetchData()
p5.then(v => console.log(v.name))

function toUpperAsync(text) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            text.length > 0? res(text.toUpperCase()): rej("Empty string")
        },600)
    })
    return p
}

const p6 = toUpperAsync(``)
p6.then(v => console.log(v)).catch(e => console.log(e))

function getNumbers() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res([10, 20, 30])
        },800)
    })
    return p
}

const p7 = getNumbers()
p7.then(arr => arr.forEach(v => {console.log(v)}))


function double(n) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res(n*2)
        },400)
    })
    return p
}

const p8 = double(4)
p8.then(v => console.log(v))

function square(n) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res(n*n)
        },400)
    })
    return p
}

const p9 = square(4)
p9.then(v => console.log(v))

function unstable() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            const num = Math.random()
            if (num < 0.5) res("Success")
            rej("Failure")
        }, 1000)
    })
    return p
}

const p10 = unstable()
p10.then(v => console.log(v)).catch(e => console.log(e))

function loadConfig() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res({ mode: "dev" })
        }, 700)
    })
    return p
}

const p11 = loadConfig()
// p11.then(v => console.log(v))

// p11
// .then(v => console.log(p11.then(v => console.log(v.mode))))

// .catch(e => console.log(e))

function waitForHello() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res("Hello")
        }, 5000)
    })
    return p
}

console.log(await waitForHello())

async function doubleAsync(n) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res(n * 2)
        }, 6000)
    })
    return p
}


async function run() {
    return `Result is: ${await doubleAsync(5)}`
}

try {
    console.log(await run())}
catch (e){
    console.log(e)
}


async function fetchUser() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res({ id: 1, name: "Dana" })
        }, 6000)
    })
    return p
}


async function userName() {
   return `User name: ${(await fetchUser()).name}`
}

try {
    console.log(await userName())}
catch (e){
    console.log(e)
}

function validateAge(age) {
    const p = new Promise((res, rej) => {
        age >= 18? res(): rej("Too young")
    })
    return p
}

async function validate_Age(age) {
    try {
        console.log(await validateAge(age))
    }
    catch (e) {
        console.log(e);
    }
    
}

validate_Age(18)
