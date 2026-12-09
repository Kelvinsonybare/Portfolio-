/** Shared contract between the Showpiece component and each 3D scene. */
export interface ShowpieceOptions {
  reducedMotion: boolean;
  onReady?: () => void;
}

export interface ShowpieceHandle {
  /** Nudge the spin, e.g. from a key press. Radians per second. */
  nudge: (yaw: number, pitch?: number) => void;
  /** Optional scene action, run on Enter or Space (e.g. drop the pin again). */
  action?: () => void;
  setActive: (active: boolean) => void;
  dispose: () => void;
}
