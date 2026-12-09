/*const sum=(a,b)=>
    console.log(a+b)
sum(10,20)

let multiply=(a,b)=> {
    return a*b
}
console.log(multiply(10,20))

let su=function(){
    console.log(10+20)
}
su()

let a=["Prem","Ravi","Kumar"]
console.log(a)
 
console.log("start")
setTimeout(()=>{
    console.log("Hello")},20000)
console.log("waiting")
console.log("end")

const myPromise=new Promise((resolve,reject)=>{
    let order=true
    if(order){
        resolve("Order placed successfully")                    
    } else {
        reject("Order placement failed")
    }
})
console.log(myPromise)

myPromise.then((result)=>{
    console.log(result)
}).catch((error)=>{
    console.log(error)
}).finally(()=>{
    console.log("Order process completed")
})*/

async function getDatas() {
    return new Promise((resolve) => {
        setTimeout(()=>{
            console.log("delayed time")
            resolve()
        },2000)
    })
}

async function display(){
    console.log("start")
    await getDatas()
    console.log("end")
}
display()
 

