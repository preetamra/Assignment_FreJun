import { createAudioPlayer } from 'expo-audio';

class AudioService {
  constructor() {
    this.players = {}; // Renamed from 'sounds' to 'players' for clarity
  }

  // Load sounds using the createAudioPlayer function
  loadSounds() {
    console.log('Loading sounds with createAudioPlayer...');
    try {
      // Create a player for each sound file
      this.players['ringtone'] = createAudioPlayer(require('../../assets/sounds/ringtone.mp3'));
      this.players['dialing'] = createAudioPlayer(require('../../assets/sounds/dialing.mp3'));
      this.players['endCall'] = createAudioPlayer(require('../../assets/sounds/end-call.mp3'));

      // Set looping for sounds that need it
      this.players['ringtone'].loop = true;
      this.players['dialing'].loop = true;

      console.log('All sounds loaded successfully using createAudioPlayer.');
    } catch (error) {
      console.error('Failed to load sounds', error);
    }
  }

  // Play a sound by key
  async playSound(key) {
    const player = this.players[key];
    if (player) {
      try {
        // As per the docs, seekTo(0) before playing to ensure it replays
        await player.seekTo(0);
        player.play();
      } catch (error) {
        console.error(`Failed to play sound: ${key}`, error);
      }
    }
  }

  // Stop a specific sound
  async stopSound(key) {
    const player = this.players[key];
    if (player) {
      try {
        // Pause playback and reset position
        player.pause();
        await player.seekTo(0);
      } catch (error) {
        console.error(`Failed to stop sound: ${key}`, error);
      }
    }
  }

  // Stop all currently playing sounds
  async stopAllSounds() {
    for (const key in this.players) {
      await this.stopSound(key);
    }
  }

  // Unload all sounds from memory using the release() method
  async unloadSounds() {
    console.log('Releasing all audio players.');
    for (const key in this.players) {
      const player = this.players[key];
      try {
        // release() is the new method for cleanup, as per the docs
        player.release();
      } catch (error) {
        console.error(`Failed to release player: ${key}`, error);
      }
    }
    this.players = {};
  }
}

// Export a singleton instance of the service
const audioService = new AudioService();
export default audioService;