const counter = document .querySelectorAll(".counter")
const arr = Array.from (counter)
console.log(arr);
arr.map((counter)=>{
    let count = 0
    function greetings(){
        count++
        counter.innerHTML=count
        if(counter.dataset.number==count){
            console.log("stop");
            clearInterval(stop)
        }
    }
    const stop = setInterval(greetings,counter.dataset.speed / counter.dataset.number ) 
}

)