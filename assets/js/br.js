function headerFixed() {
    var header = document.querySelector('.header');

    window.addEventListener('scroll', function(){
        if (window.scrollY > 0) {
            header.classList.add('-fixed');
        } else {
            header.classList.remove('-fixed');
        }
    });
}
headerFixed();

function searchBtn() {
    var searchBtn = document.querySelector('.search-btn');
    var searchInput = document.querySelector('.search');

    searchBtn.addEventListener('click', function(){
        searchInput.classList.add('-active');
        searchInput.focus();
    });

    searchInput.addEventListener('blur', function(){
        searchInput.classList.remove('-active');
    });
}
searchBtn();

function loginDropDown() {
    var loginBtn = document.querySelector('.func.-login');
    var utill = document.querySelector('.utill');
    var links = utill.querySelectorAll('a');

    links.forEach(function(link){
        link.tabIndex = -1;
    });

    loginBtn.addEventListener('click', function(e){
        e.stopPropagation();
        var isActive = utill.classList.toggle('active');

        links.forEach(function(link){
            link.tabIndex = isActive ? 0 : -1;
        });

        loginBtn.setAttribute('aria-expanded', isActive);

        if(isActive) {
            links[0].focus();
        }
    });

    document.addEventListener('click', function() {
        closeDropdown();
    });

    document.addEventListener('keydown', function(e){
        if(e.key === "Escape") {
            closeDropdown();
            loginBtn.focus();
        }
    });

    links[links.length - 1].addEventListener('keydown', function(e){
        if(!e.shiftKey && e.key === "Tab") {
            closeDropdown();
        }
    });

    function closeDropdown(){
        utill.classList.remove('active');
        links.forEach(function(link) {
            link.tabIndex = -1;
        });
        loginBtn.setAttribute('aria-expanded', 'false');
    }
}
loginDropDown();

function gnb() {
    var header = document.querySelector('.header');
    var menus = document.querySelectorAll('.gnb-menu');
    var underBar = document.querySelector('.under-bar');

    function openMenu(menu, link) {
        header.classList.add('-open');

        for (var i = 0; i < menus.length; i++) {
            menus[i].classList.remove('-active');
            var a = menus[i].querySelector('a');
            if (a) a.setAttribute('aria-expanded', 'false');
        }

        menu.classList.add('-active');
        link.setAttribute('aria-expanded', 'true');

        var rect = link.getBoundingClientRect();
        var navRect = menu.closest('.nav').getBoundingClientRect();
        underBar.style.left = (rect.left - navRect.left) + 'px';
        underBar.style.width = rect.width + 'px';
    }

    function closeMenu() {
        header.classList.remove('-open');
        for (var i = 0; i < menus.length; i++) {
            menus[i].classList.remove('-active');
            var a = menus[i].querySelector('a');
            if (a) a.setAttribute('aria-expanded', 'false');
        }
        underBar.style.width = 0;
    }

    for (var i = 0; i < menus.length; i++) {
        (function(menu){
            var link = menu.querySelector('a');

            menu.addEventListener('mouseenter', function(){
                openMenu(menu, link);
            });

            link.addEventListener('focus', function(){
                openMenu(menu, link);
            });

        })(menus[i]);
    }

    header.addEventListener('mouseleave', closeMenu);
    header.addEventListener('focusout', function(e){
        if (!header.contains(e.relatedTarget)) {
            closeMenu();
        }
    });
}
gnb();

function familyBtn() {
    var familySite = document.querySelector('.family-site');
    var familyButton = familySite.querySelector('.family-button');
    var familyList = familySite.querySelector('.family-list');

    familyButton.addEventListener('click', function(){
        var isOpen = familySite.classList.toggle('open');
        familyButton.setAttribute('aria-expanded', isOpen);
    });
}
familyBtn();