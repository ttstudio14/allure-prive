
/* ==================================================
   ALLURE PRIVÉ
   JAVASCRIPT — GLOBAL FOUNDATION

   文件：script.js
   作用：网站互动功能的主要入口
================================================== */


/* ==================================================
   [01] APP INITIALIZATION — 网站初始化

   位置：JavaScript 文件最顶部
   作用：
   - 确认网页已经载入
   - 为后续互动功能做好准备
================================================== */

document.addEventListener("DOMContentLoaded", () => {

  const app = document.getElementById("allure-app");

  if (!app) {
    console.warn("ALLURE PRIVÉ: App container not found.");
    return;
  }

  console.log("ALLURE PRIVÉ — Website initialized.");

});


/* ==================================================
   END OF FILE — script.js

   当前版本：
   - 网站初始化
   - 主容器检查

   后续互动功能按照编号继续排列。
================================================== */
