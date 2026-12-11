
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import styles from "./search.module.scss";
import CloseIcon from "./icons/CloseIcon";
import SearchIcon from "./icons/SearchIcon";

function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState("");
  const [closeBox, setCloseBox] = useState(false);

  const handleSearch = () => {
    const searchValue = search.trim();

    if (!searchValue) return;

    setCloseBox(true);

    const currentSearchParams = new URLSearchParams(
      searchParams.toString()
    );

    currentSearchParams.set("title", searchValue);

    router.push(`/store?${currentSearchParams.toString()}`);
  };

  return (
    <div
      className={styles.parent}
      style={closeBox ? { display: "none" } : {}}
    >
      <div className={styles.parent__search}>
        <button
          type="button"
          className={styles.parent__closeicon}
          onClick={() => setCloseBox(true)}
          aria-label="بستن جست‌وجو"
        >
          <CloseIcon />
        </button>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          className="bg-gray-300"
          placeholder="جستجو"
          aria-label="جستجوی محصولات"
        />

        <button
          type="button"
          className={styles.parent__searchicon}
          onClick={handleSearch}
          aria-label="جستجو"
        >
          <SearchIcon />
        </button>
      </div>
    </div>
  );
}

function Search() {
  return (
    <Suspense fallback={null}>
      <SearchContent />
    </Suspense>
  );
}

export default Search;
