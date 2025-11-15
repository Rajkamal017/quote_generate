const quote = document.getElementById("quote");
const author = document.getElementById("author");


const api_url = "https://thequoteshub.com/api/random";

async function getquote() {
    const response = await fetch(api_url);
    var data = await response.json();
    quote.innerHTML = data.text;
    author.innerHTML = data.author;
}
getquote();

function tweet(){
    window.open("https://twitter.com/intent/tweet?text=Hello%20world");
}