import { useState, useRef, useCallback } from 'react';
import { AudioProcessor } from '../services/AudioProcessor';
import { AudioStreamer } from '../services/AudioStreamer';

interface UseAudioRecorderProps {
  wsUrl?: string;
  token?: string;
  chunkDurationMs?: number;
}

export function useAudioRecorder({ wsUrl, token, chunkDurationMs = 250 }: UseAudioRecorderProps = {}) {
  const [isRecording, setIsRecording] = useState(false);
  const [volume, setVolume] = useState(0);
  const [isSilent, setIsSilent] = useState(true);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<AudioProcessor | null>(null);
  const streamerRef = useRef<AudioStreamer | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        }
      });
      streamRef.current = stream;

      // Setup Processor
      processorRef.current = new AudioProcessor(10);
      processorRef.current.initialize(stream);

      // Setup Streamer if configured
      if (wsUrl && token) {
        streamerRef.current = new AudioStreamer(wsUrl);
        streamerRef.current.connect(token);
      }

      // Setup Recorder
      const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0 && streamerRef.current) {
          streamerRef.current.sendChunk(e.data);
        }
      };

      recorder.start(chunkDurationMs);
      setIsRecording(true);

      // Process loop for UI
      const loop = () => {
        if (processorRef.current) {
          setVolume(processorRef.current.getVolume());
          setIsSilent(processorRef.current.isSilent());
        }
        animationFrameRef.current = requestAnimationFrame(loop);
      };
      loop();

    } catch (err) {
      console.error('Microphone access denied or error occurred:', err);
    }
  }, [wsUrl, token, chunkDurationMs]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (processorRef.current) {
      processorRef.current.close();
    }
    if (streamerRef.current) {
      streamerRef.current.close();
    }
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    setIsRecording(false);
    setVolume(0);
    setIsSilent(true);
  }, []);

  return {
    isRecording,
    volume,
    isSilent,
    startRecording,
    stopRecording,
    getWaveform: () => processorRef.current?.getWaveformData() || []
  };
}
