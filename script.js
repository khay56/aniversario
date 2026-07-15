
// =======================
// DADOS DO JOGO
// =======================

const world = {

    regions: [

        {
            id: 1,
            position: ["10%", "20%"],

            image: "assets/images/leaf1.png",
            grayImage: "assets/images/leaf1-gray.png",

            messages: [
                {
                    author: "Lala",
                    text: "Dale Lucas"
                },
                {
                    author: "Manny",
                    text: "VAMO GREMIOOOO"
                }
            ]
        },

        {
            id: 2,
            position: ["70%", "15%"],

            image: "assets/images/leaf2.png",
            grayImage: "assets/images/leaf2-gray.png",

            messages: [
                {
                    author: "Becayuo",
                    text: "FELIZ ANIVERSÁRIO FRIO E CALCULISTAAAA"
                },
                {
                    author: "Morgan",
                    text: "Feliz dia do bolo luhh!! você eh um amigo incrivel, te admiro muito como mestre e como pessoa; tu é um mano muito criativo, foda das galaxias, te amo!! feliz aniversario!!"
                }
            ]
        },

        {
            id: 3,
            position: ["20%", "70%"],

            image: "assets/images/leaf1.png",
            grayImage: "assets/images/leaf1-gray.png",

            messages: [
                {
                    author: "Siblay",
                    text: "TAQUEI O PAU NO GRÊMIO"
                },
                {
                    author: "Gigi",
                    text: "Boa sorte com o seu novo começo luquinhas."
                }
            ]
        },

        {
            id: 4,
            position: ["75%", "70%"],

            image: "assets/images/leaf2.png",
            grayImage: "assets/images/leaf2-gray.png",

            messages: [
                {
                    author: "Juju",
                    text: "Feliz ANIVERSÁRIO LUSCAAAAAAAA, tudo de bom pra você hoje e sempre. obrigada por todas as oportunidades de me encaixar no seu universo muito especial para todos nós(mesmo com meus altos defeitos e agora limites)!!! espero que você possa transcender em sabedoria e ser você cada vez mais, te amamos 🩷"
                },
            
            ]
        },

        {
            id: 5,
            position: ["45%", "10%"],

            image: "assets/images/leaf1.png",
            grayImage: "assets/images/leaf1-gray.png",

            messages: [
                {
                    author: "isabela",
                    text: "oi lucas parabéns"
                },
                
            ]
        },

        {
            id: 6,
            position: ["10%", "50%"],

            image: "assets/images/leaf2.png",
            grayImage: "assets/images/leaf2-gray.png",

            messages: [
                {
                    author: "beh",
                    text: "Feliz Niver Lusca, venho aqui te dizer muito parabens, se ta mais veio agora. E bom tudo que eu tenho a dizer é que você traz mais cor nesse Jardim pálido amigo."
                },
                
            ]
        },

        {
            id: 7,
            position: ["70%", "50%"],

            image: "assets/images/leaf1.png",
            grayImage: "assets/images/leaf1-gray.png",

            messages: [
                {
                    author: "Mary",
                    text: "Parabéns, meio a meio! Desejo felicidades, sucesso e que você consiga muitas coisas boas na casa de apostas, lembre-se de apostar com sabedoria e não roube meu homem de mim se não eu te quebro. Feliz aniversário!"
                },
               
            ]
        }

    ]

};


// =======================
// ELEMENTOS DO HTML
// =======================


let explored = [];
let currentRegion = null;
let currentElement = null;
let currentMessage = 0;
let galleryMode = false;

const pressStart =
document.querySelector("#press-start");


const titleContent =
document.querySelector("#title-content");


const start =
document.querySelector("#start-btn");


const game =
document.querySelector("#game");


const map =
document.querySelector("#map");


const dialogue =
document.querySelector("#dialogue");


const author =
document.querySelector("#author");


const text =
document.querySelector("#dialogue-text");


const progress =
document.querySelector("#progress");


const castle =
document.querySelector("#castle");



// Áudios

const titleMusic =
document.getElementById("titleMusic");


const worldMusic =
document.getElementById("worldMusic");


const endingMusic =
document.getElementById("endingMusic");


const dialogueSound =
document.getElementById("dialogueSound");


// Som opcional (caso você adicione depois)

const clickSound =
document.getElementById("clickSound");




// Volume

titleMusic.volume = 0.1;

worldMusic.volume = 0.1;

endingMusic.volume = 0.1;

