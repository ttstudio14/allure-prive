/* ==================================================
   ALLURE PRIVÉ
   JAVASCRIPT — HERO INTERACTIONS
================================================== */


/* ==================================================
   [01] APP INITIALIZATION — 网站初始化
================================================== */

document.addEventListener("DOMContentLoaded", () => {

  const app = document.getElementById("allure-app");

  if (!app) {
    console.warn("ALLURE PRIVÉ: App container not found.");
    return;
  }


  /* ==================================================
     [02] MOBILE NAVIGATION — 手机导航菜单

     位置：顶部导航
     作用：
     - 点击菜单按钮打开导航
     - 再次点击关闭导航
     - 点击链接后自动关闭
  ================================================== */

  const menuButton = document.querySelector(".mobile-menu-toggle");
  const navigation = document.querySelector(".main-navigation");

  if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

      const isOpen = navigation.classList.toggle("is-open");

      menuButton.setAttribute("aria-expanded", String(isOpen));

    });

    navigation.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");

      });

    });

  }

  console.log("ALLURE PRIVÉ — Website initialized.");

});


/* ==================================================
   END OF FILE — script.js
================================================== */
