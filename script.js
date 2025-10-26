const play = document.getElementById('play');
const pause = document.getElementById('pause');
const audio = document.getElementById('audio');
const numbercap = document.getElementById('numbercap');
const proximo = document.getElementById('proximo');
const voltar = document.getElementById('voltar');
let capituloatual = 1;
const qtdcapitulos = 10;
function proximoa(){
    if(capituloatual < 10){
        capituloatual++;
    } else{
        capituloatual = 1;
    }
    numbercap.textContent = capituloatual;
    audio.src = "./audios/" + capituloatual + ".mp3";
};
function voltara(){
    if(capituloatual <= 10 && capituloatual > 1){
        capituloatual--;
    } else{
        capituloatual = 10;
    }
    numbercap.textContent = capituloatual;
    audio.src = "./audios/" + capituloatual + ".mp3";
};
pause.addEventListener('click', function (){
    pause.style.display = 'none';
    play.style.display = 'inline-flex';
    audio.pause();
});
play.addEventListener('click', function (){
    play.style.display = 'none';
    pause.style.display = 'inline-flex';
    audio.play();
});
proximo.addEventListener('click', function(){
    proximoa();
    audio.pause()
    pause.style.display = 'none';
    play.style.display = 'inline-flex';
});
voltar.addEventListener('click', function(){
    voltara();
    audio.pause()
    pause.style.display = 'none';
    play.style.display = 'inline-flex';
});


