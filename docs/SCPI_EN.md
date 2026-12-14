# CIVI SCPI 0.1

`RAD:RESET` restores the [CIVI-defined baseline receive state](RECEIVE_RESET.md).
The radio's Partial Reset and LAN RESET are separate operations. This command takes no argument and has no query form.
Send `RAD:RESET;SYST:ERR?` to check for errors after completion.

Connect using TCP port 5025 with ASCII and LF line endings. CRLF is also accepted. The limits are 4096 bytes per line, 32 lines waiting for input processing, and 128 entries in the shared queue. Set commands produce no normal response. An input line containing one or more queries produces one LF-terminated response line, with the individual responses joined by `;`.

Command headers are case-insensitive. At each level, use the short form shown in uppercase in the table below or the full form. Partial spellings between those forms are rejected. A single-level header after `;` inherits the preceding parent. A leading `:` or an explicitly specified multi-level header starts at the root. Common commands leave the parent unchanged. For example, `SENS:FREQ 7.1MHz;FREQ?;:RAD:MODE USB;MODE?;*OPC?`.

| Command | Value / response | Notes |
|---|---|---|
| `*IDN?` | `CIVI Project,CIVI/IC-7300,CIVI-0001,0.1.0` | Identifies CIVI and the attached radio as verified by the CI-V model ID. The final field is the CIVI version. |
| `*CLS` | No response | Clears the client's errors. A quarantined radio link remains quarantined. |
| `*OPC?` | `1` | Waits for earlier normal operations in the queue to finish. Set operations wait for acknowledgement. |
| `SYSTem:ERRor?` | `0,"No error"`, etc. | Per-client FIFO, up to 32 entries. Reads and removes one entry. |
| `SENSe:FREQuency <value>` / `?` | Integer Hz / integer Hz | Hz is optional. kHz, MHz, decimal and exponential notation are accepted. Values have a resolution of 1 Hz after conversion. |
| `RADio:MODE <value>` / `?` | LSB, USB, AM, CW, RTTY, FM, CW-R, RTTY-R | CIVI-specific. Uses CI-V command `06` to select the default filter. DATA state is outside the scope of this basic command. |
| `READ:SMETer?` | Integer from 0 to 255 | CIVI-specific. Returns uncalibrated raw units with no dBm conversion. |
| `RADio:PTT <ON\|OFF>` / `?` | ON / OFF | CIVI-specific. ON requires explicit permission in the configuration. |
| `RADio:FIRMware?` | `Unknown` or the configured value | CIVI-specific, query only. Reports the radio firmware version entered manually. |

On the first `*IDN?` or after the identification cache is invalidated, CIVI sends CI-V query `19 00` through the shared queue and checks the resulting model ID against the profile's `model_id`. The IC-7300 profile maps 94h to the IC-7300. The configurable CI-V address and the model ID are independent. The simulator also supplies a simulated model ID.

If the radio is disconnected, a request times out, or the model ID is unknown, CIVI returns a response such as `CIVI Project,CIVI/Unknown,CIVI-0001,0.1.0`. Communication errors also go in the error queue. CIVI continues to respond with its own identification. Connection faults, changes to connection settings, and explicit recovery invalidate the identification cache. The Web UI displays the identified radio and the selected radio profile separately.

To report the radio firmware version, confirm it on the radio, set a top-level value such as `radio_firmware = "1.42"` in `config.toml` before `[serial]`, and restart CIVI. An empty or missing value is reported as `Unknown`. The Web UI labels a configured value `manually configured`. The fourth field of `*IDN?` always reports the CIVI version.

CIVI does not implement `*RST`, the non-query form `*OPC`, status registers, SRQ, or binary blocks. `*CLS` does not operate unimplemented registers.

## Extended commands

The [complete command list](COMMANDS.md) contains 339 extension definitions and examples. Function-specific commands, the 216 `RAD:MENU:nnnn` items, and memory and scope commands use the same queue. Existing basic commands remain available. Separate compound parameters with commas. Put selectors required by a query after the `?`. A semicolon inside a quoted string is part of the string. There is no command for sending arbitrary raw CI-V frames.

`RAD:SCOPE:WAVE?` is a CIVI extension that returns the latest complete sweep as JSON. If no fresh sweep is available, it returns `ERROR` and queues -230. Its response is distinct from a scalar reading or a raw dBm value.

