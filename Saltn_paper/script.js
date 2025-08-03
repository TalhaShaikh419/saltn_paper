const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');
const sidebar = document.getElementById('sidebar');

openMenu.addEventListener('click', () => {
  sidebar.classList.add('active');
  openMenu.classList.add('hide'); 
});

closeMenu.addEventListener('click', () => {
  sidebar.classList.remove('active');
  openMenu.classList.remove('hide'); 
});


// <------------------------------------------->

  const plusIcon = document.querySelector('.box_4 .fa-plus');
  const minusIcon = document.querySelector('.box_4 .fa-minus');
  const menuList = document.querySelector('.box_4 ul');

  function toggleMenu() {
    menuList.classList.toggle('show');

    if (menuList.classList.contains('show')) {
      plusIcon.style.display = 'none';
      minusIcon.style.display = 'inline';
    } else {
      plusIcon.style.display = 'inline';
      minusIcon.style.display = 'none';
    }
  }


  plusIcon.addEventListener('click', toggleMenu);
  minusIcon.addEventListener('click', toggleMenu);


// <------------------------------------------->

  
document.addEventListener("DOMContentLoaded", function() {
  const box5 = document.querySelector(".box_5");
  const plusIcon = box5.querySelector(".toggle-plus");
  const minusIcon = box5.querySelector(".toggle-minus");
  const content = box5.querySelector(".div_4");

  function toggleBox5() {
    content.classList.toggle("show");

    if (content.classList.contains("show")) {
      plusIcon.style.display = "none";
      minusIcon.style.display = "inline";
    } else {
      plusIcon.style.display = "inline";
      minusIcon.style.display = "none";
    }
  }

  plusIcon.addEventListener("click", toggleBox5);
  minusIcon.addEventListener("click", toggleBox5);
});





