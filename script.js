const btn = document.getElementById('surprise-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const surpriseScreen = document.getElementById('surprise-screen');
const lyricsContainer = document.getElementById('lyrics');
const photoGallery = document.querySelectorAll('.photo-carousel img');
const music = document.getElementById('bg-music');
const finalSlide = document.getElementById('final-slide');
const emojiSlide = document.getElementById('emoji-slide');
const finalText = document.getElementById('final-text');

const lyrics = [
"Maya tmro lagxa ni haiiii",
"basidinu sadhai mero bhaiiii",
"yaaaad maa tmrooooooo samjhiii basneee xuuuuuu",
"aaaaiii yo man laiiii (angaliiiiiiiiiiiii dinuuuuu)",
"timro lagiiiii yoo gettt ma lekhdeiii xuuuuuuu",
"timrai sachiiiiii ksmmmm khadei zxuuuuuu",
"meriiiii mayaaaluuuuu tmeeeeee priyaaaaa xauuu",
"timmmiii binaaaaaaa adhuroooo xuuu maaaaaaaaaa",
"Aai yo man lai angali deu na",
"I love you so much mero mutu ko tukra ❤️"
];

function typeWriter(el,text,delay=130){
  return new Promise(resolve=>{
    let i=0;
    const interval = setInterval(()=>{
      el.innerHTML += text.charAt(i);
      i++;
      if(i >= text.length){ clearInterval(interval); resolve(); }
    }, delay);
  });
}

btn.addEventListener('click', async ()=>{
  welcomeScreen.style.display = 'none';
  surpriseScreen.classList.remove('hidden');

  // Play audio
  music.play().catch(()=>alert("Tap anywhere to play music 🎵"));

  // Wait 5 seconds
  await new Promise(r=>setTimeout(r,5000));

  // Photo loop
  let index = 0;
  photoGallery.forEach(img=>img.classList.remove('active'));
  photoGallery[index].classList.add('active');
  const photoLoop = setInterval(()=>{
    photoGallery.forEach(img=>img.classList.remove('active'));
    photoGallery[index].classList.add('active');
    index = (index + 1) % photoGallery.length;
  }, 2500);

  // Lyrics typing
  lyricsContainer.innerHTML = '';
  for(let line of lyrics){
    const p = document.createElement('p');
    lyricsContainer.appendChild(p);
    await typeWriter(p, line, 130);
    await new Promise(r=>setTimeout(r,500));
  }

  clearInterval(photoLoop);
  surpriseScreen.style.display = 'none';

  // Final slide
  finalSlide.classList.remove('hidden');

  for(let i=0;i<30;i++){
    const span = document.createElement('span');
    span.innerText = '❤️';
    span.style.left = Math.random()*90 + '%';
    span.style.fontSize = (20+Math.random()*30) + 'px';
    span.style.animationDuration = (3+Math.random()*3)+'s';
    span.style.animationDelay = (i*0.1)+'s';
    emojiSlide.appendChild(span);
  }

  setTimeout(()=>{
    finalText.style.opacity = 1;
    finalText.style.transform = 'scale(1)';
  }, 1000);
});