/* 
   -window
   -document
   -screen
   -location
   -navigator
*/

document.querySelector('#addition').onclick = function() {
    let data1 = parseFloat(document.querySelector('#inp').value)
    let data2 = parseFloat(document.querySelector('#in').value)
    let sum = data1 + data2;
    document.querySelector('#out').innerHTML = `<h3>${sum}</h3>`
}
document.querySelector('#subtraction').onclick = function() {
    let data1 = parseFloat(document.querySelector('#inp').value)
    let data2 = parseFloat(document.querySelector('#in').value)
    let sub = data1 - data2;
    document.querySelector('#out').innerHTML = `<h3>${sub}</h3>`
}
document.querySelector('#multiply').onclick = function() {
    let data1 = parseFloat(document.querySelector('#inp').value)
    let data2 = parseFloat(document.querySelector('#in').value)
    let mul = data1 * data2;
    document.querySelector('#out').innerHTML = `<h3>${mul}</h3>`
}
document.querySelector('#division').onclick = function() {
    let data1 = parseFloat(document.querySelector('#inp').value)
    let data2 = parseFloat(document.querySelector('#in').value)
    let div = data1 / data2;
    document.querySelector('#out').innerHTML = `<h3>${div}</h3>`
}

// Document Object Model (DOM)

//? homework
// 