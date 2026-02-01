
const wordEl = document.querySelector(".word");
const oldWordEl = document.querySelector(".old-words");


let words=[];
let currentWord="";
let previousWords=[];

fetch("words.txt")
  .then(function (response) {
    return response.text();
  })
  .then(function (text) {
    
    words=text.split(",");
    
  });

  function onClick(){
    if (currentWord){
        previousWords.push(currentWord);
        oldWordEl.innerHTML=previousWords.join(", ");
    }
    currentWord=getRandomWord();
    wordEl.innerHTML=currentWord;
    //console.log(getRandomWord());
  }

  function getRandomNumber(maxNumber){
    return Math.floor(Math.random()* maxNumber);
  }

  function getRandomWord(){
    return words[getRandomNumber(words.length)];
  }