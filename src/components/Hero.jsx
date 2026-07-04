import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { heroImages } from "../data/heroImages.js";
import { heroImagesMobile } from "../data/heroImagesMobile.js";
import { useIsMobile } from "../hooks/useIsMobile.js";
import { heroContent, business } from "../data/siteData.js";
import { IconChevronLeft, IconChevronRight, IconWhatsApp } from "./Icons.jsx";

const SLIDE_MS = 6000;

export default function Hero() {
  const isMobile = useIsMobile();
  const activeImages = isMobile && heroImagesMobile.length > 0 ? heroImagesMobile : heroImages;

  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const total = activeImages.length;

  useEffect(() => {
    setIndex(0);
  }, [activeImages]);

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current);
    if (total <= 1) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, SLIDE_MS);
  }, [total]);

  useEffect(() => {
    if (isPaused) {
      clearInterval(timerRef.current);
      return;
    }
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [isPaused, startTimer]);

  function goTo(next) {
    setIndex(((next % total) + total) % total);
    startTimer();
  }

  if (total === 0) {
    return (
      <section id="inicio" className="relative h-[70vh] min-h-[420px] bg-ink flex items-center justify-center">
        <p className="font-display text-paper text-4xl">{business.name}</p>
      </section>
    );
  }
