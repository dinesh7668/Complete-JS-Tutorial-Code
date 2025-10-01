const buttons = document.querySelectorAll('.boxes')
const body = document.querySelector("body")
const text = document.querySelector('.para')
const heading = document.querySelector(".heading")


buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
        if (e.target.id === 'gray') {
            body.style.backgroundColor = e.target.id;

        } else if (e.target.id === 'white') {
            body.style.backgroundColor = e.target.id;
        } else if (e.target.id === 'blue') {
            body.style.backgroundColor = e.target.id;
            heading.style.color = 'yelllow'
        } else if (e.target.id === 'yellow') {
            body.style.backgroundColor = e.target.id;
            heading.style.color = 'black'
        } else if (e.target.id === 'black') {
            body.style.backgroundColor = e.target.id;
            text.style.color = 'red'
            heading.style.color = 'yellow'
        } else {
            body.style.backgroundColor = 'aqua';
        }


    })
})