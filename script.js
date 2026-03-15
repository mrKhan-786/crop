const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");

const preview = document.getElementById("preview");
const analyzeBtn = document.getElementById("analyzeBtn");

const loader = document.getElementById("loader");
const results = document.getElementById("results");


uploadBtn.onclick = () => fileInput.click();



fileInput.addEventListener("change",function(){

const file = fileInput.files[0];

if(file){

preview.src = URL.createObjectURL(file);

preview.style.display="block";

}

});



dropArea.addEventListener("dragover",(e)=>{

e.preventDefault();

});



dropArea.addEventListener("drop",(e)=>{

e.preventDefault();

const file = e.dataTransfer.files[0];

preview.src = URL.createObjectURL(file);

preview.style.display="block";

});



analyzeBtn.addEventListener("click",()=>{

loader.style.display="block";

results.style.display="none";



setTimeout(()=>{

loader.style.display="none";

results.style.display="flex";

},3000);

});