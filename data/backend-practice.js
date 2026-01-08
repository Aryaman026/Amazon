const msg= new XMLHttpRequest();

msg.addEventListener('load', () => {
    console.log(msg.response);
});

msg.open('GET', "https://supersimplebackend.dev");
msg.send();