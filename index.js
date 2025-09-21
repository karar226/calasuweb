const back=document.getElementById('clo')


function shdark(){

   var sd = document.getElementById('bod')

   sd.style.backgroundColor='black';
   
back.removeEventListener('click',shdark)

back.addEventListener('click',cgclo)

} 
function cgclo(){

 var sd = document.getElementById('bod')

   sd.style.backgroundColor='white';

   back.removeEventListener('click',cgclo)

   back.addEventListener('click',shdark)

}

back.addEventListener('click',shdark)


const scr = document.getElementById('scr')
const btn= document.querySelectorAll('button')

const opt=document.querySelectorAll('opt')

for(let i=0;i<btn.length;i++){


btn[i].addEventListener('click',()=>{ 
  
  const btnvalue=btn[i].textContent

 if(btnvalue==='c'){

    clearn()  
 
   }
   else if(btnvalue==='=') 
   {

      sumh()

   }
   else{

   apendvalue(btnvalue)  
   
 } 
   
}  
) } 

function clearn(){

if(scr.value!=="") {

return  scr.value="";
 }
}


function apendvalue(btnvalue){

scr.value+=btnvalue

}

function sumh(btnvalue){ 

scr.value=eval(scr.value)

}
   