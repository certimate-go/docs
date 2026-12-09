# Source Code Installation

It is recommended for users who require secondary development or source code auditing.

---

## Prerequisites {#prerequisites}

Supported system architectures:

- linux/amd64
- linux/arm64
- linux/armv7
- darwin/amd64
- darwin/arm64
- windows/amd64
- windows/arm64
- Other architectures listed in [_Go Wiki_](https://go.dev/wiki/MinimumRequirements) are primarily​​ supported, but not tested.

Required runtimes:

- Go 1.27.4+
- Node.js 24+
- npm 11.10.0+

---

## Clone {#clone}

```bash
git clone --branch next https://github.com/certimate-go/certimate.git
cd certimate
```

---

## Build {#build}

```bash
make local.run
```

---

## Run {#run}

Please refer to _[Getting Started / Installation / Binary Installation / Run](./binary.md#run)_ section.
