# AI Stack Options

Yes—AI apps can be built with SensorFlow (IoT/edge), PyTorch, or Apple ML (Core ML). Best fit depends on device and latency needs:
- PyTorch: training + server inference
- Core ML: on-device iOS/macOS
- SensorFlow: hardware/edge pipeline

Hybrid approach: train in PyTorch → convert to Core ML for on-device inference.
