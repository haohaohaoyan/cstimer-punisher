const ping = new Audio('fahhhhhh.mp3')

function generate_popup() {
    document.querySelector('div').insertAdjacentHTML('beforeend', 
    `<div class="popup" style='top:${Math.random()}vh; left:${Math.random()}vw;'>
        <p>imagine deleting a solve could not be me</p>
    </div>`);
    ping.play();
}

const check_modal = new MutationObserver(function() {
    document.querySelector('.value').querySelector('input').addEventListener('click', generate_popup);
})

check_modal.observe(document.body, { childList: true, subtree: true });