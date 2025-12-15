function getHello() {
    const p = new Promise((res, rej) => {
    setTimeout(() => {
        res("Hello")
    }, 500)
    })
    return p
}

const p = getHello()
p.then(v => console.log(v)).catch(e => console.log(e));

function addAsync(a, b) {
    const p = new Promise((res, rej) => {
    setTimeout(() => {
        res(a + b)
    }, 1000)
    })
    return p
}

const p2 = addAsync(5, 7)
p2.then(v => console.log(v)).catch(e => console.log(e));

function checkNumber(n) {
    const p = new Promise((res, rej) => {
    setTimeout(() => {
        if (!(n % 2)) res("Even")
        rej("Odd number not allowed")
    }, 800)
    })
    return p
}

const p3 = checkNumber(7)
p3.then(v => console.log(v)).catch(e => console.log(e));

function getNumbers() {
    const p = new Promise((res, rej) => {
    setTimeout(() => {
        res([1,2,3,4,5])
    }, 700)
    })
    return p
}

const p4 = getNumbers()
p4.then(arr => arr.forEach(v => console.log(v))).catch(e => console.log(e));

function unstableOperation() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            const num = Math.random()
            if (num < 0.5) res("Success")
            rej("Random failure")
        }, 1000)
    })
    return p
}

const p5 = unstableOperation()
p5.then(v => console.log(v)).catch(e => console.log(e))


function getUser() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res({ name: "Dana", age: 16 })
        }, 600)
    })
    return p
}

const p6 = getUser()
p6.then(v => console.log(`User: ${v.name}, ${v.age}`))

function squarePositive(n) {
    const p = new Promise((res, rej) => {
    setTimeout(() => {
        if (n >= 0) res(n * n)
        rej("Negative number not allowed")
    }, 500)
    })
    return p
}

const p7 = squarePositive(-1)
p7.then(v => console.log(v)).catch(e => console.log(e));

function waitTwoSeconds() {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            res("Done waiting")
        }, 2000)
    })
    return p
}

const p8 = waitTwoSeconds()
p8.then(v => console.log(v))

function downloadFile(url) {
    const p = new Promise((res, rej) => {
        setTimeout(() => {
            if (url.startsWith("http")) res("Downloaded from URL")
            rej("Invalid URL")
        },1500)
    })
    return p
}

const p9 = downloadFile("aidsufdsoi")
p9.then(v => console.log(v)).catch(e => console.log(e))
