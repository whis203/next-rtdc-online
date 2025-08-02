"use client";
import { useEffect, useState } from "react";

export default function Live2DModel() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Xóa trạng thái tắt cũ
    localStorage.removeItem("live2d-widget-toggle");

    // Gắn đường dẫn model
    (window as any).live2d_path = "/live2d/fuxuan/";

    // Tải script
    const script = document.createElement("script");
    script.src =
      "https://cdn.jsdelivr.net/gh/stevenjoezhang/live2d-widget@latest/autoload.js";
    script.async = true;
    document.body.appendChild(script);

    // Sau khi tải xong, ẩn chữ & icon
    script.onload = () => {
      const hideUI = () => {
        const selectors = [
          "#waifu", // toàn bộ UI
          ".waifu-tips", // bong bóng chữ
          ".waifu-tool", // icon góc phải
        ];
        selectors.forEach((sel) => {
          const el = document.querySelector(sel) as HTMLElement;
          if (el) el.style.display = "none";
        });
      };

      // Đợi model hiện lên rồi ẩn UI
      setTimeout(hideUI, 3000);
    };

    return () => {
      // Cleanup khi component bị tháo
      script.remove();
    };
  }, []);

  const handleToggle = () => {
    const waifuElement = document.getElementById("waifu") as HTMLElement;
    if (waifuElement) {
      const isHidden = waifuElement.style.display === "none";
      waifuElement.style.display = isHidden ? "block" : "none";
      setVisible(isHidden);
    }
  };

  return (
    <div>
      <button
        onClick={handleToggle}
        style={{
          position: "fixed",
          bottom: "10px",
          left: "10px",
          zIndex: 9999,
          padding: "4px 6px",
          background: "#222",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "10px",
        }}
      >
        {visible ? "Tắt Trợ Lý" : "Mở Trợ Lý"}
      </button>
    </div>
  );
}
