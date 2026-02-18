import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import { faPhone, faVideo } from '@fortawesome/free-solid-svg-icons';
import ActionButton from './ActionButton';
import ringtone from '../assets/audio/Ringtone_1.mp3';

function CallModal({ status, callFrom, startCall, rejectCall }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (status === 'active') {
      const audio = new Audio(ringtone);
      audio.loop = true;
      audio.play().catch(() => {});
      audioRef.current = audio;
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
    };
  }, [status]);

  const acceptWithVideo = (video) => {
    const config = { audio: true, video };
    return () => startCall(false, callFrom, config);
  };

  return (
    <div className={classnames('call-modal', status)}>
      <p>
        <span className="caller">{`${callFrom} is calling`}</span>
      </p>
      <ActionButton
        icon={faVideo}
        onClick={acceptWithVideo(true)}
      />
      <ActionButton
        icon={faPhone}
        onClick={acceptWithVideo(false)}
      />
      <ActionButton
        className="hangup"
        icon={faPhone}
        onClick={rejectCall}
      />
    </div>
  );
}

CallModal.propTypes = {
  status: PropTypes.string.isRequired,
  callFrom: PropTypes.string.isRequired,
  startCall: PropTypes.func.isRequired,
  rejectCall: PropTypes.func.isRequired
};

export default CallModal;
