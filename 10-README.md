# Harmonium

**A harmonium in the browser. Play it with your keyboard or your thumb — nothing to install, nothing uploaded.**

A real harmonium is a reed organ: you pump the bellows and the reeds sing until you let a key up. This one is built for practice and for the pleasure of playing: press a key and it sounds immediately, hold a chord and it sustains, and the swaras are labelled in Bengali and English so a learner can find Sa without hunting.

<p align="center">
  <img src="docs/screenshot-desktop.png" width="620" alt="Harmonium on a laptop">
  <img src="docs/screenshot-mobile.png" width="240" alt="Harmonium on a phone">
</p>

## What it does

- **Three octaves on a laptop, one on a phone**, with the full swara set: Sa Re Ga Ma Pa Dha Ni, plus komal (রে♭ গা♭ ধা♭ নি♭) and teevra (মা♯).
- **Computer keyboard** — `Z S X D C V G B H N J M` is the lower octave, `Q 2 W 3 E R 5 T 6 Y 7 U` the upper. Hold several keys for a chord.
- **Touch** — multi-touch keys, so you can hold Sa and play above it. Octave − / + on the panel.
- **Scales** — Sa on C, D, G or A.
- **Volume and sustain** — sustain lengthens the release, the way a harmonium keeps ringing while air flows.
- **Drone** — a soft Sa–Pa tanpura-style bed, toggled with the button or the space bar.
- **Record** — capture what you play and download a WAV file, no server involved.
- **Offline and installable** — a service worker caches everything; add it to the home screen.
- **No stuck notes** — releasing a key, lifting a finger, changing scale or leaving the tab all stop their voices.

## How the sound is made

Web Audio, no samples. Each note is four oscillators (two detuned saws, a quiet square an octave up for the reed edge, and a triangle an octave down for body) through a low-pass filter that opens with pitch, with a short attack and a release set by the sustain control. A compressor keeps chords from clipping. The recorder taps the master bus with a ScriptProcessor node and writes 16-bit PCM WAV in the page.

## Run it

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

No build step, no dependencies. Bengali labels use a bundled subset of Noto Sans Bengali so the instrument looks the same on a desktop without Bengali fonts.

## Notes

- Audio starts on the first key press or tap (browsers require a gesture).
- On iOS, the silent switch mutes web audio; turn the ringer on.
- Recording is mono at the device sample rate.

## Licence

MIT. Noto Sans Bengali is under the SIL Open Font License 1.1.
