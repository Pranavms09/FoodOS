# ADR 0001: Use Flutter for Mobile Applications

## Status
Accepted

## Context
FoodOS requires cross-platform mobile apps for both Vendor Kitchen Display Systems (KDS) / Counter Terminals and Customer Ordering / Digital Token interfaces. Key requirements include:
- High performance across low-end Android smartphones commonly used by street vendors and tea stalls.
- Consistent UI rendering without platform-specific webview quirks.
- Single codebase targeting both Android and iOS devices to minimize development overhead.
- Offline-first capabilities and reliable local state cache during transient connectivity drops.

## Decision
We choose **Flutter** as the primary cross-platform framework for all mobile client applications within the `apps/mobile-app` directory.

## Consequences

### Positive
- **Unified Codebase:** 85%+ code sharing between Vendor and Customer mobile modules.
- **60/120 FPS Rendering:** Skia / Impeller engine ensures smooth animations even on low-cost hardware.
- **Hardware Integration:** Native plugins for thermal printer connectivity (Bluetooth/USB) and QR scanning.

### Negative
- **App Bundle Size:** Slightly larger initial APK/IPA footprint compared to native implementations.
- **Dart Ecosystem:** Specialized talent pool required for Dart/Flutter development.

## Engineering Notes & TODOs
- [ ] Establish shared state management pattern using BLOC / Riverpod.
- [ ] Implement local SQLite caching via Isar/Hive for offline token fallback.
- [ ] Benchmark thermal receipt printing latency over Bluetooth LE.
