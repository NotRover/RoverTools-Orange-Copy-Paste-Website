/**
 * The page glides to a stop after the mouse wheel, and glides to links on the
 * same page. Trackpads and touch screens already do this themselves, so they keep
 * their own. Off for anyone who asked for less motion.
 */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/** One notch of a mouse wheel is 120 in wheelDelta; a trackpad sends other amounts. */
let trackpadAt = -Infinity;
function fromTrackpad(event: WheelEvent & { wheelDeltaY?: number }) {
	const notches = event.deltaMode !== 0 || (event.wheelDeltaY ?? 0) % 120 === 0;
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
