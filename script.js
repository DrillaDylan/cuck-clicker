	let cookies = 0;

    let cookieClick = 1;

    let upgradeCost = 15;

    const cookieCount = document.getElementById ("count");
    cookieCount.innerHTML = "COOKIES: 0"

    const tPic = document.getElementById("trophyPic");
    
    const whip = document.createElement("img");

    let slaveInterval = null;

    const cuckText = document.createElement("p");

    const cuckVar = document.getElementById("throne");

    const cuckFeature = document.createElement("button");

    const asmrVar = document.getElementById("ASMRAudio"); 
    let isPlaying = false;

    const cuckBox = document.getElementById("quad1");

    document.getElementById("alcImageId").addEventListener("click", drinkFunction);
    document.getElementById('shadowDiv').style.opacity = "0";

    let isDrunk = false;

    let buyCuckPurchased = false;
    let buyMotivationPurchased = false;
    let buyServantPurchased = false;
    let buyASMRPurchased = false;
    let buyGamblePurchased = false;
    let buyPotionPurchased = false;

	let hacking =false;
	setInterval( ()=> {
		if (cookies > 100000000000 && hacking === false) {
			alert("stop hacking you fuck, or if you're just really good please continue.");
			hacking = true; 
		}
	},1000);


    if (window.innerHeight > 912) {
        const filler = document.createElement("h1");
        filler.innerHTML = "Your aspect ratio is different to mine. Fatass.";
        document.body.appendChild(filler);
        filler.classList.add("fillerBox");
        alert("screen big");
        document.querySelector("html").style.border = "3px solid black";
   }






function addCookies() {
    cookies = cookies + cookieClick;
    updateCount()
}

function updateCount(){
   cookieCount.innerHTML = `COOKIES: ${cookies}`
}

function upgrade() {
    if (cookies >= upgradeCost)
    {cookieClick = Math.round(cookieClick * 1.2 +1);
    cookies = cookies - upgradeCost;
    upgradeCost = Math.round(upgradeCost * 1.3);
    upgradeButton.innerHTML = `UPGRADE! (cost:${upgradeCost})`;
    updateCount()
    }
}



/*UPGRADES*/

function buyCuck(){

    if (cookies >= 1000){
    if (buyCuckPurchased === false){

    cookies = cookies - 1000
    updateCount()



    cuckVar.setAttribute("src", "actualImgs/cuckchair.jpg");
    cuckVar.classList.add("cuckQuad");
    cuckBox.appendChild(cuckVar);  

    cuckFeature.innerHTML = "CUCK";
    cuckFeature.addEventListener("click", cuck);
    cuckBox.appendChild(cuckFeature);
    cuckFeature.title = "rest your cuck ass"
    cuckFeature.classList.add("cuckButton");

    cuckText.classList.add("cuckTextStyle");
    cuckBox.appendChild(cuckText);
    cuckText.innerHTML = "Wife's boyfriend ready"

    document.getElementById("buyCuckUpgrade").classList.add("greyedOut");
    document.getElementById("quad1").style.visibility = "visible";
    buyCuckPurchased = true;

}}}

function buyMotivation(){

    if (cookies >= 500){
    if (buyMotivationPurchased === false){
    cookies = cookies - 500;
    updateCount()

        const qGirl = document.createElement("button");
        qGirl.innerHTML = "No mama i like girls!";
        qGirl.addEventListener("click", qGirlImg)
        function qGirlImg() {whatMotivation.src = "notWFaps/AJOKEIPROMISE.webp"; qMale.remove(); qGirl.remove();}
        document.querySelector(".thirds").appendChild(qGirl)
        qGirl.classList.add("qGirl")

        const qMale = document.createElement("button");
        qMale.innerHTML = "Looks female enough";
        qMale.addEventListener("click", qMaleImg)
        function qMaleImg() {whatMotivation.src = "notWFaps/DONOTOPEN.webp"; qMale.remove(); qGirl.remove();}
        document.querySelector(".thirds").appendChild(qMale)
        qMale.classList.add("qMale")


    document.getElementById("buyMotivationUpgrade").classList.add("greyedOut")
    buyMotivationPurchased = true;

}}}

function buyServant(){
    if (cookies >= 1250){
    if (buyServantPurchased === false){
    cookies = cookies - 1250
    updateCount()
    backToWork();

    document.getElementById("buyServantUpgrade").classList.add("greyedOut")
    buyServantPurchased = true;

}}}

