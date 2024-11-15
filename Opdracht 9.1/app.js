function showCookieWall() {
    document.getElementById('cookiewall').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}

function checkAge() {
    var age = document.getElementById('ageInput').value;

    if (age >= 18) {
        window.location.href = 'https://nl.dreamstime.com/royalty-vrije-stock-foto-s-goedgekeurd-teken-image25326978';
    } else {
        document.getElementById('cookiewall').style.display = 'none';
        document.getElementById('overlay').style.display = 'none';
        document.getElementById('redPage').style.display = 'flex';

        
        setTimeout(function() {
            document.getElementById('redPage').style.display = 'none';
        }, 3000); 
    }
}
