# Public API reference (client 0.13.1)

43 public/returned types; 311 member/field entries.

Generated signatures/types/access and explicit SCPI contracts are indexed below. Linked guides
supply argument ranges, units, detailed behavior and examples. New unclassified exports or
members fail generation. EVIDENCE.md summarizes completed verification results.

Scope: driver-defined public members and selected collection/context protocols. Standard
Python exception/string/Enum inherited APIs are not duplicated here.

## Common contracts and exceptions

- Invalid types/values: TypeError/ValueError before I/O where validated; detailed guide lists constraints.
- DeviceError: errors read from this client queue when checks are ON or explicitly requested.
- QueryError: gateway ERROR sentinel, with the queue preserved when not automatically inspected.
- ProtocolError: invalid framing/replies; transport failures use OSError/TimeoutError/ConnectionError.
- RuntimeError: closed-session I/O or a simulation-only permission method used on a real connection.
- AttributeError: attempting a read-only assignment; NotImplementedError: unsupported simulator/raw features.
- STATUS.md governs checks. Setters normally append *OPC?; ON/checked() may add SYST:ERR? queries.
- Local metadata/view construction does not send SCPI. Closing TCP may trigger gateway stop attempts.
- Pure record conversions/constructors return the documented value/record, without instrument I/O.
- Collection constructors take an owning driver; applications normally obtain views through root references.
- Abstract IviUtility/IviDirectIo types describe contracts and cannot be instantiated directly.

## Development environments

Python >=3.11 is required. Current execution/build/type evidence is Windows 11 (25H2),
CPython 3.14.5 x64. Interactive shells, scripts and IDEs use the same Python API; no IDE plugin
is required. The recorded development environment is listed in COMPLIANCE.md.

## CiviIc7300

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-civiic7300-constructor"></a>

Constructor: `CiviIc7300(resource_name: str, id_query: bool = True, reset: bool = False, options: DriverOptions | dict[str, bool] | str | None = None, *, timeout_ms: int = 5000) -> None`.

Open a TCP SOCKET session or an offline simulation. resource_name is a supported TCPIP resource; id_query and reset are Booleans, options set simulation and status checking, and timeout_ms is a positive integer in milliseconds. Identification uses *IDN?; reset=True may issue RAD:RESET.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-civiic7300-enter"></a>`__enter__(self) -> Self` | method | None (local operation) | Return this open session for use inside a with block. |
| <a name="api-civiic7300-exit"></a>`__exit__(self, *exc: object) -> None` | method | None (local operation) | Close the session on block exit, including when exc describes a raised exception. Exceptions propagate. |
| <a name="api-civiic7300-band-stacks"></a>`band_stacks getter(self) -> BandStackCollection` | read-only | None (local operation) | Return the session’s band-stack view. |
| <a name="api-civiic7300-bands"></a>`bands getter(self) -> Bands` | read-only | None (local operation) | Return the session’s factory and user band-edge view. |
| <a name="api-civiic7300-checked"></a>`checked(self) -> ContextManager[CiviIc7300]` | method | None (local operation) | Enable typed status checks within a serialized context and restore the previous policy on exit. |
| <a name="api-civiic7300-close"></a>`close(self) -> None` | method | None (local operation) | Close the TCP session or simulation. Repeated close calls are allowed. |
| <a name="api-civiic7300-gains"></a>`gains getter(self) -> Gains` | read-only | None (local operation) | Return the session’s gain and raw-level view. |
| <a name="api-civiic7300-ivi-direct-io"></a>`ivi_direct_io getter(self) -> DirectIo` | read-only | None (local operation) | Return the session’s raw Direct I/O view. |
| <a name="api-civiic7300-ivi-utility"></a>`ivi_utility getter(self) -> Utility` | read-only | None (local operation) | Return the session’s identity, error queue and reset view. |
| <a name="api-civiic7300-keyers"></a>`keyers getter(self) -> KeyerCollection` | read-only | None (local operation) | Return the session’s keyer-memory view. |
| <a name="api-civiic7300-memories"></a>`memories getter(self) -> MemoryCollection` | read-only | None (local operation) | Return the session’s addressed channel and working-memory view. |
| <a name="api-civiic7300-menus"></a>`menus getter(self) -> MenuCollection` | read-only | None (local operation) | Return the session’s typed menu view. |
| <a name="api-civiic7300-meters"></a>`meters getter(self) -> Meters` | read-only | None (local operation) | Return the session’s raw meter view. |
| <a name="api-civiic7300-operations"></a>`operations getter(self) -> RadioOperations` | read-only | None (local operation) | Return the session’s guarded radio action view. |
| <a name="api-civiic7300-query"></a>`query(self, command: str) -> str` | method | caller-supplied ASCII program | Atomically send one program and read one response; raw status remains explicit. |
| <a name="api-civiic7300-radio"></a>`radio getter(self) -> Radio` | read-only | None (local operation) | Return the session’s selected receiver view. |
| <a name="api-civiic7300-scan"></a>`scan getter(self) -> ScanControl` | read-only | None (local operation) | Return the session’s scan control view. |
| <a name="api-civiic7300-scope"></a>`scope getter(self) -> Scope` | read-only | None (local operation) | Return the session’s spectrum scope view. |
| <a name="api-civiic7300-vfos"></a>`vfos getter(self) -> VfoCollection` | read-only | None (local operation) | Return the session’s VFO view. |

## Radio

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-radio-constructor"></a>

