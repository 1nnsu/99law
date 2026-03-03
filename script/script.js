

document.addEventListener("DOMContentLoaded", function(e){
    passwordClick();
    animationOnHandler();
    

})

const passwordClick = () => {
    // const passView = document.querySelector('.sub.login .view')

    // passView.addEventListener('click', function () {
    //     if (passView.classList.contains('on')){
    //         passView.classList.add('on')
    //     } else {
    //         passView.classList.remove('on')
    //     }
    // }
    let flag = false; 
    $('.sub.login .showhideBtn').click(function(){
        console.log(flag,"클릭전");
        flag = !flag;
        console.log(flag,"클릭후");
        $(this).toggleClass('hide');
        if(flag){
            $('#password').attr('type','text');
        }else{
            $('#password').attr('type','password');
        }

        //.siblings('.클래스명 ')
    })
}

