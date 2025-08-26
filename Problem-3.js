
let x= parseInt(prompt("enter no: "))
let result = []

for(let i=1;i<=x;i++){
  if(i===1 && i%2===1){
    result.push(i)
  }
  
  if(i%2===1 && i!==1){
    result.push(result[(result.length-1)]+2)
    result.push(result[(result.length-1)]+2)
  }
}

console.log(result.join(" "))

