let selectedName="";
let noMessages=["Are you sure?","Think again","Pakka?","Soche lo"];
let noIndex=0;
let yesSize=1;

function switchScreen(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function submitChoice(){
  const val=document.getElementById("choice").value;
  const msg=document.getElementById("message");
  const retry=document.getElementById("retry");

  selectedName=val;

  if(val==="Pariss"){
    msg.innerText="Pariss beta aap bache ho apke liye nhi he propose day";
    retry.classList.remove("hidden");
  }
  else if(val==="Sky"){
    msg.innerText="Sky beta aap abhi chotu baby hoo bhagoooo";
    retry.classList.remove("hidden");
  }
  else{
    document.getElementById("proposalText").innerText=
      `Hey ${selectedName} the lyricist, will you be my queen?`;
    switchScreen("screen3");
  }
}

function resetSelect(){
  document.getElementById("message").innerText="";
  document.getElementById("retry").classList.add("hidden");
}

function yesClicked(){
  document.getElementById("finalText").innerText=
    `Happy Propose Day ${selectedName} ❤️`;
  switchScreen("screen4");
}

function noClicked(){
  const btn=document.getElementById("noBtn");
  const yes=document.getElementById("yesBtn");

  btn.innerText=noMessages[noIndex%noMessages.length];
  noIndex++;

  btn.style.left=Math.random()*200+"px";
  btn.style.top=Math.random()*100+"px";

  yesSize+=0.3;
  yes.style.transform=`scale(${yesSize})`;
}
