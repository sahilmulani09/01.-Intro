const cl =console.log;

const  num1=document.getElementById('num1') 
const num2=document.getElementById('num2') 
const total=document.getElementById('total')
const formid=document.getElementById('formid')
const addBtn=document.getElementById('addBtn')



function add(n1:number , n2:number):number{
    return n1+n2
    
}


cl(add(1,2))


function onaddfun(){
    let res = add(+num1.value,+num2.value)

    if(total){
        total.value=res
    }
    num1.value="";
    num2.value=""
}

addBtn?.addEventListener("click",onaddfun)