A failed query returns the CIVI-specific response `ERROR` and records details in the error queue. Failed set commands have no normal response. Use `SYST:ERR?` to check them. `*OPC? = 1` indicates processing is complete. Check the error queue after a set command to determine whether it succeeded. When a client disconnects, its pending operations are discarded.

| Code | Meaning |
|---|---|
| -102 / -104 | Syntax error / data type error |
| -108 / -109 | Unneeded / missing parameter |
| -113 | Undefined header, such as unsupported `*RST` |
| -200 | Execution error, such as NAK or a PTT ownership conflict |
| -203 | Transmission start prohibited |
| -221 | Settings conflict, such as unmet USB or baud-rate requirements for the scope |
| -222 / -224 | Out-of-range value / illegal parameter value |
| -241 | Feature unsupported by the profile |
| -230 | No new complete scope sweep |
| -310 | Invalid CI-V reply or internal error |
| -350 | Queue limit reached |
| -365 | CI-V timeout, USB fault, or quarantined connection |

All clients can see a USB fault through the connection status. Details of an operation failure appear in the initiating client's error queue and the Web log. Idle polling failures are recorded in the Web log and connection status.

## VISA connection example

Install PyVISA and pyvisa-py separately and use a raw SOCKET resource. VXI-11 and HiSLIP `INSTR` sessions are unsupported.

```python
import pyvisa

rm = pyvisa.ResourceManager('@py')
with rm.open_resource('TCPIP0::127.0.0.1::5025::SOCKET') as radio:
    radio.read_termination = '\n'
    radio.write_termination = '\n'
    radio.timeout = 10000
    print(radio.query('*IDN?'))
    radio.write('SENS:FREQ 7.1 MHz')
    print(radio.query('*OPC?'))
    print(radio.query('SYST:ERR?'))
    print(radio.query('SENS:FREQ?'))
    print(radio.query('RAD:MODE?'))
    print(radio.query('READ:SMET?'))
```

For LAN access, replace `127.0.0.1` with the address of the computer running CIVI. Use `write()` for set commands. Calling `query()` on a set command times out because it produces no normal response.

The Web S-meter displays an estimated S reading and the raw value, using the approximation table for the IC-7300 profile. It interpolates linearly, rounds values up to S9 to the nearest S-unit, and rounds values above S9 to the nearest dB. Raw values above 241 exceed the table range and display as “S9+64 dB or higher” without extrapolation. The estimate uses the [Hamlib IC-7300 empirical table](https://github.com/Hamlib/Hamlib/blob/master/rigs/icom/ic7300.c#L54-L66). It applies no preamp or attenuator correction and does not convert to dBm. `READ:SMET?` continues to return the raw integer.

The radio may round raw settings to its internal increments. For example, PBT may read back 159 after setting 160, and NR may read back 72 after setting 73. ACK indicates acceptance. Query the value when an exact readback matters. See the [hardware test record](HARDWARE_2026-10-17.md) for the test conditions and results.

On 2026-10-18, basic queries were tested on an IC-7300 connected through COM25 using PyVISA 1.16.2 and pyvisa-py 0.8.1 with an `@py` raw SOCKET at `localhost:5025`. See the [end-to-end test record](TCP_VALIDATION_2026-10-18.md) for the scope of testing, including concurrent TCP and HTTPS operations on hardware. Quoted response strings such as error messages can contain semicolons. When parsing compound query responses, account for quotes or send `SYST:ERR?` as a separate query.

## Python client coverage

The [coverage matrix](PYTHON_SCPI_AUDIT.md) lists 11 basic and dedicated command groups, 339 extension definitions, short and full aliases, and unsupported forms with their reasons. The matrix documents client coverage.

## Unprogrammed user transmit-band slots

`RAD:TXBAND:USER? <index>` returns `FF` for an unprogrammed slot, observed on
IC-7300 MAIN 1.42. Programmed slots return the validated eleven-byte hexadecimal
band-edge record. The advertised user-slot count includes empty slots.
`FF` is a read result only; it is not accepted as a write/delete command.

## Empty displayed memory

When the radio reports `03 FF` / `04 FF` for an empty displayed memory,
`SENS:FREQ?` / `RAD:MODE?` return `ERROR` and queue a -230 no-operating-value
error. The connection remains active; background polling continues and values
resume automatically after returning to a programmed memory or VFO. No zero-Hz
or previous frequency/mode is substituted. Web displays `Not set (empty memory)`.