Constructor: `Radio(driver: CiviIc7300) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-radio-agc"></a>`agc: str` | read/write | RAD:AGC | RAD:AGC[?], choices: FAST, MID, SLOW |
| <a name="api-radio-agc-time-code"></a>`agc_time_code: int` | read/write | RAD:AGC:TIME | RAD:AGC:TIME[?], integer 0..13. |
| <a name="api-radio-attenuator-db"></a>`attenuator_db getter(self) -> int`<br>`attenuator_db setter(self, value: int) -> None` | read/write | RAD:ATT | Read/write 0 or 20 dB attenuator setting, not a meter. |
| <a name="api-radio-automatic-notch-enabled"></a>`automatic_notch_enabled: bool` | read/write | RAD:ANOTCH | RAD:ANOTCH[?], boolean. |
| <a name="api-radio-compressor-enabled"></a>`compressor_enabled: bool` | read/write | RAD:COMP | RAD:COMP[?], boolean. |
| <a name="api-radio-data-filter"></a>`data_filter getter(self) -> DataFilter`<br>`data_filter setter(self, value: DataFilter) -> None` | read/write | RAD:DATA | Read/write DataFilter; DATA OFF reads and writes have different filter constraints (BANDS.md). |
| <a name="api-radio-filter-shape"></a>`filter_shape: str` | read/write | RAD:FILTER:SHAPE | RAD:FILTER:SHAPE[?], choices: SHARP, SOFT [Limits and recovery](API.md#ic-7300m-receiver-and-scope-limits). |
| <a name="api-radio-filter-width-code"></a>`filter_width_code: int` | read/write | RAD:FILTER:WIDTH | RAD:FILTER:WIDTH[?], integer 0..49. [Limits and recovery](API.md#ic-7300m-receiver-and-scope-limits). |
| <a name="api-radio-firmware-revision"></a>`firmware_revision getter(self) -> str` | read-only | RAD:FIRM? | Read manual radio firmware metadata or Unknown; not CI-V auto-read. |
| <a name="api-radio-frequency-check-enabled"></a>`frequency_check_enabled: bool` | read/write | RAD:XFC | RAD:XFC[?], boolean. |
| <a name="api-radio-frequency-hz"></a>`frequency_hz getter(self) -> int`<br>`frequency_hz setter(self, value: float) -> None` | read/write | SENS:FREQ | Read/write selected operating frequency, whole Hz, 30000..60000000. |
| <a name="api-radio-ip-plus-alternate-enabled"></a>`ip_plus_alternate_enabled: bool` | read/write | RAD:IPPLUS:ALT | RAD:IPPLUS:ALT[?], boolean. |
| <a name="api-radio-ip-plus-enabled"></a>`ip_plus_enabled: bool` | read/write | RAD:IPPLUS | RAD:IPPLUS[?], boolean. |
| <a name="api-radio-lock-enabled"></a>`lock_enabled: bool` | read/write | RAD:LOCK | RAD:LOCK[?], boolean. |
| <a name="api-radio-manual-notch-enabled"></a>`manual_notch_enabled: bool` | read/write | RAD:NOTCH | RAD:NOTCH[?], boolean. |
| <a name="api-radio-mode"></a>`mode getter(self) -> str`<br>`mode setter(self, value: str) -> None` | read/write | RAD:MODE | Read/write canonical mode; use VfoMode for DATA and filter together. |
| <a name="api-radio-monitor-enabled"></a>`monitor_enabled: bool` | read/write | RAD:MONITOR | RAD:MONITOR[?], boolean. |
| <a name="api-radio-noise-blanker-enabled"></a>`noise_blanker_enabled: bool` | read/write | RAD:NB | RAD:NB[?], boolean. |
| <a name="api-radio-noise-reduction-enabled"></a>`noise_reduction_enabled: bool` | read/write | RAD:NR | RAD:NR[?], boolean. |
| <a name="api-radio-notch-width"></a>`notch_width: str` | read/write | RAD:NOTCH:WIDTH | RAD:NOTCH:WIDTH[?], choices: WIDE, MID, NARROW |
| <a name="api-radio-preamp"></a>`preamp: str` | read/write | RAD:PREAMP | RAD:PREAMP[?], choices: OFF, PRE1, PRE2 |
| <a name="api-radio-repeater-tone-hz"></a>`repeater_tone_hz: float` | read/write | RAD:TONE:FREQ | Tone frequency, 67.0..254.1 Hz in 0.1 Hz increments. |
| <a name="api-radio-rit-enabled"></a>`rit_enabled: bool` | read/write | RAD:RIT | RAD:RIT[?], boolean. |
| <a name="api-radio-rit-offset-hz"></a>`rit_offset_hz: int` | read/write | RAD:RIT:FREQ | RAD:RIT:FREQ[?], integer -9999..9999. |
| <a name="api-radio-smeter-raw"></a>`smeter_raw getter(self) -> int` | read-only | READ:SMET? | Read uncalibrated raw integer 0..255, not dBm. |
| <a name="api-radio-split-enabled"></a>`split_enabled: bool` | read/write | RAD:SPLIT | RAD:SPLIT[?], boolean. |
| <a name="api-radio-tone-enabled"></a>`tone_enabled: bool` | read/write | RAD:TONE | RAD:TONE[?], boolean. |
| <a name="api-radio-tone-squelch-enabled"></a>`tone_squelch_enabled: bool` | read/write | RAD:TSQL | RAD:TSQL[?], boolean. |
| <a name="api-radio-tone-squelch-hz"></a>`tone_squelch_hz: float` | read/write | RAD:TSQL:FREQ | Tone squelch frequency, 67.0..254.1 Hz in 0.1 Hz increments. |
| <a name="api-radio-transmitting"></a>`transmitting: bool` | read-only | RAD:PTT | RAD:PTT[?], boolean. |
| <a name="api-radio-tuning-step-code"></a>`tuning_step_code: int` | read/write | RAD:STEP | RAD:STEP[?], integer 0..8. |
| <a name="api-radio-twin-peak-filter-enabled"></a>`twin_peak_filter_enabled: bool` | read/write | RAD:TPF | RAD:TPF[?], boolean. |
| <a name="api-radio-tx-bandwidth"></a>`tx_bandwidth: str` | read/write | RAD:TXBANDWIDTH | RAD:TXBANDWIDTH[?], choices: WIDE, MID, NARROW |
| <a name="api-radio-tx-frequency-hz"></a>`tx_frequency_hz: int` | read-only | RAD:TXFREQ | RAD:TXFREQ[?], integer 30000..60000000. |
| <a name="api-radio-xit-enabled"></a>`xit_enabled: bool` | read/write | RAD:XIT | RAD:XIT[?], boolean. |

## Utility

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-utility-constructor"></a>

Constructor: `Utility(driver: CiviIc7300) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-utility-clear-status"></a>`clear_status(self) -> None` | method | *CLS | Explicitly clear this client error queue; no serial quarantine recovery. |
| <a name="api-utility-driver-vendor"></a>`driver_vendor getter(self) -> str` | read-only | None (local operation) | Return the driver supplier string 7M4MON. |
| <a name="api-utility-driver-version"></a>`driver_version getter(self) -> str` | read-only | None (local operation) | Return the installed driver version string. |
| <a name="api-utility-error-query"></a>`error_query(self) -> ErrorQueryResult \| None` | method | SYST:ERR? | Read/consume this client error queue explicitly, independently of the status option. |
| <a name="api-utility-error-query-all"></a>`error_query_all(self) -> tuple[ErrorQueryResult, ...]` | method | SYST:ERR? | Read/consume this client error queue explicitly, independently of the status option. |
| <a name="api-utility-identification"></a>`identification getter(self) -> GatewayIdentification` | read-only | *IDN? | Read gateway identity; the full record is distinct from radio firmware. |
| <a name="api-utility-instrument-manufacturer"></a>`instrument_manufacturer getter(self) -> str` | read-only | *IDN? | Read gateway identity; the full record is distinct from radio firmware. |
| <a name="api-utility-instrument-model"></a>`instrument_model getter(self) -> str` | read-only | *IDN? | Read gateway identity; the full record is distinct from radio firmware. |
| <a name="api-utility-query-instrument-status"></a>`query_instrument_status getter(self) -> bool`<br>`query_instrument_status setter(self, enabled: bool) -> None` | read/write | None (local operation) | Read or set a Boolean controlling automatic status checks on typed operations. |
| <a name="api-utility-query-instrument-status-enabled"></a>`query_instrument_status_enabled getter(self) -> bool`<br>`query_instrument_status_enabled setter(self, enabled: bool) -> None` | read/write | None (local operation) | Return the current Boolean status-check policy. |
| <a name="api-utility-raise-on-device-error"></a>`raise_on_device_error(self) -> None` | method | SYST:ERR? | Read/consume this client error queue explicitly, independently of the status option. |
| <a name="api-utility-reset"></a>`reset(self, *, timeout_ms: int = 30000) -> None` | method | RAD:RESET | Select the documented receive baseline with a reset-specific timeout; no automatic rollback. |
| <a name="api-utility-simulate"></a>`simulate getter(self) -> bool` | read-only | None (local operation) | Return the session simulation flag. Choose its value at construction. |
| <a name="api-utility-simulation-enabled"></a>`simulation_enabled getter(self) -> bool` | read-only | None (local operation) | Return True when this session uses the offline simulator. |
| <a name="api-utility-supported-instrument-models"></a>`supported_instrument_models getter(self) -> tuple[str, ...]` | read-only | None (local operation) | Return the supported gateway model names as a tuple. |
| <a name="api-utility-wait-for-complete"></a>`wait_for_complete(self) -> None` | method | *OPC? | Require completion reply 1; completion alone does not prove prior success. |

## DirectIo

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-directio-constructor"></a>

Constructor: `DirectIo(driver: CiviIc7300) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-directio-io-timeout-ms"></a>`io_timeout_ms getter(self) -> int`<br>`io_timeout_ms setter(self, timeout_ms: int) -> None` | read/write | None (local operation) | Read or set a positive integer timeout in milliseconds for this session. |
| <a name="api-directio-read-bytes"></a>`read_bytes(self) -> bytes` | method | receive pending response; no command sent | Read one LF-framed response; synchronize separate raw write/read pairs externally. |
| <a name="api-directio-read-string"></a>`read_string(self) -> str` | method | receive pending response; no command sent | Read one LF-framed response; synchronize separate raw write/read pairs externally. |
| <a name="api-directio-write-bytes"></a>`write_bytes(self, data: bytes) -> None` | method | caller-supplied ASCII program | Write one LF-framed program; raw I/O never adds status queries. |
| <a name="api-directio-write-string"></a>`write_string(self, data: str) -> None` | method | caller-supplied ASCII program | Write one LF-framed program; raw I/O never adds status queries. |

## DriverOptions

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-driveroptions-simulate"></a>`simulate` | `bool` | optional dictionary key | Optional Boolean. True selects offline simulation. Default False. |
| <a name="api-driveroptions-query-instrument-status"></a>`query_instrument_status` | `bool` | optional dictionary key | Optional Boolean. True checks the device queue around typed operations. Default False. |

## GatewayIdentification

Details/valid values: [BASIC.md](BASIC.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-gatewayidentification-constructor"></a>

Constructor: `GatewayIdentification(manufacturer: str, model: str, serial_number: str, software_revision: str) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-gatewayidentification-manufacturer"></a>`manufacturer` | `str` | read-only | Manufacturer field of the gateway *IDN? reply. |
| <a name="api-gatewayidentification-model"></a>`model` | `str` | read-only | Gateway model field of the *IDN? reply. |
| <a name="api-gatewayidentification-serial-number"></a>`serial_number` | `str` | read-only | Gateway serial-number field of the *IDN? reply. |
| <a name="api-gatewayidentification-software-revision"></a>`software_revision` | `str` | read-only | Gateway software revision from *IDN?, separate from the Icom MAIN firmware. |

## Gains

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-gains-constructor"></a>