dialogueSound.volume = 0.30;


if(clickSound){

    clickSound.volume = 0.4;

}





// =======================
// PRIMEIRA TELA
// =======================


pressStart.onclick = () => {


    pressStart.classList.add("hidden");


    titleContent.classList.remove("hidden");


    titleMusic.currentTime = 0;

    titleMusic.play();


};




// =======================
// CRIAR REGIÕES
// =======================


world.regions.forEach(region=>{


    let div = document.createElement("div");


    div.className = "region";


    div.style.left = region.position[0];

    div.style.top = region.position[1];

    div.style.cursor = "pointer";

    let img = document.createElement("img");


    img.src = region.image;

    img.className = "leaf";

    div.appendChild(img);


    div.onclick = () => openRegion(region, div);


    map.appendChild(div);


});





// =======================
// COMEÇAR JOGO
// =======================


start.onclick = () => {


    titleMusic.pause();

    titleMusic.currentTime = 0;



    worldMusic.currentTime = 0;

    worldMusic.play();



    document.querySelector("#start-screen")
    .classList.add("hidden");


    game.classList.remove("hidden");


};





// =======================
// ZOOM DA CAMERA
// =======================


function zoomRegion(element){


    const rect = element.getBoundingClientRect();


    const centerX = window.innerWidth / 2;

    const centerY = window.innerHeight / 2;


    const elementX = rect.left + rect.width / 2;

    const elementY = rect.top + rect.height / 2;


    const moveX = centerX - elementX;

    const moveY = centerY - elementY;



    map.style.transform =
    `translate(${moveX}px, ${moveY}px) scale(1.3)`;


}





// =======================
// ABRIR PERSONAGEM
// =======================


function openRegion(region, element){

    if(explored.includes(region.id) && !galleryMode){
    return;
}

    currentRegion = region;
    currentElement = element;
    currentMessage = 0;

    if(clickSound){

        clickSound.currentTime = 0;
        clickSound.play();

    }

    zoomRegion(element);

    setTimeout(() => {

        dialogue.classList.remove("hidden");

        showCurrentMessage();

    },700);

}



function showCurrentMessage(){

    const message =
    currentRegion.messages[currentMessage];

    author.innerHTML = message.author;

    typeWriter(message.text);

}

// =======================
// TEXTO DIGITANDO
// =======================


function typeWriter(sentence){


    text.innerHTML = "";


    let i = 0;



    let interval = setInterval(()=>{


        const letter = sentence[i];


        text.innerHTML += letter;



        if(
            letter !== " " &&
            letter !== "." &&
            letter !== "," &&
            letter !== "!" &&
            letter !== "?" &&
            i % 2 === 0
        ){


            dialogueSound.currentTime = 0;

            dialogueSound.play();


        }



        i++;



        if(i >= sentence.length){

            clearInterval(interval);

        }


    },50);


}





// =======================
// CONTINUAR
// =======================


document.querySelector("#continue-btn").onclick = () => {

    currentMessage++;

    if(currentMessage < currentRegion.messages.length){

        showCurrentMessage();

        return;

    }

    const img =
    currentElement.querySelector("img");

    img.src = currentRegion.grayImage;

    currentElement.classList.add("visited");

    explored.push(currentRegion.id);

    progress.innerHTML = explored.length;

    dialogue.classList.add("hidden");

    map.style.transform = "translate(0,0) scale(1)";

    if(explored.length === world.regions.length){

        castle.classList.remove("locked");

    }

};





// =======================
// CASTELO FINAL
// =======================


castle.onclick = () => {

    if(explored.length === 7 || galleryMode){

        showEnding();

    }

};

document.getElementById("tree").src =
"assets/images/tree.png";




function showEnding(){


    worldMusic.pause();


    worldMusic.currentTime = 0;



    endingMusic.currentTime = 0;


    endingMusic.play();



    document.querySelector("#ending")
    .classList.remove("hidden");



}





// =======================
// CONFETES
// =======================







// =======================
// REINICIAR
// =======================


document.querySelector("#back-btn").onclick = () => {

    galleryMode = true;

    endingMusic.pause();
    endingMusic.currentTime = 0;

    worldMusic.currentTime = 0;
    worldMusic.play();

    document.getElementById("tree").src =
        "assets/images/tree-gray.png";

    map.classList.add("gallery-mode");

    document.querySelector("#ending")
        .classList.add("hidden");

     console.log(galleryMode);
     
     galleryMode = true;

};


