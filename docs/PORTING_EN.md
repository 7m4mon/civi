# Installing CIVI on Raspberry Pi

This setup uses a Raspberry Pi 4, 64-bit Raspberry Pi OS, wired LAN, and a USB connection to an IC-7300.

1. Copy the source to the Pi and create a virtual environment with Python 3.11 or later.
2. Install CIVI with `python -m pip install -e '.[pi]'`.
3. Copy `config.pi.example.toml` to `config.toml`. Set the serial device to a stable path under `/dev/serial/by-id/` and make sure the user belongs to the `dialout` group.
4. Follow [HTTPS setup](RPI_HTTPS.md) to prepare the certificate and permission to bind to port 443.
5. Follow [Desktop startup](RPI_DESKTOP.md) and run `bash desktop.sh --install` to add the desktop icon.

Start CIVI manually from the desktop icon. It opens the gateway, LAN helper, and local panel. Enter the Linux sudo password in the helper terminal if prompted. Keep the panel visible on the Pi display.

- [Example configuration](../config.pi.example.toml)
- [LAN settings](RPI_LAN_SETTINGS_EN.md)
- [Web password](WEB_PASSWORD.md)
- [Implementation and test results](IMPLEMENTATION_AND_TEST_RESULTS.md)
