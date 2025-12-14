Math.random()

let number =  Math.ceil(Math.random()*100)
    console.log(number)


setTimeout(()=>{
    number += 1
    console.log(number)
    setTimeout(()=>{
        number /= 5
        console.log(number)
        setTimeout(()=>{
            number *= 6
            console.log(number)
            setTimeout(()=>{
                number **= 3
                console.log(number)
            }, 5000)
        }, 5000)
    }, 5000)
}, 5000)




