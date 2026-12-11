"use client";

import { cn } from "@/lib/cn";
import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentPropsWithoutRef,
  type Dispatch,
  type SetStateAction,
} from "react";

const CX = 100;
const CY = 100;
const R = 77;
const TICK_COUNT = 72;

const CARDINAL_LABELS = [
  { text: "N", deg: 0 },
  { text: "E", deg: 90 },
  { text: "S", deg: 180 },
  { text: "W", deg: 270 },
] as const;

// Browser capability checks.
// useSyncExternalStore avoids synchronous state updates inside effects
// and provides a consistent server-rendering snapshot.

const subscribe = () => () => {};

function getSupportedSnapshot() {
  return (
    typeof window !== "undefined" &&
    "DeviceOrientationEvent" in window
  );
}

function getPermissionSnapshot() {
  if (
    typeof window === "undefined" ||
    !("DeviceOrientationEvent" in window)
  ) {
    return false;
  }

  const OrientationEvent =
    window.DeviceOrientationEvent as OrientationConstructor;

  return typeof OrientationEvent.requestPermission === "function";
}

function getServerSnapshot() {
  return false;
}

type DeviceOrientationWithCompass = DeviceOrientationEvent & {
  webkitCompassHeading?: number;
};

type OrientationConstructor = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<PermissionState>;
};

function normalizeHeading(degrees: number) {
  return ((degrees % 360) + 360) % 360;
}

function svgCoord(value: number) {
  return Number(value.toFixed(2));
}

function getDirection(degrees: number) {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return directions[Math.round(normalizeHeading(degrees) / 45) % 8];
}

function readHeading(event: DeviceOrientationEvent): number | null {
  const e = event as DeviceOrientationWithCompass;

  if (
    typeof e.webkitCompassHeading === "number" &&
    Number.isFinite(e.webkitCompassHeading)
  ) {
    return normalizeHeading(e.webkitCompassHeading);
  }

  if (
    event.absolute &&
    typeof event.alpha === "number" &&
    Number.isFinite(event.alpha)
  ) {
    return normalizeHeading(360 - event.alpha);
  }

  return null;
}

function CompassFace() {
  return (
    <g aria-hidden="true">
      {Array.from({ length: TICK_COUNT }, (_, tick) => {
        const deg = tick * (360 / TICK_COUNT);
        const rad = ((deg - 90) * Math.PI) / 180;

        const major = deg % 30 === 0;
        const medium = deg % 10 === 0;

        const inner = R - (major ? 11 : medium ? 7 : 3);
        const outer = R - 1;

        return (
          <line
            key={tick}
            x1={svgCoord(CX + inner * Math.cos(rad))}
            y1={svgCoord(CY + inner * Math.sin(rad))}
            x2={svgCoord(CX + outer * Math.cos(rad))}
            y2={svgCoord(CY + outer * Math.sin(rad))}
            stroke="currentColor"
            strokeWidth={major ? 1.8 : medium ? 1.2 : 0.8}
            strokeLinecap="round"
            opacity={major ? 0.9 : medium ? 0.55 : 0.25}
          />
        );
      })}

      {CARDINAL_LABELS.map(({ text, deg }) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const lr = R - 22;

        return (
          <text
            key={text}
            x={svgCoord(CX + lr * Math.cos(rad))}
            y={svgCoord(CY + lr * Math.sin(rad))}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="currentColor"
            fontSize="12"
            fontWeight="600"
          >
            {text}
          </text>
        );
      })}
    </g>
  );
}

export type CompassWidgetProps = Readonly<
  {
    heading?: number;
    target?: string;
    setBg?: Dispatch<SetStateAction<boolean>>;
  } & ComponentPropsWithoutRef<"div">
>;

export const CompassWidget = forwardRef<
  HTMLDivElement,
  CompassWidgetProps
