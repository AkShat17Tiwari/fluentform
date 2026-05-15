export class AudioProcessor {
  private context: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private dataArray: Uint8Array | null = null;
  private silenceThreshold: number;

  constructor(silenceThreshold = 5) {
    this.silenceThreshold = silenceThreshold;
  }

  initialize(stream: MediaStream) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    this.context = new AudioContextClass();
    
    // Create Analyser
    this.analyser = this.context.createAnalyser();
    this.analyser.fftSize = 256;
    
    // Create MediaStreamSource
    const source = this.context.createMediaStreamSource(stream);
    
    // Basic Noise Suppression / Highpass filter
    const filter = this.context.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 80; // filter out low rumble

    source.connect(filter);
    filter.connect(this.analyser);
    
    this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
  }

  getWaveformData(): number[] {
    if (!this.analyser || !this.dataArray) return [];
    this.analyser.getByteTimeDomainData(this.dataArray);
    return Array.from(this.dataArray).map(v => (v / 128.0) - 1.0);
  }

  getVolume(): number {
    if (!this.analyser || !this.dataArray) return 0;
    this.analyser.getByteFrequencyData(this.dataArray);
    const sum = this.dataArray.reduce((acc, val) => acc + val, 0);
    return sum / this.dataArray.length;
  }

  isSilent(): boolean {
    return this.getVolume() < this.silenceThreshold;
  }

  close() {
    if (this.context && this.context.state !== 'closed') {
      this.context.close();
    }
  }
}
