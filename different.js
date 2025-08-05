//  odd number
// for(let i = 0 ; i < 20 ; i++){
//     if(i%2 === 1){
//         console.log(i)
//     }
// }
// or 
// for(let i = 0 ; i < 20 ; i++){
//     if(i%2 !== 0){
//         console.log(i)
//     }
// }
// or
// for(let i = 1 ; i < 20 ; i+=2){
// }
// give me the number from 1 to 30 which devisable by 5
// for(i = 0 ; i <=30 ; i++){
//     if(i %5 === 0)
//         console.log(i)
// }

// for(i = 0 ; i <=30 ; i++){
//     if(i %5 === 0 || i %3 === 0)
//         console.log(i)
// }
// for(i = 0 ; i <=30 ; i++){
//     if(i %5 === 0 && i %3 === 0)
//         console.log(i)
// }
let total = 0;
for(let i = 1; i <= 30 ; i++){
    if(i % 3 === 0){
        console.log(i)
        total = i + total;
        console.log('total', total)
    
    }

}
console.log('Some of thr total of drvisable three' , total)