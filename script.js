let pin = "";
const correctPin = "0723";

const intro = document.getElementById("intro");
const loading = document.getElementById("loading");
const lock = document.getElementById("lock");
const main = document.getElementById("main");

main.style.display = "none";

intro.onclick = () => {

    intro.style.display = "none";

    loading.style.display = "flex";

    setTimeout(() => {

        loading.style.display = "none";

        lock.style.display = "flex";

    }, 3000);

}

function updateDots() {

    let txt = "";

    for (let i = 0; i < pin.length; i++) txt += "● ";

    for (let i = pin.length; i < 4; i++) txt += "○ ";

    document.getElementById("dots").innerHTML = txt;

}

function press(num) {

    if (pin.length < 4) {

        pin += num;

        updateDots();

    }

}

function erase() {

    pin = pin.slice(0, -1);

    updateDots();

}

function unlock() {

    if (pin === correctPin) {

        lock.style.display = "none";

        main.style.display = "block";

        let song = document.getElementById("song");

        song.volume = .2;

        song.play().catch(() => { });

    }

    else {

        document.querySelector(".atm").animate([
            { transform: "translateX(-8px)" },
            { transform: "translateX(8px)" },
            { transform: "translateX(-8px)" },
            { transform: "translateX(0)" }
        ], {
            duration: 350
        });

        pin = "";

        updateDots();

    }

}
document.getElementById("startBtn").onclick = () => {
    document.querySelector(".netflix").scrollIntoView({
        behavior: "smooth"
    });
};
function openPopup(img) {
    document.getElementById("popup").style.display = "flex";
    document.getElementById("popupImg").src = img.src;
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
const message = `Dear N👀,

Tumse jab pehli baar mili thi maine kabhi nahi socha tha ki main tumse itna pyaar karungi. ❤️

Par tumhare birthday ke liye shayad main 2 months pehle se planning kar rahi thi.

I swear to God...

Tum meri life ka best decision ho. 🧿

I'll always love you to the moon and back.

Chahe kuch bhi ho...

Tumhari moti bhens hamesha tumhari parchhai bankar tumhare saath rahegi.

You are different.

You are my comfort.

You are my peace.

You are my home. ❤️😘

Happy Birthday Baby. 🎂❤️`;

function openLetter() {

    document.querySelector(".cover").style.transform = "rotateX(180deg)";

    document.querySelector(".paper").style.transform = "translateY(-160px)";

    let i = 0;

    const typing = document.getElementById("typing");

    typing.innerHTML = "";

    let timer = setInterval(() => {

        typing.innerHTML += message.charAt(i);

        i++;

        if (i >= message.length) {

            clearInterval(timer);

        }

    }, 35);

}

function openGift() {

    document.querySelector(".lid").style.transform = "rotate(-130deg)";

    setTimeout(() => {

        document.getElementById("gift").style.display = "none";

        document.getElementById("surprise").style.display = "flex";

        createHearts();

        setInterval(() => {

            burst(

                Math.random() * window.innerWidth,

                Math.random() * window.innerHeight / 2

            );

        }, 500);

    }, 900);

}
function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize = (20 + Math.random() * 25) + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);

    }, 250);

}
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let particles = [];

function burst(x, y) {

    for (let i = 0; i < 80; i++) {

        particles.push({

            x,
            y,

            dx: (Math.random() - 0.5) * 10,

            dy: (Math.random() - 0.5) * 10,

            size: 2 + Math.random() * 3,

            life: 100

        });

    }

}

function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.x += p.dx;
        p.y += p.dy;

        p.life--;

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = `hsl(${Math.random() * 360},100%,70%)`;

        ctx.fill();

        if (p.life <= 0) {

            particles.splice(index, 1);

        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

setTimeout(() => {

    document.getElementById("ending").scrollIntoView({
        behavior: "smooth"
    });

}, 1500);

setTimeout(() => {

    document.getElementById("theEnd").scrollIntoView({
        behavior: "smooth"
    });

}, 3000);