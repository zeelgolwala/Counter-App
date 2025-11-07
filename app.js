let counter=0;
let history=[];

function updatedisplay(){
    document.getElementById("value").innerText=counter;
    document.getElementById("history").innerHTML=history
    .map((h)=>`<div>${h}</div>`)
    .reverse()
    .join("");
}
function changevalue(action){
    let step=parseInt(
        document.getElementById("step-info").innerText.split("")[1]
    );
    if(action === "+") counter += step;
    else counter -= step;
    history.pushState(`${action}${step}->${counter}`);
    updatedisplay();
}
function addstep(num){
    counter += num;
    history.push(`${num}->${counter}`);
    document.getElementById("step-info").innerText="step:" + num;
    updatedisplay();
}
function editcounter(){
    let newval= prompt("enter new counter value:",counter);
    if(newval !== null && !isNaN(newval)){
        counter=parseInt(newval);
        history.push(`set -> ${counter}`);
        updatedisplay();
    }
}
function resetcounter(){
    counter=0;
    history.push("reset -> 0");
    document.getElementById("step-info").innerText="step:1";
    updatedisplay();
}
function toggletheme(){
    document.body.classList.toggle("dark");
}






updatedisplay();