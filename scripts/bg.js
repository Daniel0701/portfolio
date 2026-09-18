(function () {
    const canvas = document.createElement('canvas');
    canvas.id = 'binary-bg';
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:-1;pointer-events:none;';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    const FONT_SIZE = 14;
    const FONT = `${FONT_SIZE}px "Courier New", monospace`;
    const BG_COLOR = '#0d1b2a';
    const CHAR_COLOR = 'rgba(200, 220, 255, 0.18)';
    const FADE_SPEED = 0.04;

    let cols, drops, opacities;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        cols = Math.floor(canvas.width / FONT_SIZE);
        drops = new Array(cols).fill(1).map(() => Math.floor(Math.random() * -50));
        opacities = new Array(cols).fill(0).map(() => Math.random());
    }

    function draw() {
        ctx.fillStyle = `rgba(13, 27, 42, ${FADE_SPEED})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = FONT;

        for (let i = 0; i < cols; i++) {
            const char = Math.random() > 0.5 ? '1' : '0';
            const x = i * FONT_SIZE;
            const y = drops[i] * FONT_SIZE;

            opacities[i] += (Math.random() - 0.48) * 0.05;
            opacities[i] = Math.max(0.05, Math.min(0.55, opacities[i]));

            ctx.fillStyle = `rgba(200, 220, 255, ${opacities[i]})`;
            ctx.fillText(char, x, y);

            if (y > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    resize();
    ctx.fillStyle = BG_COLOR;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    window.addEventListener('resize', resize);

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInterval(draw, 42);
    }
})();
