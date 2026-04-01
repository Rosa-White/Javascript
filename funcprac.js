// const a=[1,2,3,4,5,6,7,8,9,10]

// let af= a.filter(function(elements){
//     return elements<=5
// })
// console.log(af)
// let ag= a.filter(function(elements){
//     return elements>=5
// })
// console.log(ag)

// const add= a.reduce(function(accumulator,elements){
//     return accumulator+elements;
// })
// console.log(add);

// const am= a.map(function(elements){
//     return Math.pow(elements,2)
// })
// console.log(am);

// a.forEach(function(elements){
//     console.log(elements*2)
// })

const b=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]

const bf= b.filter(function(elements){
    return (((elements*5)%3)===0)
})

console.log(bf);

const br= b.reduce(function(f, elements){
    return (f+elements)
})

console.log(br);

const char=["hello",1,2,3,"hiii",4,5,6,"holla"]

const cf = char.filter(function(elements){
    return elements/1
})
console.log(cf);


const hewo=[3,4,7,30,40,70]
const st= hewo.filter(function(elements){
    return elements/2
})

// const rd= st.reduce(function(e,add){
//     return e+add
// })
console.log(st)