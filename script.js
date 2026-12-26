  setInterval(() => {
    if (window.scrollY > 10) {
      $(".nav-site").addClass("scrolled");
    } else {
      $(".nav-site").removeClass("scrolled");
    }
  }, 10);