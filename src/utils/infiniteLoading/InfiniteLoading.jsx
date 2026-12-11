"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import ItemCard from "@/components/item-card/ItemCard";
import Link from "next/link";
import styles from "./infiniteLoading.module.scss";

const EMPTY_PRODUCTS = [];

const InfiniteLoading = ({
  products = EMPTY_PRODUCTS,
  limit = 10,
  children,
  setLength,
  filters = null,
}) => {
  const [page, setPage] = useState(1);

  const endInfinite = useRef(null);

  // فیلتر محصولات
  const filteredProducts = useMemo(() => {
    if (!filters) {
      return products;
    }

    const color = filters.color?.trim().toLowerCase();
    const shape = filters.shape?.trim().toLowerCase();
    const usage = filters.usage?.trim().toLowerCase();

    const min = Number(filters.min);
    const max = Number(filters.max);

    return products.filter((product) => {
      const title = (product.title || "").toLowerCase();
      const price = Number(product.price);

      // فیلتر رنگ
      if (color && !title.includes(color)) {
        return false;
      }

      // فیلتر شکل
      if (shape && !title.includes(shape)) {
        return false;
      }

      // فیلتر نوع استفاده و دسته‌بندی
      if (usage) {
        if (usage === "لوازم جانبی") {
          if (Number(product.catId) !== 6) {
            return false;
          }
        } else if (!title.includes(usage)) {
          return false;
        }
      }

      // حداقل قیمت
      if (Number.isFinite(min) && price < min) {
        return false;
      }

      // حداکثر قیمت
      if (Number.isFinite(max) && price > max) {
        return false;
      }

      return true;
    });
  }, [products, filters]);

  // به‌روزرسانی تعداد نتایج
  useEffect(() => {
    setLength?.(filteredProducts.length);
  }, [filteredProducts.length, setLength]);

  // با تغییر فیلترها، صفحه‌بندی از ابتدا شروع شود
  useEffect(() => {
    setPage(1);
  }, [filters]);

  // محصولات قابل نمایش بر اساس صفحه
  const visibleProducts = useMemo(() => {
    return filteredProducts.slice(0, page * limit);
  }, [filteredProducts, page, limit]);

  // Infinite Loading
  useEffect(() => {
    const target = endInfinite.current;

    if (!target || visibleProducts.length >= filteredProducts.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer.unobserve(target);

          setPage((prev) => {
            const maxPage = Math.ceil(filteredProducts.length / limit);

            return prev < maxPage ? prev + 1 : prev;
          });
        }
      },
      {
        threshold: 0.1,
      },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [visibleProducts.length, filteredProducts.length, limit]);

  return (
    <div className={styles.cards}>
      {visibleProducts.map((product, index) => (
        <Link  key={product.id || index} href={`/store/${product.id}/`}><ItemCard {...product} priority={index < 3} /></Link>
      ))}

      {!filteredProducts.length && <p role="status">محصولی یافت نشد.</p>}

      {visibleProducts.length < filteredProducts.length && (
        <p role="status" aria-live="polite">
          در حال بارگذاری محصولات بیشتر...
        </p>
      )}

      <div ref={endInfinite} aria-hidden="true" />
    </div>
  );
};

export default InfiniteLoading;

