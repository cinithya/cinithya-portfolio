
const roles=["Full Stack Developer","Python Developer","Web Designer"];
let i=0,j=0,current="",deleting=false;

function type(){
current=roles[i];
if(deleting){
document.getElementById("typing").innerHTML=current.substring(0,j--);
if(j<0){deleting=false;i=(i+1)%roles.length;}
}else{
document.getElementById("typing").innerHTML=current.substring(0,j++);
if(j>current.length){deleting=true;}
}
setTimeout(type,100);
}
type();
