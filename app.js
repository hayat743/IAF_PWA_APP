let user="", questions=[], answers={}, currentQ=0;
let timer, timeLeft=0, section="ENGLISH", currentMock=1;

function loadMock(n){
  currentMock=n;
  fetch(`mocks/mock${n}.json`)
  .then(r=>r.json())
  .then(d=>{
    questions=d;
    document.getElementById("mockScreen").style.display="none";
    document.getElementById("startScreen").style.display="block";
  });
}

function startTest(){
  user=document.getElementById("").value.trim();
  if(!user) return alert("Enter name");

  let save=JSON.parse(localStorage.getItem(user+"_mock"+currentMock))||{};
  currentQ=save.currentQ||0;
  answers=save.answers||{};

  document.getElementById("startScreen").style.display="none";
  document.getElementById("testScreen").style.display="block";

  if(currentQ<20){ section="ENGLISH"; timeLeft=20*60;}
  else{ section="OTHER"; timeLeft=25*60;}
function startTest() {
  score = 0;
  currentQ = 0;
  userAnswers = [];
  startTimer();

  document.getElementById("startScreen").style.display = "none";
  document.getElementById("testScreen").style.display = "block";

  showQuestion();
}

  startTimer(); loadQuestion();
}

function startTimer(){
  clearInterval(timer);
  timer=setInterval(()=>{
    if(timeLeft<=0){
      clearInterval(timer);
      if(section==="ENGLISH"){
        section="OTHER"; currentQ=Math.max(20,currentQ);
        timeLeft=25*60; startTimer(); loadQuestion();
      } else finishExam();
      return;
    }
    timeLeft--;
    document.getElementById("timer").innerText=
    `Time Left: ${Math.floor(timeLeft/60)}:${String(timeLeft%60).padStart(2,"0")}`;
  },1000);
}

function loadQuestion(){
  if(currentQ>=50) return finishExam();
  let q=questions[currentQ];
  document.getElementById("qCount").innerText=`Q ${currentQ+1}/50`;
  document.getElementById("questionBox").innerHTML=
  `<b>${q.hindi}</b><br>${q.english}`;
  document.getElementById("options").innerHTML=
  q.options.map((o,i)=>`<div class="option" onclick="saveAns(${i})">${o}</div>`).join("");
}

function saveAns(i){
  answers[currentQ]=i; currentQ++;
  localStorage.setItem(user+"_mock"+currentMock,JSON.stringify({currentQ,answers}));
  loadQuestion();
}

function prevQ(){ if(currentQ>0){currentQ--; loadQuestion();}}
function nextQ(){ if(currentQ<49){currentQ++; loadQuestion();}}

function finishExam(){
  clearInterval(timer);
  let c=0,w=0,u=0,score=0;
  questions.forEach((q,i)=>{
    if(answers[i]==undefined) u++;
    else if(answers[i]==q.answer){c++; score++;}
    else{w++; score-=0.25;}
  });
  document.body.innerHTML=
  `<h2>RESULT</h2>
  Name: ${user}<br>
  Correct: ${c}<br>
  Wrong: ${w}<br>
  Unattempted: ${u}<br>
  <h3>Score: ${score.toFixed(2)}/50</h3>`;
}

setInterval(()=>{
  let c=document.getElementById("clock");
  if(c) c.innerText=new Date().toLocaleTimeString();
},1000);