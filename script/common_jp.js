


document.addEventListener("DOMContentLoaded", function(e){
    animationOnHandler();
    headerScrollHandler();
    rightMenuToggle();
    mainWorryTabHandler();
    mainSystemSlide();
    menu1_2Slide();
    qnaToggle();
    applyStepTab();
    /* 개인정보 처리방침 , 이용약관*/
    privacyUsePopup();
})
document.addEventListener("scroll", function(){
    animationOnHandler();
})


const privacyUsePopup = () => {
    $('.privacyPopupBtn').click(function(e){
        e.preventDefault();
        $('#privacyPopup').addClass('active');
    })
    $('.usePopupBtn').click(function(e){
        e.preventDefault();
        $('#usePopup').addClass('active');
    })
    $('.privacyPopup .contentWrap .titleBox .closeBtn').click(function(){
        $('.privacyPopup').removeClass('active')
    })
    $('.privacyPopup').click(function(){
        $('.privacyPopup').removeClass('active')
    })
    $('.privacyPopup .contentWrap').click(function(e){
        e.stopPropagation()
    })
}

const applyStepTab = () => {
    $('.sub.stepBox .apply_stepList .step1 .checkList label .textBox').click(function(){
        const nextNumber = $(this).siblings('input').attr("data-next");
        $('.sub.stepBox .apply_stepList .step1 .pnBtnList .pnBtn.nextBtn').attr("data-next",nextNumber);
        $("#step"+nextNumber).find('.pnBtnList .prevBtn').attr("data-prev","1");
    })

    
    $('.sub.stepBox .apply_stepList .pnBtnList .pnBtn.prevBtn').click(function(){
        const prevNumber = $(this).attr('data-prev')
        $('.sub.stepBox .apply_stepList > li').removeClass('active');
        $("#step"+prevNumber).addClass('active');
        stepActiveHadler();
    })
   


    $(document).on('click', '.sub.stepBox .apply_stepList .pnBtnList .nextBtn', function () { // 버튼 클릭 이벤트 위임
        let isValid = true;
    
        // 현재 whiteBox 내 required 검증
        const $whiteBox = $(this).closest('.whiteBox');
        const $requiredFields = $whiteBox.find('.required');
    
        if ($requiredFields.length > 0) {
            $requiredFields.each(function () {
                const $field = $(this);
                // console.log($field[0].outerHTML);
                if ($field.is(':checkbox, :radio')) {
                    // 체크박스와 라디오 버튼 검증
                    const dataName = $field.attr('data-name');
                    if (!$(`[data-name="${dataName}"]:checked`).length) { //⭐️⭐️⭐️⭐️ dataName 잘 확인하기 ⭐️⭐️⭐️⭐️
                        alert(`${dataName}를(을) 선택하세요.`);
                        isValid = false;
                        return false; // 루프 종료
                    }
                } else if ($field.is('select')) {
                    // Select 박스 검증
                    if (!$field.val()) {
                        alert(`${$field.attr('data-name')}를(을) 선택하세요.`);
                        isValid = false;
                        return false; // 루프 종료
                    }
                } else {
                    // 일반 입력 필드 검증
                    if (!$field.val().trim()) {
                        alert(`${$field.attr('data-name')}를(을) 입력하세요.`);
                        isValid = false;
                        return false; // 루프 종료
                    }
                }
            });
    
            if (isValid) {
                // 다음으로 이동할 번호 가져오기
                const nextNumber = $(this).attr('data-next');
                const $stepList = $(this).closest('.apply_stepList');
                const currentIndex = $stepList.find('li.active').index();
    
                if (currentIndex !== -1) {
                    // 이전 버튼의 data-prev 업데이트
                    $(`#step${nextNumber}`).find('.pnBtnList .prevBtn').attr("data-prev", currentIndex + 1);
                }
    
                // 단계 활성화/비활성화 처리
                $('.sub.stepBox .apply_stepList > li').removeClass('active');
                $(`#step${nextNumber}`).addClass('active');
                stepActiveHadler(); // 단계 처리 함수 호출
            }
        }
    });

    const stepActiveHadler = () => {
        if ($('.sub.stepBox .apply_stepList > li#step3').hasClass('active')) {
            $('.apply .applySec .topArti .stepBox .item').removeClass('active')
            $('.apply .applySec .topArti .stepBox > li').eq(2).find('.item').addClass('active')
        } else {
            $('.apply .applySec .topArti .stepBox').removeClass('active')
            $('.apply .applySec .topArti .stepBox > li').eq(3).find('.item').addClass('active')
        }
    }
    
    //[임대차] - 체크하는 값에 따른 항목 show hide
    $('.apply1 .checkShowHide2').click(function(){
        const clickValue = $(this).find('input').val();
        $('#step5 .answer').hide();
        $('#step5 .answer.input_required input').removeClass('required')
        if(clickValue === '보증금 반환'){
            $('#step5 .answer1').show();
            $('#step5 .answer1.input_required input').addClass('required')
        }else if(clickValue === '계약 갱신'){
            $('#step5 .answer2').show();
            $('#step5 .answer2.input_required input').addClass('required')
        }else if(clickValue === '인도 요청 (내보내기)'){
            $('#step5 .answer3.input_required input').addClass('required')
            $('#step5 .answer3').show();
        }else if(clickValue === '임대차 해지'){
            $('#step5 .answer4').show();
            $('#step5 .answer4.input_required input').addClass('required')
        }else if(clickValue === '월세 지급 요청'){
            $('#step5 .answer5').show();
            $('#step5 .answer5.input_required input').addClass('required')
        }
    })

    //apply2 - 구구로 소송시스템
    $('.sub.stepBox .apply_stepList.apply2 #step1 .radioList label').click(function(){
        const clickValue = $(this).find('input').val();
        $('.sub.stepBox .apply_stepList.apply2 #step1 .checkList.tab').hide();
        $('.sub.stepBox .apply_stepList.apply2 #step1 .checkList.tab').find('input').removeClass('required')
        if(clickValue === '먼저 소 제기를 하고 싶어요(원고)'){
            $('.sub.stepBox .apply_stepList.apply2 #step1 .checkList.tab1').show();
            $('.sub.stepBox .apply_stepList.apply2 #step1 .checkList.tab1').find('input').addClass('required')
        }else{
            $('.sub.stepBox .apply_stepList.apply2 #step1 .checkList.tab2').show();
            $('.sub.stepBox .apply_stepList.apply2 #step1 .checkList.tab2').find('input').addClass('required')
        }
    })

    //apply2 [구구로 소송] - [명도소송] 체크하는 값에 따른 항목 show hide
    $('.apply2 .checkShowHide2').click(function(){
        const clickValue = $(this).find('input').val();
        $('.apply2 #step2 .answer').hide();
        $('.apply2 #step2 .answer.input_required input').removeClass('required')
        if(clickValue === '계약만료'){
            $('.apply2 #step2 .answer1').show();
            $('.apply2 #step2 .answer1.input_required input').addClass('required')
        }else if(clickValue === '월세 미납'){
            $('.apply2 #step2 .answer2').show();
            $('.apply2 #step2 .answer2.input_required input').addClass('required')
        }else if(clickValue === '의무위반'){
            $('.apply2 #step2 .answer3.input_required input').addClass('required')
            $('.apply2 #step2 .answer3').show();
        }else if(clickValue === '기타'){
            $('.apply2 #step2 .answer4').show();
            $('.apply2 #step2 .answer4.input_required input').addClass('required')
        }
    })

}

