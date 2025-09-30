function userget(){
    fetch('https://randomuser.me/api/')
    .then(res => res.json())
    .then(data =>{
        let user = data.results[0];
        document.getElementById('pic').src =user.picture.large;
        document.getElementById('name').innerHTML=`Name: ${user.name.first} ${user.name.last}`;
        document.getElementById('email').innerHTML=`Email: ${user.email}`;
        document.getElementById('phone').innerHTML=`Phone: ${user.phone}`;
        document.getElementById('location').innerHTML=`Location: ${user.location.city}, ${user.location.country}`;

    })
}
userget()