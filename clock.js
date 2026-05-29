let secondhand = document.querySelector(".second");
let minutehand = document.querySelector(".minute");
let hourhand = document.querySelector(".hour");

function updateTime(){
    let time = new Date();
    const secs = time.getSeconds();
    const mins = time.getMinutes();
    const hrs = time.getHours();
    
    secAngle = (secs * 6);
    minAngle = (mins * 6) + (secs * 0.1);
    hrAngle = (hrs * 30) + (mins * 0.4);

    secondhand.style.transform =
    `translate(-50%,-100%) rotate(${secAngle}deg)`;

    minutehand.style.transform =
    `translate(-50%,-100%) rotate(${minAngle}deg)`;

     hourhand.style.transform =
    `translate(-50%,-100%) rotate(${hrAngle}deg)`;

}

setInterval(updateTime, 1000);
updateTime();