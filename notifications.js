const tabs = document.querySelectorAll(".tab");
const emptyMessage = document.getElementById("emptyMessage");
const unreadCount = document.getElementById("unreadCount");
const markAllBtn = document.getElementById("markAllBtn");


let currentType = "all";



function showNotifications() {
    const cards = document.querySelectorAll(".notif-card");
    let shown = 0;

    cards.forEach(card => {
        if (currentType === "all" || card.dataset.type === currentType) {
            card.style.display = "flex";
            shown = shown + 1;
        } else {
            card.style.display = "none";
        }
    });

  
    if (shown === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}



function updateCount() {
    const unread = document.querySelectorAll(".notif-card.unread").length;

    if (unread === 0) {
        unreadCount.innerHTML = "All caught up!";
    } else {
        unreadCount.innerHTML = unread + " unread";
    }
}



tabs.forEach(tab => {
    tab.addEventListener("click", function () {

        
        tabs.forEach(t => t.classList.remove("active"));
        this.classList.add("active");

        currentType = this.dataset.type;
        showNotifications();
    });
});



const cards = document.querySelectorAll(".notif-card");

cards.forEach(card => {

    card.addEventListener("click", function () {
        this.classList.remove("unread");
        updateCount();
    });

    const deleteBtn = card.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function () {
        card.remove();
        updateCount();
        showNotifications();
    });
});



markAllBtn.addEventListener("click", function () {
    const allCards = document.querySelectorAll(".notif-card");

    allCards.forEach(card => {
        card.classList.remove("unread");
    });

    updateCount();
});



updateCount();
showNotifications();
getQuote();