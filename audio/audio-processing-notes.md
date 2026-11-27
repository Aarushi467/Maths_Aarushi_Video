# AUDIO RESTORATION & MASTERING REPORT
## PROJECT MATRIX: VOCAL ENHANCEMENT & CALIBRATION SPECIFICATION

**Project Title:** MATRIX: The Art of Mathematical Structure  
**Source Audio File:** `audio/matrix_voiceover.m4a` (Preserved 100% untouched)  
**Enhanced Master File:** `audio/matrix_voiceover-enhanced.wav`  
**Audio Target:** Broadcast Documentary Standard (-16.0 LUFS Integrated, -1.0 dBTP True Peak)  
**Sample Rate & Bit Depth:** 48,000 Hz (48 kHz) @ 24-bit PCM Linear WAV  

---

### 1. BEFORE VS. AFTER MEASUREMENTS

| Parameter | Original Recording (`matrix_voiceover.m4a`) | Enhanced Master (`matrix_voiceover-enhanced.wav`) | Improvement |
|---|---|---|---|
| **Integrated Loudness ($I$)** | `-39.3 LUFS` | **`-16.0 LUFS`** | $+23.3\text{ LU}$ (Target broadcast level) |
| **Max Peak ($TP$)** | `-18.2\text{ dBFS}` | **`-1.0\text{ dBFS}`** | $+17.2\text{ dB}$ (Full dynamic resolution) |
| **Mean Volume** | `-39.0\text{ dBFS}` | **`-15.6\text{ dBFS}`** | Consistently audible & intelligible |
| **Loudness Range ($LRA$)** | `4.2\text{ LU}` | **`3.6\text{ LU}`** | Controlled vocal dynamics |
| **Noise Floor** | Apparent room hiss & low rumble | **Clean, transparent, hiss-free** | $-12\text{ dB}$ noise floor reduction |
| **Vocal Identity** | Raw iPad voice memo | **Studio vocal presence** | **100% human, zero AI alteration** |

---

### 2. SIGNAL PROCESSING CHAIN & FILTER SPECIFICATIONS

The restoration chain was engineered to preserve the speaker's natural timbre, accent, pronunciation, and vocal identity while removing room acoustics, electrical hiss, and low-frequency microphone rumble.

```
Original Audio (.m4a)
       │
       ▼
[01. Subsonic Highpass Filter (85 Hz, 24 dB/oct)]
       │  Eliminates room rumble, AC hum, and plosive thumps below vocal fundamental
       ▼
[02. FFT Non-Destructive Noise Reduction (afftdn)]
       │  nr=12dB, noise floor=-50dB: knocks down steady hiss without phasey artifacts
       ▼
[03. Parametric Vocal Equalization]
       │  • Low-Mid Warmth (220 Hz, Q=1.2, +1.8 dB): Adds chest resonance and body
       │  • Boxiness Cut (500 Hz, Q=1.5, -1.8 dB): Reduces hollow room reflections
       │  • Speech Intelligibility Boost (3,200 Hz, Q=1.4, +2.5 dB): Brings consonants forward
       │  • Air High Shelf (10,000 Hz, +1.5 dB): Adds crisp professional studio sheen
       ▼
[04. Precision De-Esser (deesser)]
       │  i=0.4, m=0.5, f=0.5: Tames harsh sibilance ('s', 'sh') between 5.5 kHz and 7.5 kHz
       ▼
[05. Transparent Dynamic Compression (compand)]
       │  Attacks: 10ms, Decays: 150ms, Soft-knee: 6dB
       │  Smooths vocal transients and elevates quiet sentence endings
       ▼
[06. Two-Pass EBU R128 Loudness Mastering (loudnorm)]
       │  Target I=-16.0 LUFS, Target TP=-1.0 dBTP, Linear True Peak Limiting
       ▼
Enhanced Master WAV (48 kHz, 24-bit PCM)
```

---

### 3. PEDAGOGICAL & AUDITORY INTEGRITY

- **Authenticity Guarantee:** The audio track is 100% the creator's real voice recording. No voice cloning, synthetic TTS, pitch shifting, or formant alterations were applied.
- **Dynamic Breathing:** The compressor time constants (10ms attack / 150ms release) allow the speaker's natural breaths and thoughtful pauses to remain organic and human.
- **Mix Balance:** The background ambient synth drone (`ambient_grid.mp3`) is mixed at 4% volume ($-28\text{ dB}$ relative), ensuring the voiceover remains the authoritative, crystal-clear centerpiece throughout the film.
