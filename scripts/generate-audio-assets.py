"""Generate deterministic, original WAV score and sound effects for the film.

Uses only Python's standard library. Run from the project root when assets need
to be regenerated; all output is written beneath public/audio/.
"""

from array import array
import math
from pathlib import Path
import wave


RATE = 22050
ROOT = Path(__file__).resolve().parents[1] / "public" / "audio"


def write_wav(relative_path, duration, sample_fn):
    count = int(RATE * duration)
    samples = array("h")
    for index in range(count):
        t = index / RATE
        fade_in = min(1.0, t / 1.8)
        fade_out = min(1.0, (duration - t) / 2.4)
        value = max(-0.98, min(0.98, sample_fn(t, duration) * fade_in * fade_out))
        samples.append(int(value * 32767))
    path = ROOT / relative_path
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as output:
        output.setnchannels(1)
        output.setsampwidth(2)
        output.setframerate(RATE)
        output.writeframes(samples.tobytes())
    print(f"Wrote {path.relative_to(ROOT.parent)} ({duration:.1f}s)")


def ambient_score(t, duration):
    # Slowly evolving minor suspended harmony with restrained, synthetic dust.
    breathe = 0.72 + 0.28 * math.sin(2 * math.pi * t / 31.0)
    swell = 0.72 + 0.28 * math.sin(2 * math.pi * t / duration)
    chord = (
        0.18 * math.sin(2 * math.pi * 55.0 * t)
        + 0.13 * math.sin(2 * math.pi * 82.41 * t + 0.3)
        + 0.10 * math.sin(2 * math.pi * 110.0 * t + 0.8)
        + 0.06 * math.sin(2 * math.pi * 164.81 * t + 1.1)
    )
    shimmer = 0.025 * math.sin(2 * math.pi * (392 + 3 * math.sin(t / 8)) * t)
    slow_pulse = 0.035 * math.sin(2 * math.pi * 0.19 * t) ** 2
    return (chord * breathe + shimmer + slow_pulse) * swell * 0.56


def ending_score(t, duration):
    rise = min(1.0, t / 14.0)
    chord = (
        0.20 * math.sin(2 * math.pi * 65.41 * t)
        + 0.16 * math.sin(2 * math.pi * 98.0 * t + 0.2)
        + 0.13 * math.sin(2 * math.pi * 130.81 * t + 0.5)
        + 0.08 * math.sin(2 * math.pi * 196.0 * t + 0.9)
    )
    high = 0.04 * math.sin(2 * math.pi * 523.25 * t) * min(1.0, t / 8.0)
    return (chord * (0.58 + 0.42 * rise) + high) * 0.52


def rumble(t, duration):
    wobble = 0.5 + 0.5 * math.sin(2 * math.pi * 0.11 * t)
    return wobble * (0.38 * math.sin(2 * math.pi * 42 * t) + 0.18 * math.sin(2 * math.pi * 58 * t + 0.4))


def ignition(t, duration):
    rise = min(1.0, t / 8.0)
    freq = 48 + 100 * rise
    carrier = math.sin(2 * math.pi * freq * t)
    overtone = math.sin(2 * math.pi * (freq * 2.01) * t + 0.2)
    shimmer = math.sin(2 * math.pi * 660 * t) * rise * 0.08
    return (carrier * 0.3 + overtone * 0.13 + shimmer) * (0.25 + 0.75 * rise)


def flare(t, duration):
    envelope = math.exp(-3.8 * t) * (0.5 + 0.5 * math.sin(2 * math.pi * 7.5 * t) ** 2)
    crackle = math.sin(2 * math.pi * 740 * t) + 0.45 * math.sin(2 * math.pi * 1130 * t + 1.3)
    return envelope * (0.24 * math.sin(2 * math.pi * 92 * t) + 0.08 * crackle)


def impact(t, duration):
    envelope = math.exp(-4.7 * t)
    low = math.sin(2 * math.pi * (43 - 11 * t) * t)
    mid = math.sin(2 * math.pi * 83 * t) * math.exp(-8 * t)
    return envelope * (0.60 * low + 0.20 * mid)


def whoosh(t, duration):
    x = t / duration
    envelope = math.sin(math.pi * x) ** 1.4
    airy = math.sin(2 * math.pi * (180 + 540 * x) * t)
    low = math.sin(2 * math.pi * (70 + 90 * x) * t)
    return envelope * (0.20 * airy + 0.18 * low)


write_wav("music/original-ambient-score.wav", 225, ambient_score)
write_wav("music/orchestral-ending.wav", 20, ending_score)
write_wav("sfx/space-rumble.wav", 24, rumble)
write_wav("sfx/stellar-ignition.wav", 14, ignition)
write_wav("sfx/solar-flare.wav", 8, flare)
write_wav("sfx/cosmic-impact.wav", 8, impact)
write_wav("sfx/cosmic-whoosh.wav", 5, whoosh)
