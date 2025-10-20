const button = document.querySelector('.btn');
const inputs = document.querySelectorAll('.input');

button.addEventListener('click', () => {
    const info = []
    inputs.forEach(input => {
        if(input.checked)
            info.push(input.name)
    })
    
    const f = carWashes.filter(c => info.includes(c.price))
    show(f)
})

const big = document.querySelector('.big')

const show = data => {
    big.innerHTML = data.map(d => {
        let source = 'chevrolet.jpg'
        if(d.price === 'medium') source = 'bmw.jpg'
        else if(d.price === 'expensive') source = 'audi.jpg'

        return `<div class="box"><img class="pic" src=${source} alt="car"><h2 class="price">${d.price}</h2><p class="work">working hours: ${d.open}-${d.close}</p></div>`
    }).join('')
}

show(carWashes)