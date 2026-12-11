
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useShoppingCartContext } from "@/context/ShoppingCartContext";
import GlobalSearch from "../global-search/GlobalSearch";
import Logo from "../logo/Logo";
import { ShoppingIcon, UserLogin } from "@/icons";

const Navbar = () => {
  const pathName = usePathname();

  const navs = [
    { title: "فروشگاه", link: "/" },
    { title: "محصولات", link: "/products/" },
    { title: "مردانه", link: "/menswear/" },
    { title: "زنانه", link: "/feminine/" },
    { title: "کودک", link: "/kidswear/" },
    { title: "تماس", link: "/contact/" },
  ];

  const { cartTotalQty } = useShoppingCartContext();

  return (
    <header className="fixed top-0 left-0 w-full z-101 max-[769px]:!bg-white max-md:justify-between">
      <nav
        aria-label="منوی اصلی سایت"
        className="max-[376px]:px-2 p-4 sticky top-0 z-3000 bg-[#f8f2f2] shadow bg-white text-[1rem] rounded-bl-2xl rounded-br-2xl"
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Logo />

            <ul
              className="max-[769px]:hidden p-4 flex flex-row items-center max-h-[50px] text-[var(--global-text)] text-x"
              dir="rtl"
            >
              {navs.map((nav) => {
                const isActive =
                  pathName === nav.link ||
                  pathName === nav.link.replace(/\/$/, "");

                return (
                  <li
                    className={`hover:!border-[var(--active-text)] pb-0.5 border-b-2 border-transparent ml-4 transition duration-300 ease-in-out ${
                      isActive
                        ? "text-[var(--active-text)] !border-b-2 !border-[var(--active-text)]"
                        : ""
                    }`}
                    key={nav.link}
                  >
                    <Link
                      href={nav.link}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {nav.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <GlobalSearch />

          <ul className="text-[1rem] font-bold w-1/5 flex items-center justify-end">
            <li>
              <Link
                href="/cart"
                aria-label={`سبد خرید، ${cartTotalQty} محصول`}
                className="cursor-pointer h-[50px] flex flex-col justify-center text-center text-[var(--active-text)]"
              >
                <span className="flex flex-col justify-center items-center">
                  <span className="text-center flex justify-center items-center text-[12px]">
                    {cartTotalQty.toLocaleString("fa")}
                  </span>

                  <span>
                    <ShoppingIcon width="25px" height="25px" />
                  </span>

                  <span className="whitespace-nowrap text-center font-thin text-xs">
                    سبد خرید
                  </span>
                </span>
              </Link>
            </li>

            <li>
              <Link
                href="/login"
                className="mr-2 max-[769px]:hidden whitespace-nowrap bg-[var(--active-text)] font-thin text-white flex justify-between items-center cursor-pointer px-6 py-0 rounded"
              >
                <span className="whitespace-nowrap font-thin text-[12px]">
                  ورود / عضویت
                </span>

                <span className="mx-2"></span>

                <span className="flex items-center h-[40px]">
                  <UserLogin width="15px" height="15px" color="#fff" />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
