/**
 * The page glides to a stop after the mouse wheel, and glides to links on the
 * same page. Trackpads and touch screens already do this themselves, so they keep
 * their own. Off for anyone who asked for less motion.
 */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * One notch of a mouse wheel is 120 in wheelDelta. On a scaled screen some browsers
 * multiply or divide that by the scale. A trackpad sends other amounts.
 */
let trackpadAt = -Infinity;
function fromTrackpad(event: WheelEvent & { wheelDeltaY?: number }) {
	const delta = Math.abs(event.wheelDeltaY ?? 0);
	const whole = (notch: number) => Math.abs(delta - Math.round(delta / notch) * notch) < 1;
	const notches =
		event.deltaMode !== 0 || [120, 120 * devicePixelRatio, 120 / devicePixelRatio].some(whole);
	if (!notches) trackpadAt = event.timeStamp;
	return event.timeStamp - trackpadAt < 400;
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
	new Lenis({
		autoRaf: true,
		// lower is a longer glide
		lerp: 0.07,
		anchors: true,
		// lists and code that scroll by themselves keep doing so
		allowNestedScroll: true,
		prevent: (node) => node.closest('dialog') !== null,
		virtualScroll: ({ event }) => !(event instanceof WheelEvent && fromTrackpad(event)),
	});
}
