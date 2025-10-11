import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import audioService from '../../services/audioService';
import { addCallLog } from './callLogSlice'; // Import action from callLogSlice

const initialState = {
  isActive: false,
  isIncoming: false,
  callData: null,
  status: 'Ended',
  isMuted: false,
  isSpeakerOn: false,
  callDuration: 0,
};

/**
 * THUNK ACTION: Ends a call, creates a log entry, and resets the state.
 */
export const endCallAndLog = createAsyncThunk(
  'call/endCallAndLog',
  async (_, { dispatch, getState }) => {
    const { call } = getState();

    audioService.stopAllSounds();
    audioService.playSound('endCall');

    // Only create a log if there's valid call data
    if (call.callData) {
      const logEntry = {
        id: new Date().toISOString() + Math.random(), // Unique ID
        name: call.callData.name,
        number: call.callData.number,
        // Determine if the call was incoming, outgoing, or missed
        type: call.isIncoming
          ? call.status === 'Ongoing'
            ? 'incoming'
            : 'missed'
          : 'outgoing',
        timestamp: new Date().toISOString(),
        duration: call.callDuration,
      };
      // Dispatch the action to the callLogSlice to add the new log
      dispatch(addCallLog(logEntry));
    }

    // This thunk doesn't need to return a payload,
    // the state reset will be handled in extraReducers.
  }
);

const callSlice = createSlice({
  name: 'call',
  initialState,
  reducers: {
    startOutboundCall(state, action) {
      audioService.playSound('dialing');
      state.isActive = true;
      state.isIncoming = false;
      state.callData = action.payload;
      state.status = 'Connecting';
      state.callDuration = 0;
      state.isMuted = false;
      state.isSpeakerOn = false;
    },
    startInboundCall(state, action) {
      audioService.playSound('ringtone');
      state.isActive = true;
      state.isIncoming = true;
      state.callData = action.payload;
      state.status = 'Incoming';
    },
    acceptCall(state) {
      audioService.stopAllSounds();
      state.isIncoming = false;
      state.status = 'Ongoing';
      state.callDuration = 0;
    },
    setCallStatus(state, action) {
      state.status = action.payload;
      if (action.payload === 'Ongoing') {
        audioService.stopSound('dialing');
      }
    },
    toggleMute(state) {
      state.isMuted = !state.isMuted;
    },
    toggleSpeaker(state) {
      state.isSpeakerOn = !state.isSpeakerOn;
    },
    setCallDuration(state, action) {
      state.callDuration = action.payload;
    },
  },
  extraReducers: (builder) => {
    // When the endCallAndLog thunk is fulfilled, reset the call state.
    builder.addCase(endCallAndLog.fulfilled, (state) => {
      // We don't use Object.assign(state, initialState) anymore
      // because we want to keep callData briefly for the logging logic.
      state.isActive = false;
      state.isIncoming = false;
      state.status = 'Ended';
      state.isMuted = false;
      state.isSpeakerOn = false;
      // Note: callData and callDuration are not reset here,
      // they get overwritten by the next startOutboundCall.
    });
  },
});

export const {
  startOutboundCall,
  startInboundCall,
  acceptCall,
  setCallStatus,
  toggleMute,
  toggleSpeaker,
  setCallDuration,
} = callSlice.actions;

export default callSlice.reducer;