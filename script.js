ctime=document.querySelector('#ctime')
cdate=document.querySelector('#cdate')
cday=document.querySelector('#cday')

cdate.innerHTML=""
cday.innerHTML=""

setInterval(()=>{

    let hr,min,sec,status
    let dateobj=new Date()
    hr=dateobj.getHours()
    status= hr<=12 ? "AM" : "PM"
    hr= hr%12;
    min=dateobj.getMinutes()
    sec=dateobj.getSeconds()

    hr= hr<10 ? `0${hr}`:hr
    min= min<10 ? `0${min}`:min
    sec= sec<10 ? `0${sec}`:sec

    ctime.innerHTML=`${hr}:${min}:${sec} ${status}`
},1000)

let dateobj=new Date()
cdate.innerHTML=dateobj.toLocaleDateString()

const days={
    0:'sunday', 1:'monday', 2:'tuesday', 3:'wednesday' ,4:'thursday', 5:'friday', 6:'saturday'
}
cday.innerHTML=days[dateobj.getDay()]