function darkMode() {
    var body = document.body;
    var toggleBtn = document.querySelector('.wd-switch');

    if(!toggleBtn) return;

    // 초기 다크모드 상태 결정 (시스템 선호도 기준)
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if(prefersDark) {
        body.classList.add('dark-mode');
        toggleBtn.classList.add('-active');
    }else {
        body.classList.remove('dark-mode');
        toggleBtn.classList.remove('-active');
    }

    function toggleDarkMode() {
      var isDark = body.classList.toggle('dark-mode');

      toggleBtn.classList.toggle('-active', isDark);

      var keyword = toggleBtn.querySelector('span');

      if(keyword) {
        keyword.innerText = '[Ctrl+B] or [Click]';
      }
    }
    toggleBtn.addEventListener('click', toggleDarkMode);

    document.addEventListener('keydown', function (event) {
        if(event.ctrlKey && event.key.toLowerCase() === 'b') {
            event.preventDefault();
            toggleDarkMode();
        }
    });
}
darkMode();

function typing() {
    var target = document.querySelector('.visual .inner .title .typing');
    var cursor = document.querySelector('.visual .inner .title .typing-cursor');
    var fullText = 'Publisher : Byeong Chan Ko';
    var index = 0;

    function type() {
        if (index < fullText.length) {
            target.textContent += fullText[index];
            index++;
            setTimeout(type, 100);
        } else {
            cursor.classList.add('blink');
        }
    }

    setTimeout(type, 1000);
}
document.addEventListener('DOMContentLoaded', typing);

function revealOnScroll() {
    var windowHeight = window.innerHeight;
    var scrollY = window.scrollY;
    var about = document.querySelector('.about');
    var work = document.querySelector('.work');
    var career = document.querySelector('.career');
    var footer = document.querySelector('.footer .contact');
    var aboutTop = about.getBoundingClientRect().top + scrollY;
    var workTop = work.getBoundingClientRect().top + scrollY;
    var careerTop = career.getBoundingClientRect().top + scrollY;
    var footerTop = footer.getBoundingClientRect().top + scrollY;
    var triggerPoint = scrollY + windowHeight * .8;

    if(triggerPoint > aboutTop) {
        about.classList.add('-show');
    }
    if(triggerPoint > workTop) {
        work.classList.add('-show');
    }
    if(triggerPoint > careerTop) {
        career.classList.add('-show');
    }
    if(triggerPoint > footerTop) {
        footer.classList.add('-show');
    }
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

function card() {
    var cardSection = document.querySelector('.my-card');
    var card = cardSection.querySelector('.card');

    card.addEventListener('click', function(){
        card.classList.toggle('-flipped');
    });

    var observer = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
            if (entry.isIntersecting) {
                cardSection.classList.add('visible');
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });

    observer.observe(cardSection);
   
    window.addEventListener('scroll', function(){
        var triggerPoint = window.innerHeight * .1;
        if (window.scrollY > triggerPoint) {
            cardSection.classList.add('-active');
        } else {
            cardSection.classList.remove('-active');
        }
    });
}
card();

function stickyH2() {
    var about = document.querySelector('.about');
    var stickyWrap = about.querySelector('.sticky-wrap');

    window.addEventListener('scroll', function () {
        var sectionTop = about.getBoundingClientRect().top;

        if (sectionTop <= 0) {
            stickyWrap.classList.add('-on');
        } else {
            stickyWrap.classList.remove('-on');
        }
    });
}
stickyH2();

function career() {
    var section = document.querySelector('.career');
    var line = section.querySelector('.line');
    var steps = section.querySelectorAll('.step');

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                line.classList.add('-active');

                steps.forEach(function(step, index) {
                    step.style.transitionDelay = (index * .4) + 's';
                    step.classList.add('-active');
                });
                observer.unobserve(section);
            }
        });
    }, { threshold: .4 });

    observer.observe(section);
}
career();

function footerTxtAnime() {
    document.querySelectorAll('.contact span').forEach(function(span, idx){
        span.style.setProperty('--i', idx);
    });
}
footerTxtAnime();

function clipBoard() {
    var toast = document.querySelector('.toast-popup');
    var toastTimeout;

    document.querySelectorAll('.clip').forEach(function(x){
        x.addEventListener('click', function(e){
            e.stopPropagation();

            var parent = e.target.parentNode;
            var text = parent.querySelector('.contact-info').innerText;

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).catch(function(err){
                    console.error("Clipboard API 실패:", err);
                    fallbackCopy(text);
                });
            } else {
                fallbackCopy(text);
            }

            var message = '';
            var title = parent.parentNode.querySelector('.contact-title').innerText;
            if(title === '이메일') {
                message = '이메일 주소가 복사되었습니다!';
            } else if(title === '휴대폰번호') {
                message = '휴대폰 번호가 복사되었습니다!';
            }

            toast.innerText = message;
            toast.style.opacity = 1;
            toast.style.transform = 'translateX(-50%) translateY(0)';

            if(toastTimeout) clearTimeout(toastTimeout);

            toastTimeout = setTimeout(function(){
                toast.style.opacity = 0;
                toast.style.transform = 'translateX(-50%) translateY(1rem)';
            }, 1500);

            x.classList.add('-copied');
            x.addEventListener('animationend', function(){
                x.classList.remove('-copied');
            }, { once: true });
        });
    });

    function fallbackCopy(text) {
        var textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.top = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        try {
            document.execCommand('copy');
        } catch (err) {
            console.error("execCommand 복사 실패:", err);
        }
        document.body.removeChild(textarea);
    }
}
clipBoard();

function popup() {
    function getScrollbarWidth() {
        return window.innerWidth - document.documentElement.clientWidth;
    }

    var detailButtons = document.querySelectorAll('.more-button');
    var popup = document.querySelector('.popup');
    var popupContents = document.querySelectorAll('.popup-contents');

    detailButtons.forEach(function(button, index){
        button.addEventListener('click', function(){
            popupContents.forEach(function(content){
            content.classList.remove('-active');
        });
        popupContents[index].classList.add('-active');
        popup.classList.add('-active');

        var scrollBarWidth = getScrollbarWidth();
        document.body.style.paddingRight = scrollBarWidth + "px"; // 스크롤바 공간 확보
        document.body.classList.add('-rock');
        });
    });

    popup.querySelectorAll('.close-button').forEach(function(closeBtn){
        closeBtn.addEventListener('click', function(){
            popup.classList.remove('-active');
            popupContents.forEach(function(content){
            content.classList.remove('-active');
        });
        document.body.classList.remove('-rock');
        document.body.style.paddingRight = "";
        });
    });
}
popup();

function scrollTop() {
    var scrollTopBtn = document.querySelector('.scroll-top');

    window.addEventListener('scroll', function(){
        var scrollTop = window.scrollY;
        var docHeight = document.documentElement.scrollHeight;
        var winHeight = window.innerHeight;
        
        if(scrollTop + winHeight >= docHeight - 200) {
            scrollTopBtn.classList.add('-on');
        }else {
            scrollTopBtn.classList.remove('-on');
        }
    });

    scrollTopBtn.addEventListener('click', function(){
        window.scrollTo( {top:0, behavior:'smooth'} );
    });
}
scrollTop();