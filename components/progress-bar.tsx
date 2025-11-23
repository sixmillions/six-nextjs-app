"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import NProgress from "nprogress";

export function ProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // 路由变化完成时隐藏进度条
    NProgress.done();
  }, [pathname, searchParams]);

  useEffect(() => {
    // 配置 NProgress
    NProgress.configure({
      showSpinner: false,
      trickleSpeed: 200,
      minimum: 0.08,
      easing: "ease",
      speed: 500,
    });

    // 拦截所有链接点击（包括 Next.js Link）
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      
      if (anchor) {
        const href = anchor.getAttribute("href");
        
        if (href && href.startsWith("/")) {
          // Next.js 内部链接
          const currentPath = window.location.pathname;
          if (href !== currentPath && !anchor.hasAttribute("download") && anchor.target !== "_blank") {
            NProgress.start();
          }
        } else if (anchor.href) {
          // 普通链接
          try {
            const url = new URL(anchor.href);
            const currentUrl = new URL(window.location.href);
            
            if (
              url.origin === currentUrl.origin &&
              url.pathname !== currentUrl.pathname &&
              !anchor.hasAttribute("download") &&
              anchor.target !== "_blank"
            ) {
              NProgress.start();
            }
          } catch {
            // 忽略无效 URL
          }
        }
      }
    };

    // 使用捕获阶段确保能拦截到所有点击
    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
      NProgress.done();
    };
  }, []);

  return null;
}

