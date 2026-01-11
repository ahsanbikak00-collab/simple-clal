var input=document.getElementById("inp")

function calulate(e){

input.value+=e
}
function equal(){

    input.value=eval(input.value)
}
function clerar(){
    input.value=""
}