
setInterval(showTime,1000);
function showTime(){
    let dt=new Date()
    let h=dt.getHours()
    let m=dt.getMinutes()
    let s=dt.getSeconds()

    let hours=document.querySelector(".hours")
    let minutes=document.querySelector(".minutes")
    let Seconds=document.querySelector(".seconds")
    let ampm=document.querySelector(".ampm");
    h>=12?ampm.textContent="pm":ampm.textContent="am";
   h=h%12;
    if(h===0){
   hours.textContent="12";
    }else{
    hours.textContent=h; 
    }
    m<10?minutes.textContent="0"+m:minutes.textContent=m;
   s<10?Seconds.textContent="0"+s:Seconds.textContent=s;
}