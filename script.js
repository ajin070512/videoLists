const videoBac = document.querySelectorAll('li');
for(let i = 0;i<videoBac.length;i++){
    videoBac[i].addEventListener('mouseover',function(){
        videoBac[i].style.boxShadow='6px 6px 6px 6px rgba(19, 15, 9, 0.2)';
    });
    videoBac[i].addEventListener('mouseout',function(){
        videoBac[i].style.boxShadow='0px 2px 2px 0px rgba(2, 2, 2, 0.5)';
    });

}

const title = document.querySelector('header p');
title.addEventListener('mouseover',function(){
        title.style.boxShadow='6px 6px 6px 6px rgba(19, 15, 9, 0.2)';
    });
title.addEventListener('mouseout',function(){
        title.style.boxShadow='0px 2px 2px 0px rgba(2, 2, 2, 0.5)';
    });


const url = document.querySelectorAll('.url');
for(let j = 0;j<url.length;j++){
url[j].addEventListener('mouseover',function(){
        url[j].style.boxShadow='6px 6px 6px 6px rgba(19, 15, 9, 0.2)';
    });
url[j].addEventListener('mouseout',function(){
        url[j].style.boxShadow='0px 2px 2px 0px rgba(2, 2, 2, 0.5)';
    });
}
    