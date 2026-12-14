# CIVI Technical Overview

## What CIVI does

CIVI connects an Icom IC-7300 to the LAN through a Windows PC or Raspberry Pi 4. Control the radio in a browser or use Python and LabVIEW to automate tasks such as setting a frequency and logging S-meter readings.

## Connection diagram

![A browser connects to CIVI over HTTPS, SCPI clients connect over TCP 5025, and CIVI communicates with the IC-7300 over USB CI-V.](civi-connection.svg)

- **Client to CIVI.** Browsers use HTTPS. SCPI clients use TCP port 5025. The VISA address is `TCPIP0::<host>::5025::SOCKET`, where `<host>` is the CIVI computer's hostname or IP address.
- **CIVI to IC-7300.** CIVI converts Web and SCPI operations to USB CI-V requests. A shared queue processes normal operations in submission order.
- **Local operation on Raspberry Pi.** The LAN helper configures wired networking. The local panel displays LAN status and Identify.

## Main capabilities

| Interface | Capabilities |
|---|---|
| Web UI | Control frequency and mode, view the scope, run commands, and check or recover the CI-V connection |
| SCPI / VISA | Set frequency and mode, read meters, and control memory, scans and menus |
| Python driver | Use typed APIs for settings and queries, and automate control and data collection |
| LabVIEW | Control the radio through VISA, run frequency sweeps, and save measurements to CSV |

## Where to go next

- **Start CIVI** — [Windows startup](../README.md#windows-quick-start) and [Raspberry Pi setup](PORTING_EN.md)
- **Send commands** — [SCPI and VISA](SCPI_EN.md) and the [command list](COMMANDS.md)
- **Use CIVI from an application** — [Python API](../drivers/civi-ic7300/src/civi_ic7300/REFERENCE.md) and [LabVIEW examples](../labview/CIVI/README.md)
- **Configure or recover the Pi network** — [Wired LAN settings](RPI_LAN_SETTINGS_EN.md) and [Web passwords](WEB_PASSWORD.md)

[Downloadable PDFs and documentation index](INDEX.md)
