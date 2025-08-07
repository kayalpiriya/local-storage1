function saveName(){
    let name=document.getElementById(`nameInput`).value;
    localStorage.setItem(`Name`,name);
 }
 function getName(){
    const save=localStorage.getItem(`Name`)
    console.log(save);s
    const output=document.getElementById("output");
}
function clearStorage(){
    localStorage.removeItem(`Name`);
}