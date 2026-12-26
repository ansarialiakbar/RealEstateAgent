export interface DeviceCapability {
  readonly webglSupported: boolean;
  readonly reducedMotion: boolean;
  readonly lowMemoryDevice: boolean;
  readonly shouldUseFallbackByDefault: boolean;
  readonly reason?: string;
}

/**
 * Checks WebGL availability, reduced motion, and optional deviceMemory.
 * IMPORTANT: A missing navigator.deviceMemory value is NEVER treated as weak.
 */
export function detectDeviceCapability(): DeviceCapability {
  if (typeof window === "undefined") {
    return {
      webglSupported: true,
      reducedMotion: false,
      lowMemoryDevice: false,
      shouldUseFallbackByDefault: false,
    };
  }

  const reducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let webglSupported = false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ??
      canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl");
    webglSupported = Boolean(gl);
  } catch {
    webglSupported = false;
  }

  const nav = navigator as Navigator & { deviceMemory?: number };
  const hasDeviceMemory = typeof nav.deviceMemory === "number";
  const lowMemoryDevice = hasDeviceMemory ? nav.deviceMemory! <= 2 : false;

  if (!webglSupported) {
    return {
      webglSupported: false,
      reducedMotion,
      lowMemoryDevice,
      shouldUseFallbackByDefault: true,
      reason: "WebGL is unavailable on this browser or device.",
    };
  }

  if (lowMemoryDevice) {
    return {
      webglSupported: true,
      reducedMotion,
      lowMemoryDevice: true,
      shouldUseFallbackByDefault: true,
      reason: "Showing simple view to preserve memory on this device.",
    };
  }

  return {
    webglSupported: true,
    reducedMotion,
    lowMemoryDevice: false,
    shouldUseFallbackByDefault: false,
  };
}
