function showTab(tabName) {
    // hide all tabs
    document.querySelectorAll(".tab-content").forEach(tab => {
        tab.classList.remove("active");
    });

    // remove active button highlight
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    // show selected tab
    document.getElementById(tabName).classList.add("active");

    // highlight selected button
    event.target.classList.add("active");
}
