# CIVI技術概要

## CIVIとは

CIVIは、Icom IC-7300をLAN経由でSCPI/VISAから操作するためのゲートウェイです。Windows PCまたはRaspberry Pi 4に無線機をUSB接続すると、ブラウザーから手動操作でき、PythonやLabVIEWから測定・制御の手順を自動化できます。たとえば周波数を設定し、Sメーターの値を取得して記録できます。

## 接続構成

![ブラウザーはHTTPS、SCPIクライアントはTCP 5025でCIVIに接続し、CIVIはUSB CI-VでIC-7300と通信する。](civi-connection.svg)

- **クライアント → CIVI** — ブラウザーはHTTPS、PythonやLabVIEWなどのSCPIクライアントはTCP 5025に接続します。VISAでは `TCPIP0::<host>::5025::SOCKET` を使います。`<host>` はCIVIを動かすPCまたはPiの名前かIPアドレスです。
- **CIVI → IC-7300** — CIVIがSCPIやWebからの操作をCI-Vの要求に変換し、USB経由で無線機と通信します。TCPとHTTPSの通常操作は共通キューで投入順に処理します。
- **Raspberry Piの本体操作** — Pi構成では、LANヘルパーが有線LAN設定を受け持ち、接続したディスプレイのパネルにLAN状態とIdentifyを表示します。

## 主な機能

| 操作方法 | できること |
|---|---|
| Web画面 | 周波数・モードなどの操作、スコープの表示、コマンドの実行、CI-V接続の状態確認と復旧 |
| SCPI / VISA | 周波数・モード、メーター、メモリー、スキャン、機種固有メニューなどをプログラムから操作 |
| Pythonドライバー | 型付きAPIから設定・照会し、制御やデータ取得をスクリプト化 |
| LabVIEW | VISA経由で制御し、周波数スイープや測定データのCSV保存を実行 |

## 次に読む資料

- **CIVIを起動する** — [Windowsの起動手順](../README.ja.md#Windowsで起動) ／ [Raspberry Pi導入](PORTING.md)
- **コマンドを送る** — [SCPIとVISA](SCPI.md) ／ [コマンド一覧](COMMANDS.md)
- **プログラムから使う** — [Python API](../drivers/civi-ic7300/src/civi_ic7300/REFERENCE.md) ／ [LabVIEWの例](../labview/CIVI/README.md)
- **Piのネットワークを設定・復旧する** — [有線LAN設定](RPI_LAN_SETTINGS.md) ／ [Webパスワード](WEB_PASSWORD.md)

[配布用PDFと文書案内](INDEX.md)
