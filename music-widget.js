// music-widget.js
// Handles playlist (via data-playlist) and volume widget across pages

let mwPlaylist = [];
let mwCurrentTrackIndex = 0;
let mwIsPlaying = false;

function mwLoadPlaylistFromHTML() {
    try {
        const widget = document.getElementById('musicWidget');
        if (!widget) return;
        const raw = widget.dataset.playlist;
        if (!raw) return;
        let arr = [];
        try { arr = JSON.parse(raw); } catch (e) { arr = raw.split(',').map(s => s.trim()).filter(Boolean); }
        if (Array.isArray(arr) && arr.length) mwPlaylist = arr;
        // If we have a stored track index, clamp it to new playlist length
        const storedIndex = Number(localStorage.getItem('bgTrackIndex'));
        if (!isNaN(storedIndex) && storedIndex >= 0) {
            // clamp within bounds
            mwCurrentTrackIndex = Math.min(storedIndex, Math.max(0, mwPlaylist.length - 1));
        }
    } catch (e) { console.warn('music-widget: Error reading playlist:', e); }
}

function mwUpdateTrackLabel() {
    const label = document.getElementById('trackLabel');
    const audio = document.getElementById('bgMusic');
    if (!label || !audio) return;
    if (!mwPlaylist.length) { label.textContent = '-'; return; }
    const url = audio.src || mwPlaylist[mwCurrentTrackIndex] || '';
    const name = url.split('/').pop();
    label.textContent = `${mwCurrentTrackIndex + 1}/${mwPlaylist.length} - ${name}`;
}

function mwPlayTrack(index) {
    if (!mwPlaylist.length) return;
    const audio = document.getElementById('bgMusic');
    if (!audio) return;
    mwCurrentTrackIndex = ((index % mwPlaylist.length) + mwPlaylist.length) % mwPlaylist.length;
    audio.src = mwPlaylist[mwCurrentTrackIndex];
    try { localStorage.setItem('bgTrackIndex', String(mwCurrentTrackIndex)); } catch (e) {}
    audio.loop = (mwPlaylist.length === 1);
    audio.play().then(() => { mwIsPlaying = true; try { localStorage.setItem('bgIsPlaying', '1'); } catch (e) {} ; const toggleBtn = document.getElementById('musicToggle'); if (toggleBtn) toggleBtn.textContent = '⏸️'; mwUpdateTrackLabel(); }).catch(() => { /* play blocked */ });
}

function mwTogglePlay() {
    const audio = document.getElementById('bgMusic');
    if (!audio) return;
    if (audio.paused) { audio.play().then(() => { mwIsPlaying = true; try { localStorage.setItem('bgIsPlaying', '1'); } catch(e) {} const toggleBtn = document.getElementById('musicToggle'); if (toggleBtn) toggleBtn.textContent = '⏸️'; }).catch(() => {}); }
    else { audio.pause(); mwIsPlaying = false; try { localStorage.setItem('bgIsPlaying', '0'); } catch(e) {} const toggleBtn = document.getElementById('musicToggle'); if (toggleBtn) toggleBtn.textContent = '▶️'; }
}

function mwPrevTrack() { if (mwPlaylist.length) mwPlayTrack(mwCurrentTrackIndex - 1); }
function mwNextTrack() { if (mwPlaylist.length) mwPlayTrack(mwCurrentTrackIndex + 1); }

function mwOnTrackEnded() {
    if (!mwPlaylist.length) return;
    mwCurrentTrackIndex = (mwCurrentTrackIndex + 1) % mwPlaylist.length;
    mwPlayTrack(mwCurrentTrackIndex);
}

function mwSetVolumeUI(value) {
    const v = Math.max(0, Math.min(100, Number(value)));
    // Store preference
    localStorage.setItem('bgVolume', Math.round(v));
    // Update any audio/video elements on the page
    const vol = v / 100;
    document.querySelectorAll('audio, video').forEach(el => { try { el.volume = vol; } catch (e) {} });
    // Update UI display if present
    const display = document.getElementById('volumeDisplay');
    if (display) display.textContent = v + '%';
    // Attempt to play the hidden bg audio if present and paused (user interaction)
    const bgAudio = document.getElementById('bgMusic');
    if (bgAudio && bgAudio.paused && mwIsPlaying) {
        bgAudio.play().catch(() => {});
    }
    // update stored volume pref immediately
    try { localStorage.setItem('bgVolume', String(Math.round(v))); } catch (e) {}
}

