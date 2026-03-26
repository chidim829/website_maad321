document.querySelectorAll(".stat-card h3").forEach(counter => {
let count = 0;
let target = parseInt(counter.innerText);

let interval = setInterval(() => {
if(count < target){
count++;
counter.innerText = count + "+";
}else{
clearInterval(interval);
}
}, 30);
});