function buyASMR(){

    if (cookies >= 1750){
    if (buyASMRPurchased === false){

    cookies = cookies - 1750;
    updateCount()

    document.getElementById("buyASMRUpgrade").classList.add("greyedOut");
    document.getElementById("quad2").style.visibility = "visible";
    buyASMRPurchased = true;

}}}

function buyGamble(){

    if (cookies >= 2000){
    if (buyGamblePurchased === false){

    cookies = cookies - 2000;
    updateCount()

    document.getElementById("buyGambleUpgrade").classList.add("greyedOut");
    document.getElementById("quad3").style.visibility = "visible";
    buyGamblePurchased = true;

}}}

function buyPotion(){

    if (cookies >= 5000){
    if (buyPotionPurchased === false){

    cookies = cookies - 5000;
    updateCount()

    document.getElementById("buyPotionUpgrade").classList.add("greyedOut");
    document.getElementById("quad4").style.visibility = "visible";
    buyPotionPurchased = true;
}}}

/*END UPGRADES*/




function cuck() {
        setTimeout(()=> {
        cookies = cookies + (cookieClick * 30) 
        updateCount()
        cuckText.innerHTML = "Wife's boyfriend ready"
        cuckBox.appendChild(cuckFeature);
    }  ,5000)

        cuckText.innerHTML = "Cucking . . .";
        cuckFeature.remove();
    }


/*SLAVE STUFF*/
function backToWork() {
    if (slaveInterval === null) {
        slaveInterval = setInterval(addCookies, 250);
    }
	document.getElementById("whipAudio").play();
    document.getElementById("dudePic").src = "actualImgs/oldServant.jpg";
    document.getElementById("dudePic").classList.add("workingDudeImg");
    setTimeout ( tiredOfWork, sleepTime());


    whip.remove();
    
}

function tiredOfWork() {
    clearInterval(slaveInterval);
    slaveInterval = null;

    document.getElementById("dudePic").src = "actualImgs/sleepServant.jpg"

    whip.addEventListener("click", backToWork);
    whip.setAttribute("src", "actualImgs/images (1).jpg");
    whip.setAttribute("title", "kindly remind them");
    whip.classList.add("whipImg");
    document.body.appendChild(whip)
}

function sleepTime() {
    return Math.floor(Math.random() * (25000 - 10000 + 1)) + 7000;
}
/*END SLAVE STUFF*/

function toggleAudio() {

    if(isPlaying){
			asmrVar.pause();
            document.querySelector(".toggleBtn").style.left = "0px";
            document.querySelector(".toggleBox").style.backgroundColor = "rgb(247, 32, 32)";
    }
    else{
        asmrVar.play();
        document.querySelector(".toggleBtn").style.left = "157px";
        document.querySelector(".toggleBox").style.backgroundColor = "rgb(33, 199, 5)";
    }

    isPlaying=!isPlaying;
}

function guess() {

    if (cookies > 100){

        cookies = Math.floor(cookies - (0.3*cookies));
        updateCount()

        if (1 === Math.floor(Math.random() * 10)) {
        
            alert("Holy shit you actually won god damn"); cookies = cookies + cookieClick * 1000;
            updateCount()}

} else {
    alert("Out of cookies. Consider a job, a loan or keys")
}

}

function drinkFunction() {
    if(isDrunk === false){
        setTimeout(()=>{
            document.getElementById('shadowDiv').style.opacity = "0";
            cookieClick = Math.floor( cookieClick/5);
            isDrunk = false;
        },5000);

        document.getElementById('shadowDiv').style.opacity = "1";
        cookieClick = cookieClick * 5;
        isDrunk = true;
    }
}

function win() {

        if (cookies >=1000000) {
            if (buyCuckPurchased && buyMotivationPurchased && buyServantPurchased && buyASMRPurchased && buyGamblePurchased && buyPotionPurchased) {
            cookies = cookies - 1000000;
            updateCount()
            alert ('you win yay!!!!!!!!! Now get a job.');
            tPic.setAttribute("src", "actualImgs/trophy.png" );
            document.querySelector(".winButton").remove();
            document.querySelector(".upgradeBox").remove();
        }   
        else { alert (`Hey dickhead maybe buy all my upgrades before finishing the damn game`);}
    }  else {alert("you're too broke to win bitch ass")} 
}

