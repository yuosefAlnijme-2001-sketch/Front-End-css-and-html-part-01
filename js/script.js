let activeLink = document.querySelectorAll(".listLink a");
let navPopupActive = document.querySelector(".popupActive");
let Notification_popup = document.querySelector(".Notification-popup");
let list = document.querySelector(".list");
let elementLeft = document.querySelector(".left");
let messenger = document.querySelector(".messenger");
let right = document.querySelector(".right");
let search_input = document.querySelector("#search_input");
let message = document.querySelector(".user-1");

let theme = document.querySelector(".theme");
let theme_model = document.querySelector(".theme-model");
let closeTheme = document.querySelector(".close");

// FONT
let chooseFontSize = document.querySelectorAll(".chooseFontSize span");
let root = document.querySelector(":root");

// color
let chooseColor = document.querySelectorAll(".chooseColor span");

// chooseBackground
let chooseBackground = document.querySelectorAll(".chooseBackground .bg");
let chooseBackground2 = document.querySelectorAll(".bg2");
// active NavBar Link

activeLink.forEach((el) => {
  el.addEventListener("click", function () {
    activeLink.forEach((link) => {
      link.classList.remove("active");
      Notification_popup.style.display = "none";
    });
    this.classList.add("active");
  });
});
// navPopupActive

navPopupActive.addEventListener("click", function () {
  Notification_popup.style.display = "block";
});

// add class list active
list.addEventListener("click", () => {
  elementLeft.classList.toggle("active");
  right.classList.remove("active");
});
messenger.addEventListener("click", () => {
  right.classList.toggle("active");
  elementLeft.classList.remove("active");
});

// search Input
const searching = () => {
  const value = search_input.value.toLowerCase();
  message.forEach((chat) => {
    let name = chat.querySelectorAll("h6").textContent.toLocaleLowerCase();

    if (name.indexOf(value) != -1) {
      chat.style.display = "flex";
    } else {
      chat.style.display = "none";
    }
  });
};
search_input.addEventListener("keyup", searching);

// ============================================================
const themeActive = () => {
  theme_model.style.display = "block";
};
const closeThemeModel = () => {
  theme_model.style.display = "none";
};
// const closeThemeModelBack = () => {
//   theme_model.style.display = "none";
// };
theme.addEventListener("click", themeActive);
closeTheme.addEventListener("click", closeThemeModel);
// theme_model.addEventListener("click", closeThemeModelBack);
const removeColorActive = () => {
  chooseColor.forEach((color) => {
    color.classList.remove("active");
  });
};
chooseColor.forEach((color) => {
  color.addEventListener("click", () => {
    let primary;
    removeColorActive();
    if (color.classList.contains("color1")) {
      primary = 252;
    } else if (color.classList.contains("color2")) {
      primary = 52;
    } else if (color.classList.contains("color3")) {
      primary = 352;
    } else if (color.classList.contains("color4")) {
      primary = 152;
    } else if (color.classList.contains("color5")) {
      primary = 202;
    }
    color.classList.add("active");
    root.style.setProperty("--primary-color-hue", primary);
  });
});

let backGroundWhite;
let backGroundDark;
let backGroundBlack;
const changeColor = () => {
  root.style.setProperty("--light-color-back", backGroundWhite);
  root.style.setProperty("--dark-color-back", backGroundDark);
  root.style.setProperty("--black-color-back", backGroundBlack);
};
chooseBackground2.addEventListener("click", () => {
  backGroundWhite = "95%";
  backGroundDark = "20%";
  backGroundBlack = "15%";
  changeColor();
});
