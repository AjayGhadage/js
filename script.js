let form = document.querySelector('form');
let inputs = document.querySelectorAll('input');
let main = document.querySelector('#main');

form.addEventListener('submit', function(dets) {
    dets.preventDefault();

    let card = document.createElement('div');
    card.classList.add('card');

    let profile = document.createElement('div');
    profile.classList.add('profile');

    let img = document.createElement('img');
    img.setAttribute('src', 'https://images.unsplash.com/photo-1544502062-f82887f03d1c?q=80&w=1259&auto=format&fit=crop');
    
    let h3 = document.createElement('h3');
    h3.textContent = inputs[0].value;
    let p1 = document.createElement('p');
    p1.textContent = inputs[1].value;
    let p2 = document.createElement('p');
    p2.textContent = inputs[2].value;

    profile.appendChild(img);
    card.appendChild(profile);
    card.appendChild(h3);
    card.appendChild(p1);
    card.appendChild(p2);   
    main.appendChild(card);

    form.reset();

});// Prevent the default form submission 

