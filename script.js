const Days = document.getElementById("days")
const Hours = document.getElementById("hours")
const Minutes = document.getElementById("minutes")
const Seconds = document.getElementById("seconds")

    const currentYear = new Date(). getFullYear();

const targetDate = new Date(`december 1, ${currentYear} 00:00:00`);

function timer(){
    const currentDate = new Date()
    const distance = targetDate - currentDate;
    
    
    const d= Math.floor(distance/1000/60/60/24);
    const h= Math.floor(distance/1000/60/60) ;
    const m= Math.floor(distance/1000/60) % 60;
    const s= Math.floor(distance/1000) % 60;
   
    
Days.innerHTML = d;
Hours.innerHTML = h;
Minutes.innerHTML = m;
Seconds.innerHTML = s;
    
   
//console.log(days + ':' + hours + ":" + minutes + ":" + seconds);
}

 timer()
setInterval(timer, 1000)