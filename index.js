// Section Animation Observer
const panels = document.querySelectorAll(".memory");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("active");
        }
    });
},{threshold:0.3});

panels.forEach(panel=>observer.observe(panel));

// Live Relationship Timer
const startDate = new Date("July 25, 2023 00:00:00").getTime();
const timer = document.getElementById("liveTimer");

setInterval(()=>{
    let now = new Date().getTime();
    let diff = now - startDate;

    let seconds = Math.floor(diff/1000);
    let days = Math.floor(seconds/(3600*24));
    let hours = Math.floor((seconds%(3600*24))/3600);
    let minutes = Math.floor((seconds%3600)/60);
    let sec = seconds%60;

    timer.innerHTML = `💖 ${days} Days ${hours} Hours ${minutes} Minutes ${sec} Seconds Together 💖`;
},1000);

// Surprise Effect
document.getElementById("surprise").addEventListener("click",()=>{
    document.body.style.background="black";
    document.body.innerHTML=`
<div style="display:flex;justify-content:center;align-items:center;height:100vh;flex-direction:column;color:white;text-align:center;">
<h1 style="font-size:3rem;">I Love You Forever ❤️</h1>
<p style="margin-top:20px;font-size:1.5rem;">You are my greatest adventure and my safest home.</p>
</div>
`;
});

// Adaptive for Orientation Change
window.addEventListener("orientationchange",()=>{
    location.reload();
});




/* =========================
   3D FIREWORKS TRANSITION
========================= */

const surpriseBtn = document.getElementById("surprise");

// Create Canvas dynamically
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.appendChild(canvas);

canvas.style.position = "fixed";
canvas.style.top = 0;
canvas.style.left = 0;
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.display = "none";
canvas.style.zIndex = "9999";
canvas.style.background = "black";

function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
window.addEventListener("orientationchange", resizeCanvas);

let particles = [];
let animationId;

class Particle{
    constructor(x,y,color){
        this.x=x;
        this.y=y;
        this.z=Math.random()*500;
        this.color=color;
        this.angle=Math.random()*Math.PI*2;
        this.speed=Math.random()*6+2;
        this.life=100;
    }

    update(){
        this.x+=Math.cos(this.angle)*this.speed;
        this.y+=Math.sin(this.angle)*this.speed;
        this.z-=5;
        this.life--;
    }

    draw(){
        let scale=500/(500-this.z);
        let x=(this.x-canvas.width/2)*scale+canvas.width/2;
        let y=(this.y-canvas.height/2)*scale+canvas.height/2;

        ctx.beginPath();
        ctx.arc(x,y,2,0,Math.PI*2);
        ctx.fillStyle=this.color;
        ctx.fill();
    }
}

function createFirework(){
    let x=Math.random()*canvas.width;
    let y=Math.random()*canvas.height/2;
    let color=`hsl(${Math.random()*360},100%,60%)`;

    for(let i=0;i<120;i++){
        particles.push(new Particle(x,y,color));
    }
}

function animate(){
    ctx.fillStyle="rgba(0,0,0,0.25)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,index)=>{
        p.update();
        p.draw();
        if(p.life<=0) particles.splice(index,1);
    });

    animationId=requestAnimationFrame(animate);
}

/* Override Surprise Click */
surpriseBtn.addEventListener("click",(e)=>{
    e.preventDefault();

    canvas.style.display="block";
    animate();

    let count=0;
    const interval=setInterval(()=>{
        createFirework();
        count++;
        if(count>7){
            clearInterval(interval);
            setTimeout(()=>{
                cancelAnimationFrame(animationId);
                canvas.style.display="none";

                // Reveal message smoothly
                const finalSection=document.querySelector(".final");
                finalSection.style.background="linear-gradient(135deg,#000428,#004e92)";
                finalSection.style.transition="2s";
                finalSection.scrollIntoView({behavior:"smooth"});
            },2500);
        }
    },600);
});
