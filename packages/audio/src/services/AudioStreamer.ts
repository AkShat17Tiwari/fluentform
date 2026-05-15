export class AudioStreamer {
  private socket: WebSocket | null = null;
  private offlineBuffer: Blob[] = [];

  constructor(private readonly wsUrl: string) {}

  connect(token: string) {
    this.socket = new WebSocket(`${this.wsUrl}?token=${token}`);
    
    this.socket.onopen = () => {
      // Flush offline buffer
      if (this.offlineBuffer.length > 0) {
        this.offlineBuffer.forEach(blob => this.sendChunk(blob));
        this.offlineBuffer = [];
      }
    };
  }

  sendChunk(chunk: Blob) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(chunk);
    } else {
      // Offline buffering
      this.offlineBuffer.push(chunk);
    }
  }

  close() {
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
  }
}