const qnaToggle = () => {
    $('.sub .commonQnaList .qa_item.q').click(function(){
        $(this).siblings('.sub .commonQnaList .qa_item.a').slideToggle();
        $(this).closest('li').toggleClass('active');
    })

    $('.sub .qnaTabList .item').click(function(){
        const clickNumber = $(this).closest('li').index();
        $('.sub .qnaTabList .item').removeClass('active');
        $('.sub .qnaTabList > li .item').eq(clickNumber).addClass('active');
        $('.sub .qnaTabContent > li').removeClass('active');
        $('.sub .qnaTabContent > li').eq(clickNumber).addClass('active');
    })
}

const menu1_2Slide = () => {
    var swiper = new Swiper(".menu1_2 .section2 .mySwiper", {
        slidesPerView: 2.5,
        spaceBetween: 20,
        loop : true, 
        loopedSlides: 5,
        allowTouchMove: false,
        autoplay: {
            delay: 0, // important !!
            disableOnInteraction: false,
        },
        speed: 8000,
        breakpoints: {
            650: {
                slidesPerView: 1.5,
                spaceBetween: 10,
            },
        },
    });
}

const mainSystemSlide = () => {
    var swiper = new Swiper(".main .systemArti .halfBox .contentArti .slideBox .slideWrap", {
        slidesPerView: 2,
        spaceBetween: 20,
        loop : true, 
        loopedSlides: 5,
        allowTouchMove: false,
        autoplay: {
            delay: 0, // important !!
            disableOnInteraction: false,
        },
        speed: 8000,
        breakpoints: {
            650: {
              spaceBetween: 10,
            },
        },
    });
}

const mainWorryTabHandler = () => {
    $('.main .worryArti .tabList .item').click(function(){
        const clickIndex = $(this).parent('li').index();
        $('.main .worryArti .tabList .item').removeClass('active');
        $(this).addClass('active')
        $('.main .worryArti .tabContent > li').removeClass('active');
        $('.main .worryArti .tabContent > li').eq(clickIndex).addClass('active');
    })
}

const rightMenuToggle = () => {
    $('header .header .menuBtn').click(function(){
        $('.menuCloseBg').addClass('active');
        $('.rightMenu').addClass('active');
    })
    $('.menuCloseBg').click(function(){
        $('.menuCloseBg').removeClass('active');
        $('.rightMenu').removeClass('active');
    })
    $('.rightMenu .btnWrap .closeBtn').click(function(){
        $('.menuCloseBg').removeClass('active');
        $('.rightMenu').removeClass('active');
    })
    $('.rightMenu .menuList > li .slideBtn').click(function(e){
        e.preventDefault();
        $(this).siblings('.subMenu').slideToggle();
        $(this).children('.item').toggleClass('active');
    })
}

const headerScrollHandler = () => {
    /* header */
    const header_main = document.querySelector('header');

    if(header_main){
        document.addEventListener("scroll", function(){
            let scroll_top = window.scrollY;
            if(scroll_top > 0){
                header_main.classList.add("on");
            }else{
                header_main.classList.remove("on");
            }
        })
    }
}
  
const animationOnHandler = () => {
    const countList = document.querySelectorAll('.ani');
    if (countList.length) {
        // Intersection Observer to detect visibility
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('on');
                } else {
                    entry.target.classList.remove('on');
                }
            });
        }, {
            threshold: 0.1 // Adjust threshold as needed
        });
        
        // Observe each .ani element
        countList.forEach(element => observer.observe(element));
    }
}