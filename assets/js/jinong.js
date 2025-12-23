const JINONG = (function(){

    function login() {

        function loginDim() {
            var body = document.querySelector('body');
            var btns = document.querySelectorAll('.login-item .login-bottom');
            var loginDim = document.querySelector('.dim');
            var close = document.querySelector('.popup .close');
            var tabItems = document.querySelectorAll('.tab-item');
            var tabInner = document.querySelectorAll('.tab-inner');

            btns.forEach(function(e){
                e.children[0].addEventListener('click', function(){
                    e.classList.add('on');
                    loginDim.classList.add('on');
                    body.style.overflow = 'hidden';
    
                    if(e.classList.contains('on')) {
                        tabItems.forEach(function(x){
                            x.parentElement.children[0].classList.add('active');
                        })
                        tabInner.forEach(function(panel) {
                            panel.parentElement.children[0].classList.add('active');
                        });
                    }
                })
                e.children[1].addEventListener('click', function(){
                    e.classList.add('on');
                    loginDim.classList.add('on');
                    body.style.overflow = 'hidden';
    
                    tabItems.forEach(function(x){
                        x.parentElement.children[1].classList.add('active');
                    })
                    tabInner.forEach(function(panel) {
                        panel.parentElement.children[1].classList.add('active');
                    });
                })
                
                close.addEventListener('click', function(){
                    e.classList.remove('on');
                    loginDim.classList.remove('on');
                    body.style.overflow = '';
                    location.reload();
                })
    
                tabItems.forEach(function(tab, idx) {
                    tab.addEventListener('click', function(){
                        tabInner.forEach(function(inner) {
                            inner.classList.remove('active');
                        });
        
                        tabItems.forEach(function(item) {
                            item.classList.remove('active');
                        });
                        tabItems[idx].classList.add('active');
                        tabInner[idx].classList.add('active');
                    })
                })

            })
        }
        loginDim();
    }
    login();

    function register() {

        function select() {
            var selects = document.querySelectorAll(".select");
    
            function SelectBox(e) {
                e.classList.toggle('active');
                if(e.classList.contains('active')) {
                    e.children[0].ariaExpanded = true;
                }else {
                    e.children[0].ariaExpanded = false;
                }
                selects.forEach(function(x, i) {
                    x.addEventListener('click', function(){
                        selects.forEach(function(e) {
                            if(e.classList.contains('readonly') == true || e.classList.contains('disabled') == true) {
                                e.classList.add('on');
                            }else {
                                e.classList.remove('on');
                            }
                        });
                        // selects[i].classList.add('on');
                    })
                })
            }
    
            function selectOption(option) {
                var selectBox = option.closest('.select');
                var value = selectBox.querySelector('.value');
                value.textContent = option.textContent;
            }
    
            selects.forEach(function(x){
                if(x.classList.contains('readonly') == false && x.classList.contains('disabled') == false) {
                    x.addEventListener('click', function (e){
                        var target = e.target;
                        var isOption = target.classList.contains('option');
        
                        if(isOption) {
                            selectOption(target);
                        }
                        SelectBox(x);
                    })
                }
            })
    
            document.addEventListener('click', function(e){
                var target = e.target;
                var isSelect = target.classList.contains('select') || target.closest('.select');
    
                if(isSelect) {
                    return;
                }
            })
        }
        select();

        function registDim() {
            var setting = document.querySelectorAll('.setting');
            var body = document.querySelector('body');
            var registDim = document.querySelector('.dim');
            var close = document.querySelectorAll('.popup .close');
            var successBtn = document.querySelectorAll('.popup .button.success');
            var select = document.querySelectorAll(".select");

            setting.forEach(function(x){
                x.addEventListener('click', function(){
                    registDim.classList.add('on');
                    body.style.overflow = 'hidden';
    
                    if(registDim.classList.contains('on')) {
                        select.forEach(function(e){
                            e.classList.remove('active');
                        })
                    }
                })
            })

            close.forEach(function(i){
                i.addEventListener('click', function(){
                    registDim.classList.remove('on');
                    body.style.overflow = '';
                })
            })
            
            successBtn.forEach(function(item){
                item.addEventListener('click', function(){
                    registDim.classList.remove('on');
                    body.style.overflow = '';
                })
            })
        }
        registDim();
    }
	register();

    function main() {
        var menuBtn = document.querySelector('.header .lnb .menu');
        var menuBtns = document.querySelectorAll('.nav .menu');
        var nav = document.querySelector('.nav');
        var contents = document.querySelector('.contents');

        function lnb() {
            menuBtn.addEventListener('click', function(){
                menuBtn.classList.toggle('active');
                
                if(menuBtn.classList.contains('active')) {
                    nav.style.left = '-240px';
                    contents.style.padding = '24px 15px 50px 15px';
                }else {
                    nav.style.left = '0';
                    contents.style.padding = '24px 15px 50px 255px';
                }
            })
    
            menuBtns.forEach(function(x, i){
                x.addEventListener('click', function(event){
                    event.preventDefault();
                    x.classList.toggle('on');
    
                    menuBtns.forEach(function(x2, i2){
                        if(i !== i2) {
                            x2.classList.remove('on');
                        }
                    });
                });
            });

            // 동시에 열기
            // menuBtns.forEach(function(x, i){
            // 	x.addEventListener('click', function(){
            // 		x.classList.toggle('on');
            // 	})
            // 	menuBtns[i].classList.remove('on');
            // })
        }
        lnb();

        function Tab() {
            var tabItems = document.querySelectorAll('.tab-item');
            var tabInner = document.querySelectorAll('.tab-inner');
            var mtabItems = document.querySelectorAll('.middle-tab-item');
            var mtabInner = document.querySelectorAll('.middle-tab-inner');
            var stabItems = document.querySelectorAll('.sm-tab-item');
            var stabInner = document.querySelectorAll('.sm-tab-inner');
    
            tabItems.forEach(function(tab1, idx1) {
                tab1.addEventListener('click', function(){
                    tabInner.forEach(function(inner1) {
                        inner1.classList.remove('active');
                    });
    
                    tabItems.forEach(function(item1) {
                        item1.classList.remove('active');
                    });
                    tabItems[idx1].classList.add('active');
                    tabInner[idx1].classList.add('active');
                })
            })

            mtabItems.forEach(function(tab2, idx2) {
                tab2.addEventListener('click', function(){
                    mtabInner.forEach(function(inner2) {
                        inner2.classList.remove('active');
                    });
    
                    mtabItems.forEach(function(item2) {
                        item2.classList.remove('active');
                    });
                    mtabItems[idx2].classList.add('active');
                    mtabInner[idx2].classList.add('active');
                })
            })

            stabItems.forEach(function(tab3, idx3) {
                tab3.addEventListener('click', function(){
                    stabInner.forEach(function(inner3) {
                        inner3.classList.remove('active');
                    });
    
                    stabItems.forEach(function(item3) {
                        item3.classList.remove('active');
                    });
                    stabItems[idx3].classList.add('active');
                    stabInner[idx3].classList.add('active');
                })
            })
        }
        Tab();

        function Switch() {
            var switchBtns = document.querySelectorAll('.switch-btn');

            switchBtns.forEach(function(x, i){
                x.addEventListener('click', function(){
                    x.classList.add('on');
    
                    switchBtns.forEach(function(x2, i2){
                        if(i !== i2) {
                            x2.classList.remove('on');
                        }
                    });
                });
            });
        }
        Switch();
    }
    main();
}());