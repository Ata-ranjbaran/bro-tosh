// ==========================================
// دیتای خاطرات (این رو بعداً با عکس و متن خودت پر کن)
// ==========================================
const memories = [
  {
    image: 'image/IMG_20261210_175105_669.jpg',
    title: 'خاطره اول',
    text: 'جزو قدیمی ترین خاطره ها و یادان چیخمیش ترین لر 🚶‍♂️'
  },
  {
    image: 'image/IMG_20261210_172440_655.jpg',
    title: 'خاطره دوم',
    text: 'او لحظه به یاد ماندنی البته تلخ دن عکسیم یوخ و تنها بونی تاپا بولدوم 😊🤣'
  },
  {
    image: 'image/IMG_20261210_175516_777.jpg',
    title: 'خاطره سوم',
    text: 'بورا که کاملا یادیندا چون سنن عکس تاپامادیم اوزومع گویدوم😌🤣'
  },
  {
    image: 'image/IMG_20261210_175039_185.jpg',
    title: 'خاطره چهارم',
    text: 'چوخ خاص لحظه ای دی اهنگ و هاوا و اوت 🔥💯'
  },
  {
    image: 'image/IMG_20261210_174623_295.jpg',
    title: 'خاطره پنجم',
    text: 'به قول خودت (2انسان معمولی در یک قاب با صدای راز بقا)'
  },
  {
    image: 'image/IMG_20261210_172440_836.jpg',
    title: 'خاطره ششم',
    text: 'کشکسرای قشح خاطره لرینن(محرم گیرین ها دامینا چیخدیخ)😶😂'
  },
  {
    image: 'image/Gemini_Generated_Image_6c5eh6c5eh6c5eh6.jpg',
    title: 'خاطره هفتم',
    text: 'بوردا عکس تاپامادیم هوش مصنوعی نن دوزتدیم (ولی چوخ دانشدیخ و یاپیشدی)👊😂'
  },
  {
    image: 'image/IMG_20261115_003405_953.jpg',
    title: 'خاطره هشتم',
    text: 'از جمله خاطراتی که هر وقت یادیما دوشور  سانجیلانیرام 🤣🤣🤣'
  },
  {
    image: 'image/IMG_20261210_175120_249.jpg',
    title: 'خاطره نهم',
    text: 'یک خاطره بسیاررررر نوستالژی که گالری مامان نان کشف المیشم 😂😂'
  }
];

// ==========================================
// رفرنس‌ها
// ==========================================
const voiceSection = document.getElementById('voice-section');
const memorySection = document.getElementById('memory-section');
const myVoice = document.getElementById('myVoice');
const skipVoiceBtn = document.getElementById('skipVoiceBtn');
const memoryGrid = document.getElementById('memoryGrid');
const openedCount = document.getElementById('openedCount');
const progressFill = document.getElementById('progressFill');

const memoryPopup = document.getElementById('memory-popup');
const closePopup = document.getElementById('closePopup');
const popupImage = document.getElementById('popupImage');
const popupTitle = document.getElementById('popupTitle');
const popupText = document.getElementById('popupText');

let openedBoxes = 0;

// ==========================================
// انتقال از بخش ویس به خاطره‌بازی
// ==========================================
function goToMemorySection() {
  voiceSection.classList.remove('active');
  memorySection.classList.add('active');
  buildMemoryGrid();
}

// وقتی ویس تموم شد
myVoice.addEventListener('ended', goToMemorySection);

// دکمه رد کردن ویس
skipVoiceBtn.addEventListener('click', () => {
  myVoice.pause();
  goToMemorySection();
});

// ==========================================
// ساخت باکس‌ها
// ==========================================
function buildMemoryGrid() {
  memoryGrid.innerHTML = '';
  memories.forEach((memory, index) => {
    const box = document.createElement('div');
    box.className = 'memory-box';
    box.innerHTML = `
      <div class="gift-icon">🎁</div>
      <div class="box-number">${index + 1}</div>
    `;
    box.addEventListener('click', () => openMemory(index, box));
    memoryGrid.appendChild(box);
  });
}

// ==========================================
// باز کردن خاطره
// ==========================================
function openMemory(index, box) {
  const memory = memories[index];
  popupImage.src = memory.image;
  popupTitle.textContent = memory.title;
  popupText.textContent = memory.text;
  
  memoryPopup.classList.add('show');

  // علامت‌گذاری باکس به عنوان باز شده
  if (!box.classList.contains('opened')) {
    box.classList.add('opened');
    box.innerHTML = `<div class="gift-icon">✅</div>`;
    openedBoxes++;
    updateProgress();
        checkAllBoxesOpened();

  }
}

// ==========================================
// به‌روزرسانی نوار پیشرفت
// ==========================================
function updateProgress() {
  openedCount.textContent = openedBoxes;
  const percent = (openedBoxes / memories.length) * 100;
  progressFill.style.width = percent + '%';
}

// ==========================================
// بستن پاپ‌آپ
// ==========================================
closePopup.addEventListener('click', () => {
  memoryPopup.classList.remove('show');
});

// بستن با کلیک بیرون پاپ‌آپ
memoryPopup.addEventListener('click', (e) => {
  if (e.target === memoryPopup) {
    memoryPopup.classList.remove('show');
  }
});

// ==========================================
// نمایش پیام پایانی پس از باز شدن همه باکس‌ها
// ==========================================
function checkAllBoxesOpened() {
  if (openedBoxes === memories.length) {
    // یه کم صبر کن تا کاربر آخرین پاپ‌آپ رو ببنده
    setTimeout(() => {
      showFinalMessage();
    }, 1000);
  }
}

function showFinalMessage() {
  const finalBox = document.getElementById('final-message-box');
  if (!finalBox) return;
  
  finalBox.classList.add('show');
  
  // افکت فشفشه (اختیاری)
  launchConfetti();
}

// افکت فشفشه ساده برای پایان
function launchConfetti() {
  const colors = ['#ff6b9d', '#ffd93d', '#a29bfe', '#6bcB77', '#4d96ff', '#ff9a9e'];
  
  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.style.cssText = `
        position: fixed;
        width: ${Math.random() * 10 + 5}px;
        height: ${Math.random() * 10 + 5}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        left: ${Math.random() * 100}%;
        top: -20px;
        z-index: 99998;
        pointer-events: none;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        transform: rotate(${Math.random() * 360}deg);
      `;
      document.body.appendChild(confetti);
      
      const duration = Math.random() * 3000 + 2000;
      const rotation = Math.random() * 720 - 360;
      
      confetti.animate([
        { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
        { transform: `translateY(${window.innerHeight + 50}px) rotate(${rotation}deg)`, opacity: 0 }
      ], {
        duration: duration,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      });
      
      setTimeout(() => confetti.remove(), duration);
    }, i * 30);
  }
}