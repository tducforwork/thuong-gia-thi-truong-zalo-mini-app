import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { api } from "../../services";

interface ChildCategory {
  id: number;
  name: string;
  slug: string;
  avatar_path: string | null;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  avatar_path: string | null;
  childs?: ChildCategory[];
}

interface Menu {
  id: number;
  name: string;
  slug: string;
  childs?: any[];
}

interface NavigationData {
  menus: Menu[];
  categories: Category[];
}

interface NavigationSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const NavigationSidebar: React.FC<NavigationSidebarProps> = ({
  isOpen,
  onClose,
}) => {
  const [data, setData] = useState<NavigationData | null>(null);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  useEffect(() => {
    // Only fetch if it's opened for the first time and data is empty
    if (isOpen && !data) {
      api
        .get("/navigation")
        .then((res: any) => {
          if (res.data) {
            setData(res.data);
          }
        })
        .catch((err) => console.error("Failed to fetch navigation:", err));
    }
  }, [isOpen, data]);

  // Handle slide overlay click
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <>
      {/* Overlay Background */}
      <div
        className={`fixed inset-0 z-[99998] bg-black transition-opacity duration-300 ${
          isOpen
            ? "opacity-50 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
        onClick={handleOverlayClick}
      ></div>

      {/* Sidebar Content (Sliding from right) */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] max-w-[320px] bg-white z-[99999] shadow-xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TG</span>
            </div>
            <h2 className="text-lg font-bold text-gray-800">Menu</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors rounded-full"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Menu Items Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <ul className="flex flex-col gap-1">
            {/* Product Categories Dropdown (Accordion) */}
            <li>
              <button
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className={`w-full flex items-center justify-between py-3 px-4 text-[15px] font-semibold rounded-lg transition-colors ${
                  isCategoryOpen
                    ? "bg-green-50 text-green-600"
                    : "text-gray-800 hover:bg-green-50 hover:text-green-600"
                }`}
              >
                <span>Danh mục sản phẩm</span>
                <div
                  className={`p-1 rounded-full transition-colors ${
                    isCategoryOpen ? "bg-green-100" : "bg-gray-100"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className={`w-3 h-3 transition-transform duration-300 ${
                      isCategoryOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m19.5 8.25-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </div>
              </button>

              {/* Collapsible content (Categories) */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isCategoryOpen
                    ? "grid-rows-[1fr] opacity-100 mt-1"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="flex flex-col gap-1 px-2 pb-2">
                    {data?.categories && data.categories.length > 0 ? (
                      data.categories.map((cat) => (
                        <li key={cat.id}>
                          <a
                            href={`#category-${cat.slug}`}
                            className="flex items-center gap-3 py-2 px-3 text-[14px] text-gray-600 hover:bg-gray-50 hover:text-green-600 rounded-lg transition-colors"
                          >
                            {cat.avatar_path ? (
                              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center p-1 border border-gray-100 shrink-0">
                                <img
                                  src={
                                    cat.avatar_path.startsWith("http")
                                      ? cat.avatar_path
                                      : `https://thuong-gia-thi-truong.dev.web360.vn${
                                          cat.avatar_path.startsWith("/")
                                            ? cat.avatar_path
                                            : `/${cat.avatar_path}`
                                        }`
                                  }
                                  alt={cat.name}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                                <span className="text-[10px] text-gray-400">
                                  TG
                                </span>
                              </div>
                            )}
                            <span className="flex-1 truncate">{cat.name}</span>
                          </a>
                        </li>
                      ))
                    ) : (
                      <li className="text-sm text-gray-400 py-2 px-3 italic">
                        Đang lấy danh mục...
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </li>
            {data?.menus && data.menus.length > 0 ? (
              data.menus.map((menu) => (
                <li key={menu.id}>
                  <a
                    href={`#${menu.slug}`}
                    className="flex items-center py-3 px-4 text-[15px] font-semibold text-gray-800 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                  >
                    {menu.name}
                  </a>
                </li>
              ))
            ) : (
              <li className="text-sm text-gray-400 py-2 px-4 italic">
                Đang tải menu...
              </li>
            )}
          </ul>
        </div>

        {/* Footer Area */}
        <div className="py-4 px-6 border-t border-gray-100 bg-gray-50 mt-auto flex justify-center">
          <p className="text-xs text-gray-400 font-medium">
            Version 1.0.0 &copy; Web360
          </p>
        </div>
      </div>
    </>,
    document.body,
  );
};

export default NavigationSidebar;
