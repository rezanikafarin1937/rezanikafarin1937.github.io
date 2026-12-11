"use client";

import { useState, useRef, useEffect } from "react";
import { productImagePath } from "@/utils/path";
import HorizontalScroll from "@/components/horizontal-scroll/HorizontalScroll";
import styles from "./zoomimage.module.scss";

const ZoomImage = ({ images = [], alt = "تصویر محصول پوشانا" }) => {
  const [activeImage, setActiveImage] = useState(0);
  const zoomImage = useRef(null);

  useEffect(() => {
    const el = zoomImage.current;

    if (!el) return;

    function handleMouseEnter() {
      el.style.backgroundSize = "500%";
    }

    function handleMouseLeave() {
      el.style.backgroundSize = "cover";
      el.style.backgroundPosition = "center";
    }

    function handleMouseMove(e) {
      const x = (e.offsetX / el.offsetWidth) * 100;
      const y = (e.offsetY / el.offsetHeight) * 100;

      el.style.backgroundPosition = `${x}% ${y}%`;
    }

    el.addEventListener("mouseenter", handleMouseEnter);
    el.addEventListener("mouseleave", handleMouseLeave);
    el.addEventListener("mousemove", handleMouseMove);

    return () => {
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mouseleave", handleMouseLeave);
      el.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!images.length) return null;

  const activeImagePath = productImagePath(images[activeImage]);

  return (
    <div className={styles.parent}>
      <div className={styles.parent__thumbnails}>
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            className={`${styles.parent__img} ${
              index === activeImage ? styles.parent__active : ""
            }`}
            onClick={() => setActiveImage(index)}
            aria-label={`نمایش تصویر ${index + 1} از ${images.length} برای ${alt}`}
            aria-pressed={index === activeImage}
          >
            <img
              src={productImagePath(image)}
              alt={`${alt} - تصویر ${index + 1}`}
            />
          </button>
        ))}
      </div>

      <div
        ref={zoomImage}
        className={styles.parent__image}
        role="img"
        aria-label={alt}
        style={{
          backgroundImage: `url(${activeImagePath})`,
        }}
      />

      <div className={styles.parent__horizontalscroll}>
        <HorizontalScroll gap="1px">
          {images.map((image, index) => (
            <button
              key={index}
              type="button"
              className={styles.parent__img}
              onClick={() => setActiveImage(index)}
              aria-label={`نمایش تصویر ${index + 1} از ${images.length} برای ${alt}`}
              aria-pressed={index === activeImage}
            >
              <img
                src={productImagePath(image)}
                alt={`${alt} - تصویر ${index + 1}`}
              />
            </button>
          ))}
        </HorizontalScroll>
      </div>
    </div>
  );
};

export default ZoomImage;