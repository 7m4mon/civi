# Applying, confirming, and saving wired LAN settings on Raspberry Pi

This feature is available on the `codex/rpi-lxi` branch. It is disabled by default on Windows. It operates on one wired NIC managed by NetworkManager. WLAN settings and Wi-Fi credentials are unaffected.

## Manual startup

The Pi LAN settings page also uses the current Web password to read, enable, disable, and save IPv4 ping replies. This setting applies to the entire Pi. LAN RESET re-enables replies. See [operation and verification](RPI_PING.md).

Saving a blank or whitespace-only System hostname restores the factory default `civi`. An empty Description restores `CIVI <serial number>`. LAN RESET preserves the last user-assigned names. See [default values and the identification API](LXI_DEFAULTS_API.md). To use the updated behavior, restart the helper and CIVI, then reload the page.

On the Pi, open the project directory in a separate terminal and run:

```bash
sudo python3 -m civi.pi.broker --owner nom --interface eth0
```

This helper accepts wired LAN configuration requests. It opens no TCP port and exposes a Unix socket in a root-owned directory to the specified user only. Run CIVI itself as a normal user. The helper setup requires no persistent relaxation of sudo permissions or service registration.

At startup the helper verifies the intended wired profile UUID and stores it in the root-owned file `/var/lib/civi/lan-eth0.json`. It can then read the same profile even when disconnected, and a local LAN RESET can reset it to DHCP with AutoIP fallback. It rejects a different active UUID or a profile tied to another NIC. If the cable is disconnected on the first run, explicitly pass `--profile-uuid <wired-UUID>`. See the [configuration and hardware test](RPI_DISCONNECTED_RESET.md). Applying a temporary change from the Web UI still requires an active connection.

The helper writes timestamped logs to stdout. Startup logs include the CIVI version, author, PID, NIC, socket, allowed user, and current hostname and IP address. The log records setting changes, confirmation, rollback, LAN RESET, errors, and state changes. It reports uptime and request counts every 60 seconds, even while idle. Routine status reads are suppressed unless `--verbose` is set. Request bodies, passwords, and confirmation tokens are excluded from the log.

Add the following to CIVI's `config.toml`:

```toml
[pi_network]
enabled = true
socket = "/run/civi-lan/control.sock"
```

Start CIVI manually as a normal user. On `/network`, open **Pi wired LAN configuration**.

1. Enter the administrator password and select **Read wired LAN** to load the current settings.
2. Enter static IPv4 settings or select DHCP with AutoIP fallback, then select **Preview**.
3. Select **Apply temporarily**. The saved profile on disk is unchanged at this stage.
4. Open the HTTPS page at the new wired IPv4 address. Enter the password, select **Read wired LAN**, then select **Confirm and save**.
5. NetworkManager restores the previous settings after 90 seconds if confirmation is missing. Select **Restore previous settings** to roll back immediately.

Confirmation requires a Web request addressed to the new wired IPv4. The Web UI reached through WLAN can apply or roll back settings. Use a certificate valid for the new IP address. CIVI does not automatically reissue a user-provided certificate.

## Rollback method and limits

CIVI uses NetworkManager's `CheckpointCreate` to checkpoint only the target NIC and set the confirmation deadline. It then uses `nmcli device modify` to apply the temporary settings to the running device. NetworkManager handles timeout rollback, so the deadline remains in effect if the Web connection closes or CIVI exits. The saved connection profile stays unchanged until confirmation. During the trial, the saved values and `active_ipv4` can differ.

On the Pi, modifying a Netplan-managed profile with `connection modify --temporary` and then saving it caused the profile to be treated as deleted. The helper applies the trial to the device and saves to the profile only on confirmation. Before releasing the checkpoint, it verifies that the profile and wired address are still in place.

After rollback, the helper reads back the saved settings and current IPv4 address. It reports `recovery_required` if the values do not match, even when the checkpoint has already disappeared. NetworkManager or OS failure and physical disconnection can prevent recovery.

### Changing and saving the hostname

**Read wired LAN** also loads the current hostname. In **System hostname**, enter a single name of 1–63 letters, digits, or hyphens such as `civi-pi`, then select **Save hostname**. Uppercase letters are converted to lowercase. A blank field restores the default. `localhost`, all-numeric names, and names with a domain suffix are rejected.

The helper uses `nmcli general hostname` to change the Pi's persistent hostname immediately. This operation has its own save step, independent of the 90-second IPv4 trial. It is rejected while an IP change is awaiting confirmation or CIVI is performing a transmit operation. After saving, the helper reads back the hostname and verifies that the wired profile and active IPv4 are unchanged. On failure, it attempts to restore the previous name and reports explicitly if restoration cannot be confirmed. OS shutdown or forced process termination can prevent hostname restoration.

When the Pi feature is enabled, Avahi manages the mDNS advertisements. The CIVI SRV target follows the name Avahi acquires, for example `civi-pi.local.` or `civi-pi-2.local.` after a conflict. The requested system hostname and the acquired mDNS name are displayed and stored separately. The Windows version uses zeroconf. DHCP server DNS records and existing HTTPS certificates are outside the scope of this operation. See [name conflict handling and persistence](DISCOVERY_NAMES.md).

Apply settings while the LAN helper and CIVI are running. Use the keyboard and screen attached to the Pi to run [local LAN RESET](RPI_LAN_RESET.md). See [the Pi panel guide](RPI_PANEL.md) for the local display and Identify operation.

Stop the helper with Ctrl+C. If a change is awaiting confirmation, the helper attempts rollback. If an abnormal exit leaves a socket behind, verify that the helper has stopped before removing that socket as an administrator and restarting. Startup remains manual.

## Implementation references

- [NetworkManager checkpoint API](https://networkmanager.dev/docs/api/latest/gdbus-org.freedesktop.NetworkManager.html)
- [nmcli temporary profile changes](https://networkmanager.dev/docs/api/latest/nmcli.html)

## Detecting conflicts on an active IP address

The helper monitors ARP on the wired NIC and disconnects it if a different MAC address claims the IP in use. CIVI keeps the fault status and also treats loss of monitoring as a fault. Manually restart CIVI and the helper to apply this update. See [behavior, recovery, and isolated test results](RPI_CONFLICT.md).

## AutoIP reply routing

The helper maintains a route that sends replies sourced from the wired NIC's current AutoIP address directly to the wired peer. It leaves ordinary WLAN routes in place. When the AutoIP address disappears, the helper removes the additional routes it owns. A monitoring failure is treated as a fault. See [TCP hardware testing, the reserved routing table, and scope](RPI_AUTOIP_TCP_2026-11-08.md).
