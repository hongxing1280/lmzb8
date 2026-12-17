
(function () {
    "use strict";

    // ==============================
    // 统一跳转地址配置
    // ==============================
    const LINK_CONFIG = {
        lm: {
            web: "https://www.pkdmu.com/",
            app: "https://www.yghbsl.com/"
        },
        "6t": {
            web: "https://www.vunhcr.com/",
            app: "https://www.wesksf.com/"
        },
        ff: {
            web: "https://www.pkdmu.com/",
            app: "https://www.wesksf.com/"
        }
    };

    // ==============================
    // URL 安全校验
    // ==============================
    function validateUrl(url) {
        try {
            const parsed = new URL(url);

            return parsed.protocol === "https:" ||
                   parsed.protocol === "http:";
        } catch (error) {
            return false;
        }
    }

    // ==============================
    // 初始化所有跳转入口
    // ==============================
    function initRedirect() {
        const buttons = document.querySelectorAll(
            ".card-actions a[data-link]"
        );

        buttons.forEach(function (btn) {
            const type = btn.getAttribute("data-link");

            // 获取对应入口配置
            const config = LINK_CONFIG[type];

            if (!config) {
                console.error("未找到入口配置:", type);
                return;
            }

            // 判断网页或 APP 下载入口
            const target = btn.classList.contains("btn-app")
                ? "app"
                : btn.classList.contains("btn-web")
                    ? "web"
                    : null;

            if (!target) {
                return;
            }

            const url = config[target];

            // 检查 URL
            if (!validateUrl(url)) {
                console.error("跳转地址无效:", type, target);
                return;
            }

            // 设置真实跳转地址
            btn.href = url;

            // 安全设置
            btn.target = "_blank";
            btn.rel = "noopener noreferrer";
        });
    }

    // ==============================
    // 执行初始化
    // ==============================
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initRedirect
        );
    } else {
        initRedirect();
    }

})();