Constructor: `Gains(driver: CiviIc7300, selector: str = '') -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. Leave selector empty for the supported instrument.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-gains-af-raw"></a>`af_raw: int` | read/write | RAD:AFGAIN | RAD:AFGAIN[?], integer 0..255. |
| <a name="api-gains-anti-vox-raw"></a>`anti_vox_raw: int` | read/write | RAD:VOX:ANTIGAIN | RAD:VOX:ANTIGAIN[?], integer 0..255. |
| <a name="api-gains-backlight-raw"></a>`backlight_raw: int` | read/write | RAD:BACKLIGHT | RAD:BACKLIGHT[?], integer 0..255. |
| <a name="api-gains-compression-raw"></a>`compression_raw: int` | read/write | RAD:COMP:LEVEL | RAD:COMP:LEVEL[?], integer 0..255. |
| <a name="api-gains-cw-delay-raw"></a>`cw_delay_raw: int` | read/write | RAD:CW:DELAY | RAD:CW:DELAY[?], integer 0..255. |
| <a name="api-gains-cw-pitch-raw"></a>`cw_pitch_raw: int` | read/write | RAD:CW:PITCH | RAD:CW:PITCH[?], integer 0..255. |
| <a name="api-gains-cw-speed-raw"></a>`cw_speed_raw: int` | read/write | RAD:CW:SPEED | RAD:CW:SPEED[?], integer 0..255. |
| <a name="api-gains-microphone-raw"></a>`microphone_raw: int` | read/write | RAD:MICGAIN | RAD:MICGAIN[?], integer 0..255. |
| <a name="api-gains-monitor-raw"></a>`monitor_raw: int` | read/write | RAD:MONITOR:LEVEL | RAD:MONITOR:LEVEL[?], integer 0..255. |
| <a name="api-gains-noise-blanker-raw"></a>`noise_blanker_raw: int` | read/write | RAD:NB:LEVEL | RAD:NB:LEVEL[?], integer 0..255. |
| <a name="api-gains-noise-reduction-raw"></a>`noise_reduction_raw: int` | read/write | RAD:NR:LEVEL | RAD:NR:LEVEL[?], integer 0..255. |
| <a name="api-gains-notch-raw"></a>`notch_raw: int` | read/write | RAD:NOTCH:LEVEL | RAD:NOTCH:LEVEL[?], integer 0..255. |
| <a name="api-gains-pbt-inner-raw"></a>`pbt_inner_raw: int` | read/write | RAD:PBT:INNER | RAD:PBT:INNER[?], integer 0..255. |
| <a name="api-gains-pbt-outer-raw"></a>`pbt_outer_raw: int` | read/write | RAD:PBT:OUTER | RAD:PBT:OUTER[?], integer 0..255. |
| <a name="api-gains-rf-power-raw"></a>`rf_power_raw: int` | read/write | RAD:POWER | RAD:POWER[?], integer 0..255. |
| <a name="api-gains-rf-raw"></a>`rf_raw: int` | read/write | RAD:RFGAIN | RAD:RFGAIN[?], integer 0..255. |
| <a name="api-gains-squelch-raw"></a>`squelch_raw: int` | read/write | RAD:SQL | RAD:SQL[?], integer 0..255. |
| <a name="api-gains-vox-raw"></a>`vox_raw: int` | read/write | RAD:VOX:GAIN | RAD:VOX:GAIN[?], integer 0..255. |

## Meters

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-meters-constructor"></a>

Constructor: `Meters(driver: CiviIc7300, selector: str = '') -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. Leave selector empty for the supported instrument.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-meters-alc-raw"></a>`alc_raw: int` | read-only | READ:ALC | READ:ALC[?], integer 0..255. |
| <a name="api-meters-all-squelches-open"></a>`all_squelches_open: bool` | read-only | READ:SQL:ALL | READ:SQL:ALL[?], boolean. |
| <a name="api-meters-compression-raw"></a>`compression_raw: int` | read-only | READ:COMP | READ:COMP[?], integer 0..255. |
| <a name="api-meters-current-raw"></a>`current_raw: int` | read-only | READ:CURRENT | READ:CURRENT[?], integer 0..255. |
| <a name="api-meters-overflow"></a>`overflow: bool` | read-only | READ:OVF | READ:OVF[?], boolean. |
| <a name="api-meters-power-raw"></a>`power_raw: int` | read-only | READ:POWER | READ:POWER[?], integer 0..255. |
| <a name="api-meters-smeter-raw"></a>`smeter_raw: int` | read-only | READ:SMET | READ:SMET[?], integer 0..255. |
| <a name="api-meters-squelch-open"></a>`squelch_open: bool` | read-only | READ:SQL | READ:SQL[?], boolean. |
| <a name="api-meters-swr-raw"></a>`swr_raw: int` | read-only | READ:SWR | READ:SWR[?], integer 0..255. |
| <a name="api-meters-voltage-raw"></a>`voltage_raw: int` | read-only | READ:VOLTAGE | READ:VOLTAGE[?], integer 0..255. |

## Scope

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-scope-constructor"></a>

Constructor: `Scope(driver: CiviIc7300) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-scope-center-mode-code"></a>`center_mode_code: int` | read/write | RAD:SCOPE:CENTER | RAD:SCOPE:CENTER[?], integer 0..2. |
| <a name="api-scope-display-code"></a>`display_code: int` | read/write | RAD:SCOPE:DISPLAY | RAD:SCOPE:DISPLAY[?], integer 0..0. |
| <a name="api-scope-dual-scope-code"></a>`dual_scope_code: int` | read/write | RAD:SCOPE:DUAL | RAD:SCOPE:DUAL[?], integer 0..0. |
| <a name="api-scope-edge-number"></a>`edge_number: int` | read/write | RAD:SCOPE:EDGE | RAD:SCOPE:EDGE[?], integer 1..4. |
| <a name="api-scope-enabled"></a>`enabled: bool` | read/write | RAD:SCOPE:ENABLE | RAD:SCOPE:ENABLE[?], boolean. |
| <a name="api-scope-hold-enabled"></a>`hold_enabled: bool` | read/write | RAD:SCOPE:HOLD | RAD:SCOPE:HOLD[?], boolean. |
| <a name="api-scope-marker-enabled"></a>`marker_enabled: bool` | read/write | RAD:SCOPE:MARKER | RAD:SCOPE:MARKER[?], boolean. |
| <a name="api-scope-mode-code"></a>`mode_code: int` | read/write | RAD:SCOPE:MODE | RAD:SCOPE:MODE[?], integer 0..3. |
| <a name="api-scope-read-fixed-edges"></a>`read_fixed_edges(self, band: int, edge: int) -> ScopeEdges` | method | RAD:SCOPE:FIXEDGE? | Return the stored ScopeEdges for band 1..13 and edge slot 1..4. |
| <a name="api-scope-read-sweep"></a>`read_sweep(self) -> ScopeSweep` | method | RAD:SCOPE:WAVE? | Return a complete ScopeSweep from the gateway without enabling streaming. |
| <a name="api-scope-reference-db"></a>`reference_db: float` | read/write | RAD:SCOPE:REFERENCE | Relative scope display reference -20..20 dB, step 0.5; not dBm. |
| <a name="api-scope-span-hz"></a>`span_hz: int` | read/write | RAD:SCOPE:SPAN | Scope span in Hz; 2500/5000/10000/25000/50000/100000/250000/500000. |
| <a name="api-scope-speed-code"></a>`speed_code: int` | read/write | RAD:SCOPE:SPEED | RAD:SCOPE:SPEED[?], integer 0..2. |
| <a name="api-scope-start-stream"></a>`start_stream(self) -> None` | method | RAD:SCOPE:STREAM; RAD:SCOPE:ENABLE | Enable transfer then scope operation. Checked mode attempts to restore transfer if the second write fails. |
| <a name="api-scope-stop-stream"></a>`stop_stream(self) -> None` | method | RAD:SCOPE:STREAM | Disable transfer while preserving scope operation. |
| <a name="api-scope-streaming-enabled"></a>`streaming_enabled: bool` | read/write | RAD:SCOPE:STREAM | RAD:SCOPE:STREAM[?], boolean. |
| <a name="api-scope-tx-display-enabled"></a>`tx_display_enabled: bool` | read/write | RAD:SCOPE:TXDISPLAY | RAD:SCOPE:TXDISPLAY[?], boolean. |
| <a name="api-scope-vbw-enabled"></a>`vbw_enabled: bool` | read/write | RAD:SCOPE:VBW | RAD:SCOPE:VBW[?], boolean. |
| <a name="api-scope-write-fixed-edges"></a>`write_fixed_edges(self, band: int, edge: int, edges: ScopeEdges) -> None` | method | RAD:SCOPE:FIXEDGE | Store ScopeEdges for band 1..13 and edge slot 1..4. Use whole-kHz edges in Hz within the selected band and the radio’s span limit. [Limits and recovery](API.md#ic-7300m-receiver-and-scope-limits). |

## Vfo

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-vfo-constructor"></a>

Constructor: `Vfo(driver: CiviIc7300, selector: str = '') -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. Leave selector empty unless supplying a documented relative VFO selector.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-vfo-frequency-hz"></a>`frequency_hz getter(self) -> int`<br>`frequency_hz setter(self, value: float) -> None` | read/write | RAD:VFO:FREQ | Read/write relative SELECTED/OTHER VFO frequency in whole Hz, 30000..60000000. |
| <a name="api-vfo-mode"></a>`mode getter(self) -> VfoMode`<br>`mode setter(self, value: VfoMode) -> None` | read/write | RAD:VFO:MODE | Read/write one complete mode/DATA/filter record. |
| <a name="api-vfo-name"></a>`name getter(self) -> str` | read-only | None (local operation) | Return the relative SELECTED/OTHER selector as displayed text. |

