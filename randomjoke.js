function joke(){
    fetch('https://official-joke-api.appspot.com/random_joke')
    .then(res => res.json())
    .then(data =>{
        const emojis = ["😂", "🤣", "😅", "😜", "😆", "🙈", "🤪", "🤭", "😎", "😹"];
       
const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

        
        document.getElementById('joke').innerHTML= `${randomEmoji} ${data.setup}  ${data.punchline} ${randomEmoji} `;
    })
}
joke()









