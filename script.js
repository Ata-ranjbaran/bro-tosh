const {
  gsap,
  gsap: { to, timeline, set, delayedCall },
  Splitting } =
window;

Splitting();

const BTN = document.querySelector('.birthday-button__button');
const SOUNDS = {
  CHEER: new Audio('https://s3-us-west-2.amazonaws.com/s3.codepen.io/605876/cheer.mp3'),
  MATCH: new Audio('https://s3-us-west-2.amazonaws.com/s3.codepen.io/605876/match-strike-trimmed.mp3'),
  TUNE: new Audio('https://s3-us-west-2.amazonaws.com/s3.codepen.io/605876/happy-birthday-trimmed.mp3'),
  ON: new Audio('https://assets.codepen.io/605876/switch-on.mp3'),
  BLOW: new Audio('https://s3-us-west-2.amazonaws.com/s3.codepen.io/605876/blow-out.mp3'),
  POP: new Audio('https://s3-us-west-2.amazonaws.com/s3.codepen.io/605876/pop-trimmed.mp3'),
  HORN: new Audio('https://s3-us-west-2.amazonaws.com/s3.codepen.io/605876/horn.mp3')
};

const birthdayMusic = document.getElementById('birthdayMusic');
const clickHint = document.getElementById('clickHint');

// ==========================================
// ۱. راه‌اندازی Canvas
// ==========================================
const canvas = document.createElement('canvas');
canvas.id = 'effect-canvas';
canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.pointerEvents = 'none';
canvas.style.zIndex = '9997';
document.body.appendChild(canvas);
const ctx = canvas.getContext('2d');

