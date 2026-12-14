# Compliance status — client 0.13.1

## Compliance Category

**Project release candidate with recorded IVI verification.** The verification targets IVI Generation 2026, Driver Core 1.0 and Driver Python 1.0. The IVI registry status is pending. The [R-04 assessment](https://github.com/7m4mon/civi/blob/main/docs/IVI_R04_FINAL_2026-12-12.md) records the evidence and the remaining requirements.

## Driver Identification

- **Driver Version:** 0.13.1, first project distribution candidate.
- **Driver Vendor:** 7M4MON (nomulabo identity proposal: NAMING.md).
- **Driver Bitness:** 64-bit Python process.
- **Source Code:** Included; build and distribution instructions are in Introduction.md and project metadata.
- **Identifier:** CiviIc7300; distribution/import: civi-ic7300 / civi_ic7300.

## Hardware Information

- **Instrument Manufacturer:** CIVI Project.
- **Supported Instrument Models:** CIVI/IC-7300.
- **Supported Bus Interfaces:** IPv4/hostname TCP SOCKET, LF ASCII, default 5025.

The gateway controls the USB CI-V radio. Gateway identity and physical Icom identity are separate.

## Software Prerequisites

- **Supported Operating Systems:** Windows 11 (25H2), x64. The Raspberry Pi runs the gateway.
- **Driver Dependencies:** Python 3.11 or later, standard library only. Runtime minimum is Python 3.11. The reported tests used CPython 3.14.5 x64.
- Build frontend: setuptools>=68 and `build`. VISA and IVI Shared Components are not used.

## Unit Testing

### Test Setup

| Item | Recorded environment |
|---|---|
| Setup ID | `CIVI-R04-WIN11-X64-MAIN142-20261212` |
| Instrument Model (Firmware Version) | CIVI/IC-7300 gateway 0.1.0 and Icom IC-7300M MAIN 1.42 |
| Bus Interface | Windows TCP SOCKET over wired Ethernet to the Raspberry Pi 4, then USB CI-V to the radio |
| Operating System | Windows 11 25H2 x64. Main campaign 26200.10248. Supplemental API checks 26200.10251. |
| Driver Bitness | 64-bit CPython 3.14.5 |
| Simulation | Independent logical simulator and loopback TCP gateway MockBackend |

The fixed 0.13.1 candidate passed 923 local and mock regression tests, 431 simulation entry-point checks, and 96 concurrent read checks on the instrument. The physical campaign verified all 216 menu entries, including 214 setting round trips, one read-only entry, and one controlled USB reconfiguration with on-device confirmation. The [physical test record](https://github.com/7m4mon/civi/blob/main/docs/IVI_R04_ROUNDTRIP_2026-12-12.md) covers receiver settings, stored records, external signals, and restoration. The assessment records the evidence available for each API direction and requirement.

The [supplemental API assessment](https://github.com/7m4mon/civi/blob/main/docs/IVI_R04_API_DIRECTIONS_2026-12-13.md)
records the 286 direction-by-direction decisions, boundary tests and restoration.
The [public API reference](REFERENCE.md) provides an individual entry for each
of the 352 reviewed APIs, including constructors and returned fields. Each
entry gives the signature or field type, use and access, with direct SCPI
commands for instrument I/O and links to applicable limits and error handling.

## Driver Installation Testing

- **Operating System:** Windows 11 (25H2), x64, with CPython 3.14.5 x64. On 2026-12-13, tested builds 26200.10248 and 26200.10251 were within six months of the current 25H2 update, build 26200.10253. [Microsoft release history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information#version-25h2-os-build-26200)
- Clean wheel installation, packaged help and type-marker checks, and all 17 runnable Python examples passed. Fourteen examples ran in simulation and three ran against the instrument, with the original settings restored.

## Driver Buildability

- **Operating System:** Windows 11 (25H2), CPython 3.14.5 x64.
- Source→sdist→wheel and clean installation succeeded. Rebuild instructions: Introduction.md.

## Driver Test Failures

- **Known Issues:** The 923-test automated regression run had no failures or skips. The physical test record preserves retries and condition-dependent results. API.md documents mode and firmware conditions and hardware quantization.
- **Link changes and power recovery:** Reinitializing the active USB serial function or powering the radio back on can interrupt CI-V. A `DeviceError -365` reports that the reply did not confirm completion. See the [USB setting procedure](API.md#usb-serial-function-and-recovery) and [power-on recovery](OPERATIONS.md#power-on-and-link-recovery) for physical verification, CI-V recovery and a fresh client check.
- **Mode and band limits on MAIN 1.42:** See the [receiver and scope limits](API.md#ic-7300m-receiver-and-scope-limits) and [user-band write limits](BANDS.md#ic-7300m-user-band-write-limits) for accepted code ranges, radio NAK cases and the distinction between protocol encoding and on-device acceptance.
- **Tuner stop on MAIN 1.42:** The tested radio stopped tuning and returned to RX, with a NAK on the gateway's follow-up PTT OFF in some cases. OPERATIONS.md describes `DeviceError -200`, which session receives the error and how to verify the resulting state.

## Additional Compliance Information

[The completion plan](https://github.com/7m4mon/civi/blob/main/docs/IVI_6_1_COMPLETION_2026-11-12.md) records the verification criteria. The fixed R-04 binary and source hashes appear in the assessment, so the reported tests can be traced through later documentation and packaging updates.
