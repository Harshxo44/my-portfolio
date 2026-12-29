// Start on first paint while the application downloads.
        (() => {
          if (location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches ||
              document.documentElement.classList.contains("reduce-motion")) return;
          try {
            if (sessionStorage.getItem("hs-first-reel")) return;
            sessionStorage.setItem("hs-first-reel", "1");
          } catch { return; }

          const reel = document.getElementById("reel-template").content.firstElementChild;
          const events = new AbortController();
          const timer = setTimeout(finish, 950);
          function finish() {
            clearTimeout(timer);
            events.abort();
            reel.remove();
          }
          reel.addEventListener("click", finish, {signal: events.signal});
          for (const type of ["keydown", "scroll", "wheel", "touchmove"]) {
            window.addEventListener(type, finish, {passive: true, signal: events.signal});
          }
          document.body.prepend(reel);
        })();
