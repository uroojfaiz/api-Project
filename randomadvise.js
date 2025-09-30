function randomadvise(){
    const emoji=["💡", "😊", "🔥", "✨", "🌟", "🌱", "🚀", "🎯", "📚", "💪"]
    const randomemoji=emoji[Math.floor(Math.random()*emoji.length)]
    fetch('https://api.adviceslip.com/advice')
    .then(res => res.json())
    .then(data =>{
       

    let advice= data.slip.advice;
   

        document.getElementById('advise').innerText = `ADVICE : ${randomemoji} ${advice}`;

       


    })
}
randomadvise()