let cw, ch;
function resizeCanvas() {
  cw = canvas.width = window.innerWidth;
  ch = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// آرایه‌های ذخیره‌سازی ذرات
let sparkles = [];
let confetti = [];
let meteors = [];
let snowflakes = [];

let time = 0;

const colors = ['#ff6b9d', '#ffd93d', '#a29bfe', '#6bcB77', '#4d96ff', '#ff9a9e'];
const sparkleColors = ['#ffd93d', '#fff', '#ff9a9e', '#a29bfe'];

// ==========================================
// ۲. کلاس‌های ذرات
// ==========================================

// جرقه
class Sparkle {
  constructor() {
    this.x = Math.random() * cw;
    this.y = Math.random() * ch;
    this.size = Math.random() * 2 + 1;
    this.speedY = Math.random() * 1.5 + 0.5;
    this.speedX = (Math.random() - 0.5) * 1;
    this.opacity = Math.random();
    this.color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.opacity -= 0.01;
    if (this.y > ch || this.opacity <= 0) {
      this.y = -10;
      this.x = Math.random() * cw;
      this.opacity = 1;
    }
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// کاغذ رنگی
class ConfettiPiece {
  constructor(x, y) {
    this.x = x || cw / 2;
    this.y = y || ch / 2;
    this.size = Math.random() * 8 + 4;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 15 + 5;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed - 5;
    this.gravity = 0.3;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.2;
    this.opacity = 1;
  }
  update() {
    this.vy += this.gravity;
    this.vx *= 0.99;
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;
    if (this.y > ch + 50) this.opacity = 0;
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}

// شهاب‌سنگ
class Meteor {
  constructor() {
    this.reset();
    this.y = Math.random() * ch - ch; // شروع از بالای صفحه
  }
  reset() {
    this.x = Math.random() * cw + cw * 0.5; // شروع از سمت راست
    this.y = -100;
    this.length = Math.random() * 150 + 50;
    this.speed = Math.random() * 10 + 5;
    this.size = Math.random() * 2 + 1;
    this.angle = Math.PI / 4 + (Math.random() - 0.5) * 0.2; // زاویه به سمت پایین چپ
  }
  update() {
    this.x -= Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    if (this.y > ch + this.length || this.x < -this.length) {
      this.reset();
    }
  }
  draw() {
    ctx.beginPath();
    const endX = this.x + Math.cos(this.angle) * this.length;
    const endY = this.y - Math.sin(this.angle) * this.length;
    const gradient = ctx.createLinearGradient(this.x, this.y, endX, endY);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.strokeStyle = gradient;
    ctx.lineWidth = this.size;
    ctx.lineCap = 'round';
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }
}

// برف رنگی
class Snowflake {
  constructor() {
    this.x = Math.random() * cw;
    this.y = Math.random() * ch - ch;
    this.size = Math.random() * 3 + 1;
    this.speedY = Math.random() * 1.5 + 0.5;
    this.speedX = Math.random() * 1 - 0.5;
    this.swing = Math.random() * Math.PI * 2;
    this.swingSpeed = Math.random() * 0.02 + 0.01;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.opacity = Math.random() * 0.5 + 0.3;
  }
  update() {
    this.y += this.speedY;
    this.swing += this.swingSpeed;
    this.x += Math.sin(this.swing) * 0.5 + this.speedX;
    
    if (this.y > ch + 10) {
      this.y = -10;
      this.x = Math.random() * cw;
    }
    if (this.x > cw + 10) this.x = -10;
    if (this.x < -10) this.x = cw + 10;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// ==========================================
// ۳. پس‌زمینه متحرک (Aurora)
// ==========================================
function drawAurora() {
  if (!document.body.classList.contains('cake-locked')) return;

  ctx.save();
  const gradient = ctx.createRadialGradient(
    cw / 2 + Math.sin(time * 0.5) * 200,
    ch / 2 + Math.cos(time * 0.7) * 150,
    0, cw / 2, ch / 2, Math.max(cw, ch) / 1.5
  );
  
  const hue1 = (time * 10) % 360;
  const hue2 = (time * 10 + 120) % 360;
  
  gradient.addColorStop(0, `hsla(${hue1}, 80%, 60%, 0.15)`);
  gradient.addColorStop(0.5, `hsla(${hue2}, 80%, 50%, 0.08)`);
  gradient.addColorStop(1, 'transparent');
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, cw, ch);
  ctx.restore();
}

// ==========================================
// ۴. حلقه انیمیشن
// ==========================================
function animateEffects() {
  ctx.clearRect(0, 0, cw, ch);
  
  drawAurora();

  // رسم ذرات به ترتیب لایه‌بندی (از پشت به جلو)
  snowflakes.forEach(s => { s.update(); s.draw(); });
  meteors.forEach(m => { m.update(); m.draw(); });
  sparkles.forEach(s => { s.update(); s.draw(); });
  
  confetti.forEach(c => { c.update(); c.draw(); });
  confetti = confetti.filter(c => c.opacity > 0);

  time += 0.02;
  requestAnimationFrame(animateEffects);
}
animateEffects();

// ==========================================
// ۵. کنترلرهای شروع و توقف
// ==========================================

let sparkleInterval = null;
function startSparkles() {
  for (let i = 0; i < 50; i++) sparkles.push(new Sparkle());
  sparkleInterval = setInterval(() => {
    for (let i = 0; i < 3; i++) sparkles.push(new Sparkle());
    if (sparkles.length > 200) sparkles.splice(0, sparkles.length - 200);
  }, 100);
}

function stopSparkles() {
  if (sparkleInterval) {
    clearInterval(sparkleInterval);
    sparkleInterval = null;
  }
  sparkles = [];
}

function explodeConfetti() {
  const points = [
    { x: cw / 2, y: ch / 2 },
    { x: cw * 0.2, y: ch * 0.7 },
    { x: cw * 0.8, y: ch * 0.7 },
    { x: cw * 0.5, y: ch * 0.3 }
  ];
  points.forEach(point => {
    for (let i = 0; i < 80; i++) {
      confetti.push(new ConfettiPiece(point.x, point.y));
    }
  });
}

// شروع شهاب‌سنگ‌ها و برف
function startMeteorsAndSnow() {
  // ایجاد ۲۰ شهاب‌سنگ اولیه
  for (let i = 0; i < 20; i++) {
    meteors.push(new Meteor());
  }
  // ایجاد ۱۰۰ دانه برف
  for (let i = 0; i < 100; i++) {
    snowflakes.push(new Snowflake());
  }
}

// ==========================================
// ۶. انیمیشن‌های کیک (بدون تغییر)
// ==========================================
const EYES = document.querySelector('.cake__eyes');
const BLINK = eyes => {
  gsap.set(eyes, { scaleY: 1 });
  if (eyes.BLINK_TL) eyes.BLINK_TL.kill();
  eyes.BLINK_TL = new gsap.timeline({
    delay: Math.floor(Math.random() * 4) + 1,
    onComplete: () => BLINK(eyes) });
  eyes.BLINK_TL.to(eyes, {
    duration: 0.05, transformOrigin: '50% 50%',
    scaleY: 0, yoyo: true, repeat: 1 });
};
BLINK(EYES);

const FROSTING_TL = () =>
timeline().
to('#frosting', { scaleX: 1.015, duration: 0.25 }, 0).
to('#frosting', { scaleY: 1, duration: 1 }, 0).
to('#frosting', { duration: 1, morphSVG: '.cake__frosting--end' }, 0);

const SPRINKLES_TL = () =>
timeline().to('.cake__sprinkle', { scale: 1, duration: 0.06, stagger: 0.02 });

const SPIN_TL = () =>
timeline().
set('.cake__frosting-patch', { display: 'block' }).
to(['.cake__frosting--duplicate', '.cake__sprinkles--duplicate'], { x: 0, duration: 1 }, 0).
to(['.cake__frosting--start', '.cake__sprinkles--initial'], { x: 65, duration: 1 }, 0).
to('.cake__face', { duration: 1, x: -48.82 }, 0);

const flickerSpeed = 0.1;
const FLICKER_TL = timeline().
to('.candle__flame-outer', { duration: flickerSpeed, repeat: -1, yoyo: true, morphSVG: '#flame-outer' }).
to('.candle__flame-inner', { duration: flickerSpeed, repeat: -1, yoyo: true, morphSVG: '#flame-inner' }, 0);

const SHAKE_TL = () =>
timeline({ delay: 0.5 }).
set('.cake__face', { display: 'none' }).
set('.cake__face--straining', { display: 'block' }).
to('.birthday-button', {
  onComplete: () => {
    set('.cake__face--straining', { display: 'none' });
    set('.cake__face', { display: 'block' });
  },
  x: 1, y: 1, repeat: 13, duration: 0.1 }, 0).
to('.cake__candle', {
  onComplete: () => { FLICKER_TL.play(); },
  onStart: () => {
    SOUNDS.POP.play();
    delayedCall(0.2, () => SOUNDS.POP.play());
    delayedCall(0.4, () => SOUNDS.POP.play());
  },
  ease: 'Elastic.easeOut', duration: 0.2, stagger: 0.2, scaleY: 1 }, 0.2);

const FLAME_TL = () =>
timeline({}).
to('.cake__candle', { '--flame': 1, stagger: 0.2, duration: 0.1 }).
to('body', { '--flame': 1, '--lightness': 5, duration: 0.2, delay: 0.2 });

const LIGHTS_OUT = () =>
timeline().to('body', {
  onStart: () => SOUNDS.BLOW.play(),
  delay: 0.5,
  '--lightness': 8,
  duration: 0.1 });

const RESET = () => {
  set('.char', {
    '--hue': () => Math.random() * 360,
    '--char-sat': 0, '--char-light': 0,
    x: 0, y: 0, opacity: 1 });
  set('body', {
    '--frosting-hue': Math.random() * 360,
    '--glow-saturation': 50, '--glow-lightness': 35,
    '--glow-alpha': 0.4, '--transparency-alpha': 0, '--flame': 0 });
  set('.cake__candle', { '--flame': 0 });
  to('body', { '--lightness': 50, duration: 0.25 });
  set('.cake__frosting--end', { opacity: 0 });
  set('#frosting', { transformOrigin: '50% 10%', scaleX: 0, scaleY: 0 });
  set('.cake__frosting-patch', { display: 'none' });
  set(['.cake__frosting--duplicate', '.cake__sprinkles--duplicate'], { x: -65 });
  set('.cake__face', { x: -110 });
  set('.cake__face--straining', { display: 'none' });
  set('.cake__sprinkle', {
    '--sprinkle-hue': () => Math.random() * 360,
    scale: 0, transformOrigin: '50% 50%' });
  set('.birthday-button', { scale: 0.6, x: 0, y: 0 });
  set('.birthday-button__cake', { display: 'none' });
  set('.cake__candle', { scaleY: 0, transformOrigin: '50% 100%' });
  document.body.classList.remove('cake-locked');
};
RESET();

const MASTER_TL = timeline({
  onStart: () => { SOUNDS.ON.play(); },
  onComplete: () => { BTN.removeAttribute('disabled'); },
  paused: true }).
set('.birthday-button__cake', { display: 'block' }).
to('.birthday-button', { onStart: () => SOUNDS.CHEER.play(), scale: 1, duration: 0.2 }).
to('.char', { '--char-sat': 70, '--char-light': 65, duration: 0.2 }, 0).
to('.char', {
  onStart: () => SOUNDS.HORN.play(),
  delay: 0.75,
  y: () => gsap.utils.random(-100, -200),
  x: () => gsap.utils.random(-50, 50),
  duration: () => gsap.utils.random(0.5, 1) }).
to('.char', { opacity: 0, duration: 0.25 }, '>-0.5').
add(FROSTING_TL()).
add(SPRINKLES_TL()).
add(SPIN_TL()).
add(SHAKE_TL()).
add(FLAME_TL(), 'FLAME_ON').
add(LIGHTS_OUT(), 'LIGHTS_OUT');

BTN.addEventListener('click', () => {
  BTN.setAttribute('disabled', true);
  
  if (birthdayMusic) {
    birthdayMusic.volume = 0.5;
    birthdayMusic.currentTime = 0;
    birthdayMusic.play().catch(err => console.warn('آهنگ:', err));
  }

  if (clickHint) clickHint.classList.add('hide');
  MASTER_TL.restart();
  startTimer(90);

  setTimeout(() => {
    document.body.classList.add('cake-locked');
  }, 8000); 
});

SOUNDS.TUNE.muted = SOUNDS.MATCH.muted = SOUNDS.HORN.muted = SOUNDS.POP.muted = SOUNDS.CHEER.muted = SOUNDS.BLOW.muted = SOUNDS.ON.muted = true;

const toggleAudio = () => {
  SOUNDS.TUNE.muted = SOUNDS.MATCH.muted = SOUNDS.POP.muted = SOUNDS.HORN.muted = SOUNDS.CHEER.muted = SOUNDS.BLOW.muted = SOUNDS.ON.muted = !SOUNDS.BLOW.muted;
};
document.querySelector('#volume').addEventListener('input', toggleAudio);

// ==========================================
// ۷. تایمر با زمان‌بندی جدید افکت‌ها
// ==========================================
let timerInterval = null;
let sparklesStarted = false;
let confettiExploded = false;
let meteorsStarted = false;

function startTimer(seconds) {
  if (timerInterval) clearInterval(timerInterval);

  let timerEl = document.getElementById('countdown-timer');
  if (!timerEl) {
    timerEl = document.createElement('div');
    timerEl.id = 'countdown-timer';
    document.body.appendChild(timerEl);
  }
  timerEl.style.display = 'block';
  let remaining = seconds;

  function update() {
    const m = Math.floor(remaining / 60);
    const s = remaining % 60;
    timerEl.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    
    // شروع جرقه‌ها در 1:20 (10 ثانیه بعد از شروع)
    if (remaining === 80 && !sparklesStarted) {
      sparklesStarted = true;
      startSparkles();
    }
    
    // انفجار کاغذ رنگی + شروع شهاب‌سنگ و برف در 0:40
    if (remaining === 40 && !confettiExploded) {
      confettiExploded = true;
      meteorsStarted = true;
      stopSparkles();
      explodeConfetti();
      startMeteorsAndSnow();
    }
  }
  update();

  timerInterval = setInterval(() => {
    remaining--;
    update();
    if (remaining <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerEl.style.display = 'none';
      stopSparkles();
      showFinalMessage();
    }
  }, 1000);
}

// ==========================================
// ۸. پیام نهایی
// ==========================================
function showFinalMessage() {
//   let msgEl = document.getElementById('final-message');
//   if (!msgEl) {
//     msgEl = document.createElement('div');
//     msgEl.id = 'final-message';
//     msgEl.innerHTML = 'فکر کردی جشن تموم شد؟<br>تازه شروع شده 😉';
//     document.body.appendChild(msgEl);
//   }
//   msgEl.style.display = 'block';
//   gsap.fromTo(msgEl,
//     { opacity: 0, scale: 0.5, y: 50 },
//     { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'back.out(1.7)' }
//   );
    setTimeout(() => {
    showInteractivePopup();
  }, 2000); // بعد از 2 ثانیه پاپ‌آپ نشون داده ب
}

// ==========================================
// ۹. پاپ‌آپ تعاملی (بعد از تایمر)
// ==========================================
const popup = document.getElementById('interactive-popup');
const popupText = document.getElementById('popupText');
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const popupBox = document.querySelector('.popup-box');

// متن‌های پاپ‌آپ
const MESSAGES = {
  initial: "تولدی چوخ تبریک میگم.<br> حتما کیک دن منه د ورها  😊",
  no: "تا کیک ورمینجان گیتمیجام اوبیر مرحلیه 😏",
  final: "یاخجی 🥰 کیک یاپیشدی <br> فکر کردی تموم شد ؟ <br> نه هنوز مونده بزن بریم"
};

// تابع نمایش پاپ‌آپ
function showInteractivePopup() {
  popup.classList.add('show');
  popupText.innerHTML = MESSAGES.initial;
  popupBox.classList.remove('final');
  btnYes.textContent = 'باشه';
  btnNo.style.display = 'inline-block';
}

// دکمه "نه"
btnNo.addEventListener('click', () => {
  // تغییر متن به پیام "نه"
  popupText.innerHTML = MESSAGES.no;
  
  // افکت لرزش کوچیک
  popupBox.style.transform = 'scale(1)';
  setTimeout(() => {
    popupBox.style.transform = 'scale(1.05)';
    setTimeout(() => popupBox.style.transform = 'scale(1)', 100);
  }, 100);
});

// دکمه "باشه"
btnYes.addEventListener('click', () => {
  // اگه هنوز پیام اولیه یا "نه" هست، برو به پیام نهایی
  if (popupText.innerHTML !== MESSAGES.final) {
    popupText.innerHTML = MESSAGES.final;
    popupBox.classList.add('final');
    btnYes.textContent = 'بریم!';
  } else {
    // اگه پیام نهایی بود، برو به صفحه بعدی
    window.location.href = 'memory.html';
  }
});