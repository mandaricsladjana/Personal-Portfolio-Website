// Runs `fn` at most once per animation frame, with the latest arguments.
// Scroll and mousemove can fire many times per frame; this keeps the work
// (layout reads, state updates) to one run per frame.
export const rafThrottle = (fn) => {
    let frameId = null;
    let lastArgs = [];

    const throttled = (...args) => {
        lastArgs = args;

        if (frameId !== null) {
            return;
        }

        frameId = requestAnimationFrame(() => {
            frameId = null;
            fn(...lastArgs);
        });
    };

    throttled.cancel = () => {
        if (frameId !== null) {
            cancelAnimationFrame(frameId);
            frameId = null;
        }
    };

    return throttled;
};