## VfoCollection

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-vfocollection-constructor"></a>

Constructor: `VfoCollection(driver: CiviIc7300) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-vfocollection-getitem"></a>`__getitem__(self, name: str) -> Vfo` | method | None (local operation) | Look up SELECTED or OTHER, case insensitive, returning a relative Vfo view. Invalid keys raise KeyError, TypeError or ValueError. |
| <a name="api-vfocollection-copy-selected-to-other"></a>`copy_selected_to_other(self) -> None` | method | RAD:VFO:COPY | Copy the selected VFO to the other VFO. |
| <a name="api-vfocollection-enable"></a>`enable(self) -> None` | method | RAD:VFO:ENABLE | Switch the radio from memory operation to VFO operation. |
| <a name="api-vfocollection-select"></a>`select(self, name: str) -> None` | method | RAD:VFO:SELECT | Select absolute VFO A or B. This changes which VFO SELECTED and OTHER refer to. |
| <a name="api-vfocollection-swap"></a>`swap(self) -> None` | method | RAD:VFO:SWAP | Exchange the selected and other VFO contents. |

## VfoMode

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-vfomode-constructor"></a>

Constructor: `VfoMode(mode: str, data: bool = False, filter_number: int = 2) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-vfomode-mode"></a>`mode` | `str` | read-only | Canonical mode: LSB, USB, AM, CW, RTTY, FM, CW-R or RTTY-R. |
| <a name="api-vfomode-data"></a>`data` | `bool` | read-only | Boolean DATA-mode flag. |
| <a name="api-vfomode-filter-number"></a>`filter_number` | `int` | read-only | Selected filter number, integer 1..3. |

## ScopeEdges

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-scopeedges-constructor"></a>

Constructor: `ScopeEdges(lower_hz: int, upper_hz: int) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-scopeedges-lower-hz"></a>`lower_hz` | `int` | read-only | Lower edge in Hz, a whole-kHz value from 0 to 74,800,000 and at most upper_hz. |
| <a name="api-scopeedges-upper-hz"></a>`upper_hz` | `int` | read-only | Upper edge in Hz, a whole-kHz value from lower_hz to 74,800,000. The radio applies narrower band limits. |

## ScopeSweep

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-scopesweep-constructor"></a>

Constructor: `ScopeSweep(mode: int, frequency_1_hz: int, frequency_2_hz: int, points: tuple[int, ...], out_of_range: bool, timestamp: float) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-scopesweep-mode"></a>`mode` | `int` | read-only | Gateway display mode code 0..3. |
| <a name="api-scopesweep-frequency-1-hz"></a>`frequency_1_hz` | `int` | read-only | First signed gateway frequency field in Hz. Interpretation depends on mode. |
| <a name="api-scopesweep-frequency-2-hz"></a>`frequency_2_hz` | `int` | read-only | Second signed gateway frequency field in Hz. Interpretation depends on mode. |
| <a name="api-scopesweep-points"></a>`points` | `tuple[int, ...]` | read-only | 475 raw amplitude levels 0..160 in sweep order, or an empty tuple when out of range. |
| <a name="api-scopesweep-out-of-range"></a>`out_of_range` | `bool` | read-only | True when the gateway reports an out-of-range sweep. |
| <a name="api-scopesweep-timestamp"></a>`timestamp` | `float` | read-only | Finite gateway-supplied acquisition timestamp in seconds. |

## DataFilter