function mwInitializeVolumeWidget() {
    const volEl = document.getElementById('musicVolume');
    const display = document.getElementById('volumeDisplay');
    const bgAudio = document.getElementById('bgMusic');
    // read value from storage or default to 30
    let storedVol = localStorage.getItem('bgVolume');
    let defaultVal = 30;
    if (storedVol !== null) {
        const n = Number(storedVol);
        if (!isNaN(n)) defaultVal = Math.max(0, Math.min(100, n));
    }
    if (volEl) volEl.value = defaultVal;
    if (display) display.textContent = defaultVal + '%';
    // apply to any audio/video on page
    document.querySelectorAll('audio, video').forEach(el => { try { el.volume = defaultVal / 100; } catch (e) {} });
    // ensure our background audio is initialized and set to stored volume
    if (bgAudio) {
        try {
            bgAudio.loop = false;
            bgAudio.volume = defaultVal / 100;
            bgAudio.muted = false;
            // Try play on load; if blocked, the slider interaction will attempt to play
            bgAudio.play().catch(() => {});
        } catch (e) { /* ignore */ }
    }

    // Load playlist and set initial track label
    mwLoadPlaylistFromHTML();
    if (mwPlaylist.length && bgAudio) {
        const currentSrc = bgAudio.getAttribute('src') || '';
        if (!currentSrc || currentSrc.trim() === '') bgAudio.src = mwPlaylist[0];
        mwUpdateTrackLabel();
        if (mwPlaylist.length === 1) {
            bgAudio.loop = true;
        } else {
            bgAudio.loop = false;
            // Advance to next when a track ends
            bgAudio.removeEventListener('ended', mwOnTrackEnded);
            bgAudio.addEventListener('ended', mwOnTrackEnded);
        }
    }

    if (volEl) volEl.addEventListener('input', (e) => mwSetVolumeUI(e.target.value));
    // Wire control buttons
    const prevBtn = document.getElementById('musicPrev');
    const toggleBtn = document.getElementById('musicToggle');
    const nextBtn = document.getElementById('musicNext');
    if (prevBtn) prevBtn.addEventListener('click', () => { mwPrevTrack(); });
    if (toggleBtn) toggleBtn.addEventListener('click', () => { mwTogglePlay(); mwUpdateTrackLabel(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { mwNextTrack(); });
    // Reflect play/pause state on toggle button and update label on relevant audio events
    if (bgAudio) {
        bgAudio.addEventListener('play', () => { mwIsPlaying = true; if (toggleBtn) toggleBtn.textContent = '⏸️'; mwUpdateTrackLabel(); });
        bgAudio.addEventListener('pause', () => { mwIsPlaying = false; if (toggleBtn) toggleBtn.textContent = '▶️'; });
        bgAudio.addEventListener('loadedmetadata', () => mwUpdateTrackLabel());
    }
    if (bgAudio && toggleBtn) toggleBtn.textContent = bgAudio.paused ? '▶️' : '⏸️';
}

// To keep playback position across pages, save current time every few seconds
function mwSavePlaybackPosition() {
    try {
        const bg = document.getElementById('bgMusic');
        if (!bg) return;
        localStorage.setItem('bgCurrentTime', String(bg.currentTime));
        localStorage.setItem('bgIsPlaying', mwIsPlaying ? '1' : '0');
        // persist current track index so we can restore exact track on another page
        localStorage.setItem('bgTrackIndex', String(mwCurrentTrackIndex));
    } catch (e) {}
}

function mwRestorePlaybackPosition() {
    try {
        const bg = document.getElementById('bgMusic');
        if (!bg) return;
        const t = Number(localStorage.getItem('bgCurrentTime')) || 0;
        const isPlay = localStorage.getItem('bgIsPlaying') === '1';
        let storedIndex = Number(localStorage.getItem('bgTrackIndex'));
        // if there is a stored track index and playlist contains it, set the src first
        if (!isNaN(storedIndex) && mwPlaylist.length && mwPlaylist[storedIndex]) {
            mwCurrentTrackIndex = Math.min(Math.max(0, storedIndex), mwPlaylist.length - 1);
            bg.src = mwPlaylist[mwCurrentTrackIndex];
        }
        // If we set a stored src above, we should wait for metadata to set the time and resume
        if (!isNaN(t) && t > 0) {
            const setTimeAndMaybePlay = function() {
                try { bg.currentTime = t; } catch (e) {}
                if (isPlay) {
                    bg.play().then(() => { mwIsPlaying = true; }).catch(() => {});
                }
                bg.removeEventListener('loadedmetadata', setTimeAndMaybePlay);
            };
            // If metadata already loaded, set immediately; otherwise wait
            if (bg.readyState >= 1) {
                setTimeAndMaybePlay();
            } else {
                bg.addEventListener('loadedmetadata', setTimeAndMaybePlay);
            }
        } else {
            // If no stored time but play flag is set, attempt immediate play
            if (isPlay) {
                bg.play().then(() => { mwIsPlaying = true; }).catch(() => {});
            }
        }
        // if there is a stored track index, try to set the audio src to that track
        // handled above
    } catch (e) {}
}

// Save position periodically
setInterval(mwSavePlaybackPosition, 1000);
// Save on page unload to capture latest position
window.addEventListener('beforeunload', mwSavePlaybackPosition);

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    try { mwInitializeVolumeWidget(); mwRestorePlaybackPosition(); } catch (e) { console.warn('music-widget init error', e); }
});
