// One cursor for the whole site, in one place.
//
// Standalone, this document draws it. Inside a dashboard panel the dashboard
// draws it, above the panel, so it is never clipped by the panel edge and never
// hides under its button; this document then only reports where the pointer is,
// including whether it is over something clickable. Nothing here draws a second
// pointer: a page that lands in a panel without the embed flag still hides its
// own copy.
(() => {
    const CLICKABLE = "a, button, input[type='submit'], input[type='button'], select, [role='button']";

    if (window.self !== window.top) {
        // Inside a panel: the shell owns the pointer.
        const mine = document.getElementById("custom-cursor");
        if (mine) mine.style.display = "none";

        const post = (data) => {
            try { parent.postMessage(data, window.location.origin); } catch (err) { /* nothing to report to */ }
        };

        document.addEventListener("mousemove", (event) => {
            post({
                pikoCursor: {
                    x: event.clientX,
                    y: event.clientY,
                    interactive: !!(event.target.closest && event.target.closest(CLICKABLE))
                }
            });
        }, { passive: true });

        // A link followed inside a panel keeps the panel's contract, so the page
        // it lands on stays chrome-free and panel-sized instead of arriving with
        // the site's own header inside the frame.
        document.addEventListener("click", (event) => {
            const link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
            if (!link || link.target || link.hasAttribute("download") || link.hasAttribute("data-no-embed")) return;
            let url;
            try { url = new URL(link.getAttribute("href"), window.location.href); } catch (err) { return; }
            if (url.origin !== window.location.origin) return;
            if (url.searchParams.has("embed")) return;
            url.searchParams.set("embed", "1");
            link.setAttribute("href", url.pathname + url.search + url.hash);
        }, true);
        return;
    }

    const cursor = document.getElementById("custom-cursor");
    if (!cursor) return;

    const normal = cursor.getAttribute("data-cursor-normal") || cursor.src;
    const interactive = cursor.getAttribute("data-cursor-interactive") || cursor.src;

    let framePending = false;
    let nextX = 0;
    let nextY = 0;

    document.addEventListener("mousemove", (event) => {
        nextX = event.clientX;
        nextY = event.clientY;
        cursor.src = event.target.closest(CLICKABLE) ? interactive : normal;

        if (framePending) return;
        framePending = true;
        requestAnimationFrame(() => {
            cursor.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`;
            framePending = false;
        });
    });
})();
