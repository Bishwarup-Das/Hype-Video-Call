import _ from 'lodash';
import Emitter from './Emitter';

/**
 * Manage all media devices
 */
class MediaDevice extends Emitter {
  constructor() {
    super();
    this.facingMode = 'user';
  }

  /**
   * Start media devices and send stream
   */
  start() {
    const constraints = {
      video: {
        facingMode: this.facingMode,
        height: { min: 360, ideal: 720, max: 1080 }
      },
      audio: true
    };

    navigator.mediaDevices
      .getUserMedia(constraints)
      .then((stream) => {
        this.stream = stream;
        this.emit('stream', stream);
      })
      .catch((err) => {
        if (err instanceof DOMException) {
          alert('Cannot open webcam and/or microphone');
        } else {
          console.log(err);
        }
      });

    return this;
  }

  /**
   * Switch between front and back camera
   */
  switchCamera() {
    const newFacingMode = this.facingMode === 'user' ? 'environment' : 'user';
    const constraints = {
      video: {
        facingMode: newFacingMode,
        height: { min: 360, ideal: 720, max: 1080 }
      },
      audio: false
    };

    navigator.mediaDevices
      .getUserMedia(constraints)
      .then((newStream) => {
        const newTrack = newStream.getVideoTracks()[0];
        const oldTrack = this.stream.getVideoTracks()[0];
        if (oldTrack) {
          oldTrack.stop();
          this.stream.removeTrack(oldTrack);
        }
        this.stream.addTrack(newTrack);
        this.facingMode = newFacingMode;
        this.emit('switchCamera', newTrack);
      })
      .catch((err) => {
        console.log('Error switching camera:', err);
      });

    return this;
  }

  /**
   * Turn on/off a device
   * @param {'Audio' | 'Video'} type - Type of the device
   * @param {Boolean} [on] - State of the device
   */
  toggle(type, on) {
    const len = arguments.length;
    if (this.stream) {
      this.stream[`get${type}Tracks`]().forEach((track) => {
        const state = len === 2 ? on : !track.enabled;
        _.set(track, 'enabled', state);
      });
    }
    return this;
  }

  /**
   * Stop all media track of devices
   */
  stop() {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
    }
    return this;
  }
}

export default MediaDevice;