>(({ className, heading: fallbackHeading = 0, target, setBg, ...props }, ref) => {
  const [heading, setHeading] = useState(
    normalizeHeading(fallbackHeading),
  );

  const [permissionGranted, setPermissionGranted] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [active, setActive] = useState(false);

  const supported = useSyncExternalStore(
    subscribe,
    getSupportedSnapshot,
    getServerSnapshot,
  );

  const permissionRequired = useSyncExternalStore(
    subscribe,
    getPermissionSnapshot,
    getServerSnapshot,
  );

  const listeningRef = useRef(false);

  const eventNameRef = useRef<
    "deviceorientationabsolute" | "deviceorientation"
  >("deviceorientation");

  const onOrientation = useCallback((event: DeviceOrientationEvent) => {
    const next = readHeading(event);
    if (next === null) return;

    setHeading((previous) => {
      if (Math.abs(previous - next) < 0.5) return previous;
      return next;
    });

    setActive(true);
  }, []);

  const startListening = useCallback(() => {
    if (!supported || listeningRef.current) return;

    const absoluteSupported =
      "ondeviceorientationabsolute" in window;

    eventNameRef.current = absoluteSupported
      ? "deviceorientationabsolute"
      : "deviceorientation";

    window.addEventListener(
      eventNameRef.current,
      onOrientation as EventListener,
    );

    listeningRef.current = true;
  }, [onOrientation, supported]);

  const stopListening = useCallback(() => {
    if (!listeningRef.current) return;

    window.removeEventListener(
      eventNameRef.current,
      onOrientation as EventListener,
    );

    listeningRef.current = false;
  }, [onOrientation]);

  const enableCompass = useCallback(async () => {
    if (!supported || !window.isSecureContext) {
      setPermissionDenied(true);
      return;
    }

    try {
      const OrientationEvent =
        window.DeviceOrientationEvent as OrientationConstructor;

      if (typeof OrientationEvent.requestPermission === "function") {
        const result = await OrientationEvent.requestPermission();

        if (result !== "granted") {
          setPermissionDenied(true);
          return;
        }
      }

      setPermissionDenied(false);
      setPermissionGranted(true);
      startListening();
    } catch (error) {
      console.error("Compass permission error:", error);
      setPermissionDenied(true);
    }
  }, [startListening, supported]);

  // Start automatically on browsers that do not require permission.
  useEffect(() => {
    if (!supported || permissionRequired) return;

    startListening();

    return stopListening;
  }, [supported, permissionRequired, startListening, stopListening]);

  // Target detection.
  useEffect(() => {
    if (!target || !setBg) return;

    const isFacingTarget =
      getDirection(heading) === target.trim().toUpperCase();

    setBg(isFacingTarget);
  }, [heading, target, setBg]);

  const compassEnabled = !permissionRequired || permissionGranted;

  const showEnableButton =
    supported &&
    permissionRequired &&
    !permissionGranted &&
    !permissionDenied;

  return (
    <div
      ref={ref}
      data-slot="minimal-compass-widget"
      className={cn(
        "mx-auto w-full max-w-60 rounded-2xl bg-transparent p-3",
        "select-none",
        className,
      )}
      {...props}
    >
      {/* Compass */}
      <div className="relative mx-auto aspect-square w-full max-w-52">
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full text-gray-300"
          role="img"
          aria-label={`Compass heading ${Math.round(heading)} degrees`}
        >
          <circle
            cx={CX}
            cy={CY}
            r="91"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.12"
          />

          <circle
            cx={CX}
            cy={CY}
            r="62"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.08"
          />

          {/* Rotating compass dial */}
          <g transform={`rotate(${-heading} ${CX} ${CY})`}>
            <CompassFace />
          </g>

          {/* Fixed north indicator */}
          <path
            d="M100 3 L95 12 L105 12 Z"
            className="fill-amber-500"
          />
        </svg>
      </div>

      {/* Heading */}
      <div className="mt-1 text-center">
        <p className="text-lg font-semibold tracking-widest text-white">
          {getDirection(heading)}
        </p>

        <p className="text-xs tabular-nums text-gray-400">
          {Math.round(heading)}°
        </p>
      </div>

      {/* Enable permission */}
      {showEnableButton && (
        <button
          type="button"
          onClick={() => void enableCompass()}
          className="
            mt-3 min-h-10 w-full rounded-full
            bg-amber-500 px-4 py-2
            text-sm font-semibold text-black
            transition-colors hover:bg-amber-400
            focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-amber-400
          "
        >
          Enable compass
        </button>
      )}

      {/* Status */}
      {!supported && (
        <p className="mt-3 text-center text-xs text-red-400">
          Device orientation is not supported by this browser.
        </p>
      )}

      {permissionDenied && (
        <p className="mt-3 text-center text-xs text-red-400">
          Compass access unavailable. Check browser permissions
          and ensure you are using HTTPS.
        </p>
      )}

      {compassEnabled && !active && supported && (
        <p className="mt-3 text-center text-xs text-gray-400">
          Waiting for compass sensor...
        </p>
      )}
    </div>
  );
});

CompassWidget.displayName = "CompassWidget";

