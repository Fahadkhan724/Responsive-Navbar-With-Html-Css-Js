let toggleIcon = document.getElementById('toggle-icon');
let links = document.getElementById('links')
toggleIcon.addEventListener('click',function() {
        toggleIcon.classList.toggle('change')
        links.classList.toggle('showlink')
})