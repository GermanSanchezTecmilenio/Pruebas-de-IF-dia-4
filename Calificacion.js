function calificación(){
VCalificacion= document.getElementById("cajaCalificacion").value;



if (VCalificacion<60)
    leyenda = "Reprobado";
else if (VCalificacion>=60 && VCalificacion<70)
    leyenda = "Pansaso";
else 
    leyenda= "Aprobado";

document.getElementById("area").value="Resultado: "+ leyenda;
}
var btnEvaluar=document.getElementById("btnEvaluar");
btnEvaluar.addEventListener("click", calificación);

