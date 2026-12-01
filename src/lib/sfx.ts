let enabled = false;
const cache = new Map<string, HTMLAudioElement>();

let music: HTMLAudioElement | undefined;
let musicPaused = false;

function syncMusic() {
  if (!music) return;
  if (enabled && !musicPaused) {
    void music.play().catch(() => {});
  } else {
    music.pause();
  }
}

export function setMusicPaused(paused: boolean) {
  musicPaused = paused;
  syncMusic();
}

export function setSoundEnabled(v: boolean) {
  enabled = v;
  if (v && !music && typeof Audio !== "undefined") {
    music = new Audio("/audio/gear-five.m4a");
    music.loop = true;
  }
  syncMusic();
  if (!v) {
    cache.forEach(a => { a.pause(); });
  }
}

export function play(name: string, volume = 0.8) {
  if (!enabled || typeof Audio === "undefined") return;
  let a = cache.get(name);
  if (!a) {
    a = new Audio(`/audio/${name}.m4a`);
    a.preload = "auto";
    cache.set(name, a);
  }
  a.volume = volume;
  a.currentTime = 0;
  void a.play().catch(() => {});
}
