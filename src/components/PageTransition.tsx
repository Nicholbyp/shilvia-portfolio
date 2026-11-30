"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./PageTransition.module.scss";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);

    const frame = requestAnimationFrame(() => {
      setVisible(true);
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <div
      key={pathname}
      className={`${styles.page} ${visible ? styles.visible : ""}`}
    >
      {children}
    </div>
  );
}