Details/valid values: [BANDS.md](BANDS.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-datafilter-constructor"></a>

Constructor: `DataFilter(enabled: bool, filter_number: int) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-datafilter-enabled"></a>`enabled` | `bool` | read-only | True for DATA ON and False for DATA OFF. |
| <a name="api-datafilter-filter-number"></a>`filter_number` | `int` | read-only | ON requires 1..3. OFF replies may carry 0..3, and OFF writes require 0. |

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-datafilter-from-hex"></a>`from_hex(text: str) -> DataFilter` | method | None (local operation) | Decode exactly 4 hexadecimal digits into DataFilter. Invalid fields or length raise ValueError. |
| <a name="api-datafilter-to-write-hex"></a>`to_write_hex(self) -> str` | method | None (local operation) | Encode two DATA/filter bytes as hexadecimal for a write. OFF requires filter code zero and ON requires 1..3. |

## MenuItem

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-menuitem-constructor"></a>

Constructor: `MenuItem(driver: CiviIc7300, definition: MenuDefinition) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. definition must be a MenuDefinition from the catalog.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-menuitem-definition"></a>`definition getter(self) -> MenuDefinition` | read-only | None (local operation) | Return this menu’s immutable definition, with kind, values and permission group. |
| <a name="api-menuitem-name"></a>`name getter(self) -> str` | read-only | None (local operation) | Return the menu number from the catalog as displayed text. |
| <a name="api-menuitem-value"></a>`value getter(self) -> T`<br>`value setter(self, value: T) -> None` | read/write | RAD:MENU:nnnn | Use the definition’s type, range, step and permission gate. write_and_read returns the actual typed readback, subject to command and link errors. [Limits and recovery](API.md#usb-serial-function-and-recovery). |
| <a name="api-menuitem-write-and-read"></a>`write_and_read(self, value: T) -> T` | method | RAD:MENU:nnnn | Use the definition’s type, range, step and permission gate. write_and_read returns the actual typed readback, subject to command and link errors. [Limits and recovery](API.md#usb-serial-function-and-recovery). |

## MenuCollection

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-menucollection-constructor"></a>

Constructor: `MenuCollection(driver: CiviIc7300) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-menucollection-getitem"></a>`__getitem__(self, key: MenuKey) -> MenuItem[MenuValue]` | method | None (local operation) | Look up a catalog number or one to four ASCII decimal digits, returning a MenuItem. Invalid keys raise KeyError, TypeError or ValueError. |
| <a name="api-menucollection-iter"></a>`__iter__(self) -> Iterator[int]` | method | None (local operation) | Iterate over 216 catalog numbers in catalog order. |
| <a name="api-menucollection-len"></a>`__len__(self) -> int` | method | None (local operation) | Return the count of 216 catalog numbers. |
| <a name="api-menucollection-audio-filter-item"></a>`audio_filter_item(self, key: MenuKey) -> MenuItem[AudioFilter]` | method | None (local operation) | Look up a catalog number or one to four decimal digits and return the audio_filter MenuItem. Unknown numbers raise KeyError. A wrong kind raises TypeError. |
| <a name="api-menucollection-bandwidth-item"></a>`bandwidth_item(self, key: MenuKey) -> MenuItem[Bandwidth]` | method | None (local operation) | Look up a catalog number or one to four decimal digits and return the bandwidth MenuItem. Unknown numbers raise KeyError. A wrong kind raises TypeError. |
| <a name="api-menucollection-boolean-item"></a>`boolean_item(self, key: MenuKey) -> MenuItem[bool]` | method | None (local operation) | Look up a catalog number or one to four decimal digits and return the boolean MenuItem. Unknown numbers raise KeyError. A wrong kind raises TypeError. |
| <a name="api-menucollection-date-item"></a>`date_item(self, key: MenuKey) -> MenuItem[dt.date]` | method | None (local operation) | Look up a catalog number or one to four decimal digits and return the date MenuItem. Unknown numbers raise KeyError. A wrong kind raises TypeError. |
| <a name="api-menucollection-integer-item"></a>`integer_item(self, key: MenuKey) -> MenuItem[int]` | method | None (local operation) | Look up a catalog number or one to four decimal digits and return the integer MenuItem. Unknown numbers raise KeyError. A wrong kind raises TypeError. |
| <a name="api-menucollection-rgb-item"></a>`rgb_item(self, key: MenuKey) -> MenuItem[RgbColor]` | method | None (local operation) | Look up a catalog number or one to four decimal digits and return the rgb MenuItem. Unknown numbers raise KeyError. A wrong kind raises TypeError. |
| <a name="api-menucollection-scope-edges-item"></a>`scope_edges_item(self, key: MenuKey) -> MenuItem[ScopeEdges]` | method | None (local operation) | Look up a catalog number or one to four decimal digits and return the scope_edges MenuItem. Unknown numbers raise KeyError. A wrong kind raises TypeError. |
| <a name="api-menucollection-set-simulated-write-permissions"></a>`set_simulated_write_permissions(self, *, menu: bool = False, link: bool = False, calibration: bool = False) -> None` | method | None (local operation) | Replace the Boolean menu, link and calibration gates for this simulation. Omitted gates become False. |
| <a name="api-menucollection-text-item"></a>`text_item(self, key: MenuKey) -> MenuItem[str]` | method | None (local operation) | Look up a catalog number or one to four decimal digits and return the text MenuItem. Unknown numbers raise KeyError. A wrong kind raises TypeError. |
| <a name="api-menucollection-time-item"></a>`time_item(self, key: MenuKey) -> MenuItem[dt.time]` | method | None (local operation) | Look up a catalog number or one to four decimal digits and return the time MenuItem. Unknown numbers raise KeyError. A wrong kind raises TypeError. |
| <a name="api-menucollection-utc-offset-item"></a>`utc_offset_item(self, key: MenuKey) -> MenuItem[dt.timedelta]` | method | None (local operation) | Look up a catalog number or one to four decimal digits and return the utc_offset MenuItem. Unknown numbers raise KeyError. A wrong kind raises TypeError. |

## MenuDefinition

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-menudefinition-constructor"></a>

Constructor: `MenuDefinition(number: int, header: str, description: str, kind: MenuKind, permission: str, writable: bool, minimum: int | None, maximum: int | None, step: int | None, unit: str, choices: tuple[int | str, ...], sample_response: str) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-menudefinition-number"></a>`number` | `int` | read-only | Integer menu identifier in the published catalog. |
| <a name="api-menudefinition-header"></a>`header` | `str` | read-only | RAD:MENU:nnnn SCPI header for this item. |
| <a name="api-menudefinition-description"></a>`description` | `str` | read-only | Human-readable description of the menu item. |
| <a name="api-menudefinition-kind"></a>`kind` | `MenuKind` | read-only | MenuKind selecting the typed argument and readback representation. |
| <a name="api-menudefinition-permission"></a>`permission` | `str` | read-only | Gateway permission group: menu, link or calibration. |
| <a name="api-menudefinition-writable"></a>`writable` | `bool` | read-only | True if the definition exposes a setter. Gateway permission is checked separately. |
| <a name="api-menudefinition-minimum"></a>`minimum` | `int | None` | read-only | Inclusive numeric lower limit, or None when absent. |
| <a name="api-menudefinition-maximum"></a>`maximum` | `int | None` | read-only | Inclusive numeric upper limit, or None when absent. |
| <a name="api-menudefinition-step"></a>`step` | `int | None` | read-only | Numeric step constraint, or None when absent. |
| <a name="api-menudefinition-unit"></a>`unit` | `str` | read-only | Documented unit or code label for this menu. |
| <a name="api-menudefinition-choices"></a>`choices` | `tuple[int | str, ...]` | read-only | Explicit permitted values, or an empty tuple when absent. |
| <a name="api-menudefinition-sample-response"></a>`sample_response` | `str` | read-only | Example SCPI reply showing the item encoding. |

## MenuKind

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

Enum values: `{"BOOLEAN": "boolean", "INTEGER": "integer", "AUDIO_FILTER": "audio_filter", "BANDWIDTH": "bandwidth", "RGB": "rgb", "SCOPE_EDGES": "scope_edges", "TEXT": "text", "DATE": "date", "TIME": "time", "UTC_OFFSET": "utc_offset"}`.

## AudioFilter

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-audiofilter-constructor"></a>

Constructor: `AudioFilter(high_pass_code: int, low_pass_code: int) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-audiofilter-high-pass-code"></a>`high_pass_code` | `int` | read-only | HPF index 0..20. Zero bypasses the HPF. |
| <a name="api-audiofilter-low-pass-code"></a>`low_pass_code` | `int` | read-only | LPF index 5..25. Code 25 bypasses the LPF. Otherwise HPF must be below LPF. |

## Bandwidth

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-bandwidth-constructor"></a>

Constructor: `Bandwidth(high_pass_code: int, low_pass_code: int) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-bandwidth-high-pass-code"></a>`high_pass_code` | `int` | read-only | Transmit HPF edge index 0..3. |
| <a name="api-bandwidth-low-pass-code"></a>`low_pass_code` | `int` | read-only | Transmit LPF edge index 0..3. |

## RgbColor

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-rgbcolor-constructor"></a>

Constructor: `RgbColor(red: int, green: int, blue: int) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-rgbcolor-red"></a>`red` | `int` | read-only | Red component code, integer 0..255. |
| <a name="api-rgbcolor-green"></a>`green` | `int` | read-only | Green component code, integer 0..255. |
| <a name="api-rgbcolor-blue"></a>`blue` | `int` | read-only | Blue component code, integer 0..255. |

## MemorySettings

Details/valid values: [STORAGE.md](STORAGE.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-memorysettings-constructor"></a>

Constructor: `MemorySettings(frequency_hz: int, mode: str, filter_number: int = 1, data: bool = False, tone_mode: str = 'OFF', repeater_tone_hz: float = 88.5, tone_squelch_hz: float = 88.5) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-memorysettings-frequency-hz"></a>`frequency_hz` | `int` | read-only | Stored whole-Hz frequency, 30,000..74,800,000 in the record format. Writes also use radio/profile limits. |
| <a name="api-memorysettings-mode"></a>`mode` | `str` | read-only | One of LSB, USB, AM, CW, RTTY, FM, CW-R or RTTY-R. |
| <a name="api-memorysettings-filter-number"></a>`filter_number` | `int` | read-only | Filter index 1..3. |
| <a name="api-memorysettings-data"></a>`data` | `bool` | read-only | Boolean DATA-mode flag. |
| <a name="api-memorysettings-tone-mode"></a>`tone_mode` | `str` | read-only | Tone mode OFF, TONE or TSQL. |
| <a name="api-memorysettings-repeater-tone-hz"></a>`repeater_tone_hz` | `float` | read-only | Repeater tone 67.0..254.1 Hz, in 0.1 Hz steps. |
| <a name="api-memorysettings-tone-squelch-hz"></a>`tone_squelch_hz` | `float` | read-only | Tone-squelch frequency 67.0..254.1 Hz, in 0.1 Hz steps. |

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-memorysettings-from-bytes"></a>`from_bytes(data: bytes) -> MemorySettings` | method | None (local operation) | Decode exactly 14 bytes into MemorySettings. Invalid fields or length raise ValueError. |
| <a name="api-memorysettings-from-hex"></a>`from_hex(text: str) -> MemorySettings` | method | None (local operation) | Decode exactly 28 hexadecimal digits into MemorySettings. Invalid fields or length raise ValueError. |
| <a name="api-memorysettings-to-bytes"></a>`to_bytes(self) -> bytes` | method | None (local operation) | Encode the record into 14 bytes. |
| <a name="api-memorysettings-to-hex"></a>`to_hex(self) -> str` | method | None (local operation) | Encode the record into 28 uppercase hexadecimal digits. |

## MemoryRecord

Details/valid values: [STORAGE.md](STORAGE.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-memoryrecord-constructor"></a>

Constructor: `MemoryRecord(receive: MemorySettings, transmit: MemorySettings, split_enabled: bool = False, select_group: int = 0, name: str = '') -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-memoryrecord-receive"></a>`receive` | `MemorySettings` | read-only | Primary receive block as MemorySettings. |
| <a name="api-memoryrecord-transmit"></a>`transmit` | `MemorySettings` | read-only | Secondary MemorySettings block, used for transmit with Split ON. |
| <a name="api-memoryrecord-split-enabled"></a>`split_enabled` | `bool` | read-only | Boolean Split flag. P1/P2 require False. |
| <a name="api-memoryrecord-select-group"></a>`select_group` | `int` | read-only | Integer group 0..3, with 0 unmarked. P1/P2 require 0. |
| <a name="api-memoryrecord-name"></a>`name` | `str` | read-only | Stored CP932 name of up to ten supported single-byte characters, padded to ten on the wire. |

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-memoryrecord-display-name"></a>`display_name getter(self) -> str` | read-only | None (local operation) | Return the stored memory name with trailing spaces removed. |
| <a name="api-memoryrecord-from-bytes"></a>`from_bytes(data: bytes) -> MemoryRecord` | method | None (local operation) | Decode exactly 39 bytes into MemoryRecord. Invalid fields or length raise ValueError. |
| <a name="api-memoryrecord-from-hex"></a>`from_hex(text: str) -> MemoryRecord` | method | None (local operation) | Decode exactly 78 hexadecimal digits into MemoryRecord. Invalid fields or length raise ValueError. |
| <a name="api-memoryrecord-simple"></a>`simple(settings: MemorySettings, name: str = '') -> MemoryRecord` | method | None (local operation) | Create a memory record with the same MemorySettings in both blocks, Split OFF, group zero and a valid memory name. |
| <a name="api-memoryrecord-to-bytes"></a>`to_bytes(self) -> bytes` | method | None (local operation) | Encode the record into 39 bytes. |
| <a name="api-memoryrecord-to-hex"></a>`to_hex(self) -> str` | method | None (local operation) | Encode the record into 78 uppercase hexadecimal digits. |

## MemoryItem

Details/valid values: [STORAGE.md](STORAGE.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-memoryitem-constructor"></a>

Constructor: `MemoryItem(driver: CiviIc7300, number: int) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. number is 1..101.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-memoryitem-clear"></a>`clear(self) -> None` | method | RAD:MEM:CONTENT | Erase the addressed channel 1..99. P1/P2 cannot be cleared through this method. |
| <a name="api-memoryitem-name"></a>`name getter(self) -> str` | read-only | None (local operation) | Return the memory number 1..101, with 100/101 representing P1/P2 as displayed text. |
| <a name="api-memoryitem-number"></a>`number getter(self) -> int` | read-only | None (local operation) | Return the memory number 1..101, with 100/101 representing P1/P2 as an integer. |
| <a name="api-memoryitem-record"></a>`record getter(self) -> MemoryRecord \| None`<br>`record setter(self, record: MemoryRecord) -> None` | read/write | RAD:MEM:CONTENT | Use a complete MemoryRecord. Reads return None for an empty regular channel. P1/P2 require Split OFF and group zero. |
| <a name="api-memoryitem-set-simulated-write-permission"></a>`set_simulated_write_permission(self, enabled: bool) -> None` | method | None (local operation) | Set the Boolean memory-write gate shared by the simulated memory, keyer and band-stack views. |
| <a name="api-memoryitem-write-and-read"></a>`write_and_read(self, record: MemoryRecord) -> MemoryRecord \| None` | method | RAD:MEM:CONTENT | Use a complete MemoryRecord. Reads return None for an empty regular channel. P1/P2 require Split OFF and group zero. |

## MemoryCollection

Details/valid values: [STORAGE.md](STORAGE.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-memorycollection-constructor"></a>

Constructor: `MemoryCollection(driver: CiviIc7300) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-memorycollection-getitem"></a>`__getitem__(self, key: int \| str) -> MemoryItem` | method | None (local operation) | Look up 1..101 or P1/P2, returning the addressed MemoryItem. Invalid keys raise KeyError, TypeError or ValueError. |
| <a name="api-memorycollection-iter"></a>`__iter__(self) -> Iterator[int]` | method | None (local operation) | Iterate over 101 channel numbers, including P1/P2 in catalog order. |
| <a name="api-memorycollection-len"></a>`__len__(self) -> int` | method | None (local operation) | Return the count of 101 channel numbers, including P1/P2. |
| <a name="api-memorycollection-clear-selected"></a>`clear_selected(self) -> None` | method | RAD:MEM:CLEAR | Clear the selected memory. Prefer addressed clear when the channel must be explicit. |
| <a name="api-memorycollection-copy-selected-to-vfo"></a>`copy_selected_to_vfo(self) -> None` | method | RAD:MEM:TOVFO | Copy the selected memory to the VFO context. |
| <a name="api-memorycollection-enable"></a>`enable(self) -> None` | method | RAD:MEM:ENABLE | Switch the radio to its selected memory. |
| <a name="api-memorycollection-select"></a>`select(self, key: int \| str) -> None` | method | RAD:MEM:SELECT | Select channel 1..101 or P1/P2 on the instrument. |
| <a name="api-memorycollection-set-simulated-write-permission"></a>`set_simulated_write_permission(self, enabled: bool) -> None` | method | None (local operation) | Set the Boolean memory-write gate shared by the simulated memory, keyer and band-stack views. |
| <a name="api-memorycollection-store-current-in-selected"></a>`store_current_in_selected(self) -> None` | method | RAD:MEM:WRITE | Save the current radio settings into the selected channel. Requires memory-write permission. |

## KeyerItem

Details/valid values: [STORAGE.md](STORAGE.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-keyeritem-constructor"></a>

Constructor: `KeyerItem(driver: CiviIc7300, number: int) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. number is 1..8.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-keyeritem-name"></a>`name getter(self) -> str` | read-only | None (local operation) | Return the keyer number 1..8 as displayed text. |
| <a name="api-keyeritem-number"></a>`number getter(self) -> int` | read-only | None (local operation) | Return the keyer number 1..8 as an integer. |
| <a name="api-keyeritem-set-simulated-write-permission"></a>`set_simulated_write_permission(self, enabled: bool) -> None` | method | None (local operation) | Set the Boolean memory-write gate shared by the simulated memory, keyer and band-stack views. |
| <a name="api-keyeritem-text"></a>`text getter(self) -> str`<br>`text setter(self, value: str) -> None` | read/write | RAD:KEYER:TEXT | Store 0..70 supported ASCII characters in M1..M8. The method returns the stored text. Neither call starts CW output. |
| <a name="api-keyeritem-write-and-read"></a>`write_and_read(self, value: str) -> str` | method | RAD:KEYER:TEXT | Store 0..70 supported ASCII characters in M1..M8. The method returns the stored text. Neither call starts CW output. |

## KeyerCollection

Details/valid values: [STORAGE.md](STORAGE.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-keyercollection-constructor"></a>

Constructor: `KeyerCollection(driver: CiviIc7300) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-keyercollection-getitem"></a>`__getitem__(self, number: int) -> KeyerItem` | method | None (local operation) | Look up 1..8, returning a KeyerItem. Invalid keys raise KeyError, TypeError or ValueError. |
| <a name="api-keyercollection-iter"></a>`__iter__(self) -> Iterator[int]` | method | None (local operation) | Iterate over 8 keyer numbers in catalog order. |
| <a name="api-keyercollection-len"></a>`__len__(self) -> int` | method | None (local operation) | Return the count of 8 keyer numbers. |
| <a name="api-keyercollection-set-simulated-write-permission"></a>`set_simulated_write_permission(self, enabled: bool) -> None` | method | None (local operation) | Set the Boolean memory-write gate shared by the simulated memory, keyer and band-stack views. |

## BandStackItem

Details/valid values: [HIERARCHY.md](HIERARCHY.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-bandstackitem-constructor"></a>

Constructor: `BandStackItem(driver: CiviIc7300, band: int, slot: int) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. band is 1..11. slot is 1..3.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-bandstackitem-band"></a>`band getter(self) -> int` | read-only | None (local operation) | Return the band number 1..11 as an integer. |
| <a name="api-bandstackitem-name"></a>`name getter(self) -> str` | read-only | None (local operation) | Return the slot number 1..3 as displayed text. |
| <a name="api-bandstackitem-set-simulated-write-permission"></a>`set_simulated_write_permission(self, enabled: bool) -> None` | method | None (local operation) | Set the Boolean memory-write gate shared by the simulated memory, keyer and band-stack views. |
| <a name="api-bandstackitem-settings"></a>`settings getter(self) -> MemorySettings`<br>`settings setter(self, value: MemorySettings) -> None` | read/write | RAD:BAND:STACK | Use a full MemorySettings record for band 1..11 and slot 1..3. The setter requires memory-write permission. The method returns actual settings. |
| <a name="api-bandstackitem-slot"></a>`slot getter(self) -> int` | read-only | None (local operation) | Return the slot number 1..3 as an integer. |
| <a name="api-bandstackitem-write-and-read"></a>`write_and_read(self, value: MemorySettings) -> MemorySettings` | method | RAD:BAND:STACK | Use a full MemorySettings record for band 1..11 and slot 1..3. The setter requires memory-write permission. The method returns actual settings. |

## BandStackSlotCollection

Details/valid values: [HIERARCHY.md](HIERARCHY.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-bandstackslotcollection-constructor"></a>

Constructor: `BandStackSlotCollection(driver: CiviIc7300, band: int) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. band is 1..11.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-bandstackslotcollection-getitem"></a>`__getitem__(self, slot: int) -> BandStackItem` | method | None (local operation) | Look up slot 1..3, returning a BandStackItem. Invalid keys raise KeyError, TypeError or ValueError. |
| <a name="api-bandstackslotcollection-iter"></a>`__iter__(self) -> Iterator[int]` | method | None (local operation) | Iterate over 3 slot numbers in catalog order. |
| <a name="api-bandstackslotcollection-len"></a>`__len__(self) -> int` | method | None (local operation) | Return the count of 3 slot numbers. |
| <a name="api-bandstackslotcollection-band"></a>`band getter(self) -> int` | read-only | None (local operation) | Return the band number 1..11 as an integer. |
| <a name="api-bandstackslotcollection-set-simulated-write-permission"></a>`set_simulated_write_permission(self, enabled: bool) -> None` | method | None (local operation) | Set the Boolean memory-write gate shared by the simulated memory, keyer and band-stack views. |

## BandStackBand

Details/valid values: [HIERARCHY.md](HIERARCHY.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-bandstackband-constructor"></a>

Constructor: `BandStackBand(driver: CiviIc7300, number: int) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. number is 1..11.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-bandstackband-name"></a>`name getter(self) -> str` | read-only | None (local operation) | Return the band number 1..11 as displayed text. |
| <a name="api-bandstackband-number"></a>`number getter(self) -> int` | read-only | None (local operation) | Return the band number 1..11 as an integer. |
| <a name="api-bandstackband-set-simulated-write-permission"></a>`set_simulated_write_permission(self, enabled: bool) -> None` | method | None (local operation) | Set the Boolean memory-write gate shared by the simulated memory, keyer and band-stack views. |
| <a name="api-bandstackband-slots"></a>`slots getter(self) -> BandStackSlotCollection` | read-only | None (local operation) | Return the three slot views for this band. |

## BandStackBandCollection

Details/valid values: [HIERARCHY.md](HIERARCHY.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-bandstackbandcollection-constructor"></a>

Constructor: `BandStackBandCollection(driver: CiviIc7300) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-bandstackbandcollection-getitem"></a>`__getitem__(self, band: int) -> BandStackBand` | method | None (local operation) | Look up band 1..11, returning a BandStackBand. Invalid keys raise KeyError, TypeError or ValueError. |
| <a name="api-bandstackbandcollection-iter"></a>`__iter__(self) -> Iterator[int]` | method | None (local operation) | Iterate over 11 band numbers in catalog order. |
| <a name="api-bandstackbandcollection-len"></a>`__len__(self) -> int` | method | None (local operation) | Return the count of 11 band numbers. |
| <a name="api-bandstackbandcollection-set-simulated-write-permission"></a>`set_simulated_write_permission(self, enabled: bool) -> None` | method | None (local operation) | Set the Boolean memory-write gate shared by the simulated memory, keyer and band-stack views. |

## BandStackCollection

Details/valid values: [HIERARCHY.md](HIERARCHY.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-bandstackcollection-constructor"></a>

Constructor: `BandStackCollection(driver: CiviIc7300) -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-bandstackcollection-getitem"></a>`__getitem__(self, key: int) -> BandStackBand`<br>`__getitem__(self, key: tuple[int, int]) -> BandStackItem` | method | None (local operation) | Look up band 1..11 or a (band 1..11, slot 1..3) tuple, returning a band or slot view respectively. Invalid keys raise KeyError, TypeError or ValueError. |
| <a name="api-bandstackcollection-iter"></a>`__iter__(self) -> Iterator[tuple[int, int]]` | method | None (local operation) | Iterate over 33 (band, slot) pairs in catalog order. |
| <a name="api-bandstackcollection-len"></a>`__len__(self) -> int` | method | None (local operation) | Return the count of 33 (band, slot) pairs. |
| <a name="api-bandstackcollection-bands"></a>`bands getter(self) -> BandStackBandCollection` | read-only | None (local operation) | Return the nested collection of eleven band views. |
| <a name="api-bandstackcollection-set-simulated-write-permission"></a>`set_simulated_write_permission(self, enabled: bool) -> None` | method | None (local operation) | Set the Boolean memory-write gate shared by the simulated memory, keyer and band-stack views. |

## BandEdges

Details/valid values: [BANDS.md](BANDS.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-bandedges-constructor"></a>

Constructor: `BandEdges(lower_hz: int, upper_hz: int) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-bandedges-lower-hz"></a>`lower_hz` | `int` | read-only | Lower frequency in whole Hz, 0..74,800,000 and at most upper_hz. |
| <a name="api-bandedges-upper-hz"></a>`upper_hz` | `int` | read-only | Upper frequency in whole Hz, lower_hz..74,800,000. The radio applies narrower write limits. |

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-bandedges-from-hex"></a>`from_hex(text: str) -> BandEdges` | method | None (local operation) | Decode exactly 22 hexadecimal digits into BandEdges. Invalid fields or length raise ValueError. |
| <a name="api-bandedges-to-hex"></a>`to_hex(self) -> str` | method | None (local operation) | Encode the record into 22 uppercase hexadecimal digits. |

## Bands

Details/valid values: [BANDS.md](BANDS.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-bands-constructor"></a>

Constructor: `Bands(driver: CiviIc7300, selector: str = '') -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. Leave selector empty for the supported instrument.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-bands-default-edges"></a>`default_edges getter(self) -> BandEdges` | read-only | RAD:BAND:EDGES? | Return the default BandEdges from the gateway. |
| <a name="api-bands-factory-count"></a>`factory_count getter(self) -> int` | read-only | RAD:TXBAND:COUNT? | Return the reported factory entry count 0..30. |
| <a name="api-bands-read-factory"></a>`read_factory(self, index: int) -> BandEdges` | method | RAD:TXBAND:READ? | Return factory BandEdges for index 1..30, within the reported factory count. |
| <a name="api-bands-read-user"></a>`read_user(self, index: int) -> BandEdges \| None` | method | RAD:TXBAND:USER? | Return user BandEdges for index 1..30, or None when the radio reports an empty slot. |
| <a name="api-bands-set-simulated-calibration-permission"></a>`set_simulated_calibration_permission(self, enabled: bool) -> None` | method | None (local operation) | Set the Boolean calibration-write gate used by the simulator. |
| <a name="api-bands-user-count"></a>`user_count getter(self) -> int` | read-only | RAD:TXBAND:USERCOUNT? | Return the reported user entry count 0..30. It may include empty entries. |
| <a name="api-bands-write-and-read-user"></a>`write_and_read_user(self, index: int, edges: BandEdges) -> BandEdges \| None` | method | RAD:TXBAND:USER | Write ordered BandEdges to user index 1..30 with calibration permission. The readback method returns BandEdges or None. The radio may reject codec-valid values. [Limits and recovery](BANDS.md#ic-7300m-user-band-write-limits). |
| <a name="api-bands-write-user"></a>`write_user(self, index: int, edges: BandEdges) -> None` | method | RAD:TXBAND:USER | Write ordered BandEdges to user index 1..30 with calibration permission. The readback method returns BandEdges or None. The radio may reject codec-valid values. [Limits and recovery](BANDS.md#ic-7300m-user-band-write-limits). |

## ScanControl

Details/valid values: [SCAN.md](SCAN.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-scancontrol-constructor"></a>

Constructor: `ScanControl(driver: CiviIc7300, selector: str = '') -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. Leave selector empty for the supported instrument.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-scancontrol-assign-selected-memory-group"></a>`assign_selected_memory_group(self, group: int) -> None` | method | RAD:SCAN:SELECT | Assign select group 1..3 to the current memory. |
| <a name="api-scancontrol-set-delta-span-hz"></a>`set_delta_span_hz(self, span_hz: int) -> None` | method | RAD:SCAN:SPAN* | Set one delta-scan half-span in Hz: 5000, 10000, 20000, 50000, 100000, 500000 or 1000000. |
| <a name="api-scancontrol-set-memory-group"></a>`set_memory_group(self, group: int) -> None` | method | RAD:SCAN:GROUP | Choose group 0..3 for select-memory scan. Zero requests all groups. |
| <a name="api-scancontrol-set-resume-enabled"></a>`set_resume_enabled(self, enabled: bool) -> None` | method | RAD:SCAN:RESUMEOFF/RESUMEON | Set the radio’s scan resume option using a Boolean. Verify the effective state on the SCAN SET screen. |
| <a name="api-scancontrol-set-select-enabled"></a>`set_select_enabled(self, enabled: bool) -> None` | method | RAD:SCAN:SELECTOFF/SELECTON | Enable or disable select-memory scan using a Boolean. |
| <a name="api-scancontrol-start"></a>`start(self, mode: str) -> None` | method | RAD:SCAN:<mode> | Start PROGRAM, MEMORY, AUTO, DELTA, FINEPROGRAM, FINEDELTA or SELECTMEM in a compatible radio context. |
| <a name="api-scancontrol-stop"></a>`stop(self) -> None` | method | RAD:SCAN:STOP | Request scan stop. The call returns after command acceptance. |

## RadioOperations

Details/valid values: [OPERATIONS.md](OPERATIONS.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-radiooperations-constructor"></a>

Constructor: `RadioOperations(driver: CiviIc7300, selector: str = '') -> None`.

Use the associated open CiviIc7300 session as driver. Obtain the view through the device or its collection. Leave selector empty for the supported instrument.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-radiooperations-antenna-output-enabled"></a>`antenna_output_enabled: bool` | read/write | RAD:ANTOUTPUT | RAD:ANTOUTPUT[?], boolean. |
| <a name="api-radiooperations-break-in"></a>`break_in: str` | read/write | RAD:BKIN | RAD:BKIN[?], choices: OFF, SEMI, FULL |
| <a name="api-radiooperations-play-voice"></a>`play_voice(self, slot: int) -> None` | method | RAD:VOICE | Start stored voice slot 1..8. Requires transmit permission and recorded slot content for playback. |
| <a name="api-radiooperations-power-off"></a>`power_off(self) -> None` | method | RAD:POWER:OFF | Request power off with power permission and no CIVI-owned transmit operation. |
| <a name="api-radiooperations-power-on"></a>`power_on(self) -> None` | method | RAD:POWER:ON | Request wake with power permission. If CI-V is quarantined or -365 is returned, verify the front panel and follow OPERATIONS.md recovery before continuing. [Limits and recovery](OPERATIONS.md#power-on-and-link-recovery). |
| <a name="api-radiooperations-send-cw"></a>`send_cw(self, text: str) -> None` | method | RAD:CW:SEND | Request CW using 1..30 supported ASCII characters. Requires transmit permission. See OPERATIONS.md for the alphabet. |
| <a name="api-radiooperations-set-simulated-permissions"></a>`set_simulated_permissions(self, *, transmit: bool = False, power: bool = False, link: bool = False, max_transmit_seconds: float = 10.0) -> None` | method | None (local operation) | Set simulated transmit, power and link gates as Booleans. max_transmit_seconds is finite and positive. |
| <a name="api-radiooperations-speak"></a>`speak(self, code: int) -> None` | method | RAD:SPEECH | Request voice synthesis: 0 for S-level, frequency and mode, 1 for S-level and frequency, or 2 for mode. |
| <a name="api-radiooperations-start-transmit"></a>`start_transmit(self) -> None` | method | RAD:PTT ON | Request PTT ON. Gateway permission, transmit ownership, radio TX Inhibit and the gateway deadline apply. |
| <a name="api-radiooperations-stop-cw"></a>`stop_cw(self) -> None` | method | RAD:CW:STOP | Request CW stop. A radio NAK may be reported as DeviceError with checks enabled. |
| <a name="api-radiooperations-stop-transmit"></a>`stop_transmit(self) -> None` | method | RAD:PTT OFF | Request PTT OFF and stop CIVI-owned transmit paths. Verify RX when physical confirmation is required. |
| <a name="api-radiooperations-stop-voice"></a>`stop_voice(self) -> None` | method | RAD:VOICE STOP | Request stop of current voice-memory playback. |
| <a name="api-radiooperations-transmit-inhibited"></a>`transmit_inhibited: bool` | read/write | RAD:TXINHIBIT | RAD:TXINHIBIT[?], boolean. |
| <a name="api-radiooperations-tuner"></a>`tuner: str` | read/write | RAD:TUNER | RAD:TUNER[?], choices: OFF, ON, TUNE |
| <a name="api-radiooperations-vox-enabled"></a>`vox_enabled: bool` | read/write | RAD:VOX | RAD:VOX[?], boolean. |

## IviUtility

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-iviutility-constructor"></a>

Constructor: `IviUtility()`.

Abstract interface. Obtain a concrete view from the device.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-iviutility-driver-vendor"></a>`driver_vendor getter(self) -> str` | read-only | None (local operation) | Return the driver supplier string 7M4MON. |
| <a name="api-iviutility-driver-version"></a>`driver_version getter(self) -> str` | read-only | None (local operation) | Return the installed driver version string. |
| <a name="api-iviutility-error-query"></a>`error_query(self) -> civi_ic7300.errors.ErrorQueryResult \| None` | method | SYST:ERR? | Read/consume this client error queue explicitly, independently of the status option. |
| <a name="api-iviutility-error-query-all"></a>`error_query_all(self) -> tuple[civi_ic7300.errors.ErrorQueryResult, ...]` | method | SYST:ERR? | Read/consume this client error queue explicitly, independently of the status option. |
| <a name="api-iviutility-instrument-manufacturer"></a>`instrument_manufacturer getter(self) -> str` | read-only | *IDN? | Read gateway identity; the full record is distinct from radio firmware. |
| <a name="api-iviutility-instrument-model"></a>`instrument_model getter(self) -> str` | read-only | *IDN? | Read gateway identity; the full record is distinct from radio firmware. |
| <a name="api-iviutility-query-instrument-status-enabled"></a>`query_instrument_status_enabled getter(self) -> bool`<br>`query_instrument_status_enabled setter(self, enabled: bool) -> None` | read/write | None (local operation) | Return the current Boolean status-check policy. |
| <a name="api-iviutility-raise-on-device-error"></a>`raise_on_device_error(self) -> None` | method | SYST:ERR? | Read/consume this client error queue explicitly, independently of the status option. |
| <a name="api-iviutility-reset"></a>`reset(self) -> None` | method | RAD:RESET | Select the documented receive baseline with a reset-specific timeout; no automatic rollback. |
| <a name="api-iviutility-simulation-enabled"></a>`simulation_enabled getter(self) -> bool` | read-only | None (local operation) | Return True when this session uses the offline simulator. |
| <a name="api-iviutility-supported-instrument-models"></a>`supported_instrument_models getter(self) -> tuple[str, ...]` | read-only | None (local operation) | Return the supported gateway model names as a tuple. |

## IviDirectIo

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-ividirectio-constructor"></a>

Constructor: `IviDirectIo()`.

Abstract interface. Obtain a concrete view from the device.

| Member / prototype | Access | Direct SCPI | Usage (plus linked constraints) |
|---|---|---|---|
| <a name="api-ividirectio-io-timeout-ms"></a>`io_timeout_ms getter(self) -> int`<br>`io_timeout_ms setter(self, timeout_ms: int) -> None` | read/write | None (local operation) | Read or set a positive integer timeout in milliseconds for this session. |
| <a name="api-ividirectio-read-bytes"></a>`read_bytes(self) -> bytes` | method | receive pending response; no command sent | Read one LF-framed response; synchronize separate raw write/read pairs externally. |
| <a name="api-ividirectio-read-string"></a>`read_string(self) -> str` | method | receive pending response; no command sent | Read one LF-framed response; synchronize separate raw write/read pairs externally. |
| <a name="api-ividirectio-write-bytes"></a>`write_bytes(self, data: bytes) -> None` | method | caller-supplied ASCII program | Write one LF-framed program; raw I/O never adds status queries. |
| <a name="api-ividirectio-write-string"></a>`write_string(self, data: str) -> None` | method | caller-supplied ASCII program | Write one LF-framed program; raw I/O never adds status queries. |

## ErrorQueryResult

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-errorqueryresult-constructor"></a>

Constructor: `ErrorQueryResult(code: int, message: str) -> None`.

Construct a local value using the field contracts below. Fields without validation may be set by the caller.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-errorqueryresult-code"></a>`code` | `<class 'int'>` | read-only | Signed SCPI error code. |
| <a name="api-errorqueryresult-message"></a>`message` | `<class 'str'>` | read-only | SCPI error message without its wire quoting. |

## DeviceError

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-deviceerror-constructor"></a>

Constructor: `DeviceError(errors: tuple[civi_ic7300.errors.ErrorQueryResult, ...]) -> None`.

Ordered tuple of ErrorQueryResult records returned by the gateway.

| Field | Type | Access | Usage and values |
|---|---|---|---|
| <a name="api-deviceerror-errors"></a>`errors` | `tuple[ErrorQueryResult, ...]` | Python attribute containing extracted device errors | Ordered tuple of ErrorQueryResult records returned by the gateway. |

## ProtocolError

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-protocolerror-constructor"></a>

Constructor: `ProtocolError(*args) — standard Python exception constructor`.

Exception raised by the driver for an invalid reply or failed query. Standard exception message arguments.

## QueryError

Details/valid values: [API.md](API.md).
Evidence: implementation indexed; see EVIDENCE.md for scenario-level mock and dated hardware scope.

<a name="api-queryerror-constructor"></a>

Constructor: `QueryError(*args) — standard Python exception constructor`.

Exception raised by the driver for an invalid reply or failed query. Standard exception message arguments.

## Type aliases

`MenuValue = bool | int | civi_ic7300.menus.AudioFilter | civi_ic7300.menus.Bandwidth | civi_ic7300.menus.RgbColor | civi_ic7300.controls.ScopeEdges | str | datetime.date | datetime.time | datetime.timedelta`.

## IVI Foundation notice

Content from the IVI specifications reproduced with permission from the IVI Foundation.

The IVI Foundation and its member companies make no warranty of any kind with regard to this material, including, but not limited to, the implied warranties of merchantability and fitness for a particular purpose. The IVI Foundation and its member companies shall not be liable for errors contained herein or for incidental or consequential damages in connection with the furnishing, performance, or use of this material.

Source: [IVI Driver Core 1.0, Copyright Notice](https://raw.githubusercontent.com/IviFoundation/IviDrivers/main/IviDriverCore/1.0/Spec/IviDriverCore.md#copyright-notice).

Including this notice does not assert IVI conformity or registration.
