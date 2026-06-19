import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const PageTransition = () => {
  const overlayRef = useRef(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const paths = overlay.querySelectorAll(
      ".shape-overlays__path"
    );

    let numPoints = 10;
    let numPaths = paths.length;
    let delayPointsMax = 0.3;
    let delayPerPath = 0.25;
    let isOpened = true;
    let pointsDelay = [];
    let allPoints = [];

    let tl = gsap.timeline({
      onUpdate: render,
      defaults: {
        ease: "power2.inOut",
        duration: 0.9,
      },
    });

    for (let i = 0; i < numPaths; i++) {
      let points = [];
      allPoints.push(points);

      for (let j = 0; j < numPoints; j++) {
        points.push(100);
      }
    }

    toggle();

    function toggle() {
      tl.progress(0).clear();

      for (let i = 0; i < numPoints; i++) {
        pointsDelay[i] =
          Math.random() * delayPointsMax;
      }

      for (let i = 0; i < numPaths; i++) {
        let points = allPoints[i];

        let pathDelay =
          delayPerPath *
          (isOpened
            ? i
            : numPaths - i - 1);

        for (
          let j = 0;
          j < numPoints;
          j++
        ) {
          tl.to(
            points,
            {
              [j]: 0,
            },
            pointsDelay[j] + pathDelay
          );
        }
      }

      tl.call(() => {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.5,
          delay: 0.2,
        });
      });
    }

    function render() {
      for (let i = 0; i < numPaths; i++) {
        let path = paths[i];
        let points = allPoints[i];

        let d = "";

        d += isOpened
          ? `M 0 0 V ${points[0]} C`
          : `M 0 ${points[0]} C`;

        for (
          let j = 0;
          j < numPoints - 1;
          j++
        ) {
          let p =
            ((j + 1) /
              (numPoints - 1)) *
            100;

          let cp =
            p -
            (100 /
              (numPoints - 1)) /
              2;

          d += ` ${cp} ${points[j]}
                 ${cp} ${points[j + 1]}
                 ${p} ${points[j + 1]}`;
        }

        d += isOpened
          ? ` V 100 H 0`
          : ` V 0 H 0`;

        path.setAttribute("d", d);
      }
    }
  }, []);

  return (
    <svg
      ref={overlayRef}
      className="shape-overlays"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient
          id="gradient1"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="#8CC0EB"
          />
          <stop
            offset="100%"
            stopColor="#FFF9D2"
          />
        </linearGradient>

        <linearGradient
          id="gradient2"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="#FFEBCD"
          />
          <stop
            offset="100%"
            stopColor="#8CC0EB"
          />
        </linearGradient>
      </defs>

      <path
        className="shape-overlays__path"
        fill="url(#gradient2)"
      />

      <path
        className="shape-overlays__path"
        fill="url(#gradient1)"
      />
    </svg>
  );
};

export default PageTransition;