# Home Assistant (Container) upstream notes

Fetched 2027-01-02T11:57:49.627Z. Cite the Source URL of the section you used, never this file.

## https://github.com/home-assistant/core

### 2027.1.0b0 (pre-release) - 2026-12-30
Source: https://github.com/home-assistant/core/releases/tag/2027.1.0b0

Beta release notes can be found here: https://rc.home-assistant.io/latest-release-notes

Please note that these release notes are a work in progress. 👷‍♀️ We will be completing them over the next couple of days. Not all features might be final yet, and some features _**may not** make it into the final release_.

---

**Want to help test the beta?** Awesome! ❤️ We have documented how you [can join our beta channel and install the beta here](https://www.home-assistant.io/common-tasks/os/#running-a-beta-version).

While running the beta, we highly recommend joining our _#beta_ channel on the [Home Assistant Discord chat](https://www.home-assistant.io/join-chat)! 💬 Most developers and beta testers are in this channel during the beta period to share experiences, ideas, and iterate over new features, fine-tuning them before the final release. It's a really fun place to hang out. 😎

**Reporting issues**: As this is a beta test, you might encounter unexpected behavior or issues. 🐞 We use the GitHub issue tracker to track beta issues. You can find our issue trackers and the reported issues during beta here:

- [Report(ed) beta **dashboards/UI/frontend** issues](https://github.com/home-assistant/frontend/milestone/152)
- [Report(ed) beta **integrations/automations/backend/core** issues](https://github.com/home-assistant/core/milestone/853)
- [Report(ed) beta **documentation** issues](https://github.com/home-assistant/home-assistant.io/milestone/158)

🙏 When reporting issues, **make sure to mention the exact beta version you are running** in the issue description. This will help us identify and track the issue correctly. Read more about [reporting issues here](https://www.home-assistant.io/help/reporting_issues/).

### 2026.12.4 - 2026-12-28
Source: https://github.com/home-assistant/core/releases/tag/2026.12.4

- Use a progress task to wait for the Hue link button press ([@joostlek] - [#188710]) ([hue docs])
- Fix Midea CA refrigerator humidity sensor ([@rokam] - [#199042]) ([midea docs])
- Bump aioamazondevices to 18.3.1 ([@jamesonuk] - [#199199]) ([alexa_devices docs]) (dependency)
- Fix event loop blocking in Open Router ([@bieniu] - [#199305]) ([open_router docs])
- Sync Music Assistant device name when a player is renamed on the server ([@m-u-xyz] - [#199304]) ([music_assistant docs])
- Retry Huawei LTE setup when the initial update times out ([@hod25] - [#199310]) ([huawei_lte docs])
- Fix Electrolux number ZeroDivisionError for fixed temperature programs ([@juliangeiges] - [#199337]) ([electrolux docs])
- Fix workday repair for a supported country that fails to load ([@gjohansson-ST] - [#199332]) ([workday docs])
- Set up SmartThings color lights without a level on their component ([@zivgin] - [#196914]) ([smartthings docs])
- Report a failed HP printer identity read as a communication error ([@chemelli74] - [#199331]) ([hp_printer docs])
- Skip ignored ONVIF event topics without logging ([@jterrace] - [#199136]) ([onvif docs])
- Fix airOS firmware update check only running at setup ([@CoMPaTech] - [#199200]) ([airos docs])
- Keep FRITZ!Box Tools WoL buttons available when a data update fails ([@mib1185] - [#199208]) ([fritz docs])
- Keep the estimated Comelit cover position after an external stop ([@chemelli74] - [#199364]) ([comelit docs])
- Handle VOUCHER and unknown subscription types in Cookidoo ([@Yaraill] - [#198153]) ([cookidoo docs])
- Close the Hue bridge connection when the integration is unloaded ([@marcelveldt] - [#199725]) ([hue docs])
- Bump total-connect-client to 2026.12 ([@austinmroczek] - [#199810]) ([totalconnect docs]) (dependency)
- Bump aiohue to 4.9.5 ([@marcelveldt] - [#199729]) ([hue docs]) (dependency)
- Add missing pending discovery state to Hue Zigbee connectivity sensor ([@marcelveldt] - [#199722]) ([hue docs])
- Add missing miele status codes ([@astrandb] - [#199926]) ([miele docs])
- Close IMAP connections after failures and config checks ([@jbouwh] - [#199903]) ([imap docs])
- Fix MQTT JSON light with color modes set up via the UI ([@jbouwh] - [#199974]) ([mqtt docs])
- Retry rejected IMAP logins before starting reauthentication ([@jbouwh] - [#199901]) ([imap docs])
- Keep LIFX firmware effects running when only the brightness changes ([@Djelibeybi] - [#200120]) ([lifx docs])
- Pin the Bluetooth test dependencies ([@rrooggiieerr] - [#199302])
- Bump onvif_parsers to 3.5.0 ([@jterrace] - [#199122]) ([onvif docs]) (dependency)
- Bump plugwise to 1.17.0.1 ([@CoMPaTech] - [#199329])

[#188710]: https://github.com/home-assistant/core/pull/188710
[#196914]: https://github.com/home-assistant/core/pull/196914
[#198153]: https://github.com/home-assistant/core/pull/198153
[#199042]: https://github.com/home-assistant/core/pull/199042
[#199122]: https://github.com/home-assistant/core/pull/199122
[#199136]: https://github.com/home-assistant/core/pull/199136
[#199199]: https://github.com/home-assistant/core/pull/199199
[#199200]: https://github.com/home-assistant/core/pull/199200
[#199208]: https://github.com/home-assistant/core/pull/199208
[#199302]: https://github.com/home-assistant/core/pull/199302
[#199304]: https://github.com/home-assistant/core/pull/199304
[#199305]: https://github.com/home-assistant/core/pull/199305
[#199310]: https://github.com/home-assistant/core/pull/199310
[#199329]: https://github.com/home-assistant/core/pull/199329
[#199331]: https://github.com/home-assistant/core/pull/199331
[#199332]: https://github.com/home-assistant/core/pull/199332
[#199337]: https://github.com/home-assistant/core/pull/199337
[#199364]: https://github.com/home-assistant/core/pull/199364
[#199722]: https://github.com/home-assistant/core/pull/199722
[#199725]: https://github.com/home-assistant/core/pull/199725
[#199729]: https://github.com/home-assistant/core/pull/199729
[#199810]: https://github.com/home-assistant/core/pull/199810
[#199901]: https://github.com/home-assistant/core/pull/199901
[#199903]: https://github.com/home-assistant/core/pull/199903
[#199926]: https://github.com/home-assistant/core/pull/199926
[#199974]: https://github.com/home-assistant/core/pull/199974
[#200120]: https://github.com/home-assistant/core/pull/200120
[@CoMPaTech]: https://github.com/CoMPaTech
[@Djelibeybi]: https://github.com/Djelibeybi
[@Yaraill]: https://github.com/Yaraill
[@astrandb]: https://github.com/astrandb
[@austinmroczek]: https://github.com/austinmroczek
[@bieniu]: https://github.com/bieniu
[@chemelli74]: https://github.com/chemelli74
[@gjohansson-ST]: https://github.com/gjohansson-ST
[@hod25]: https://github.com/hod25
[@jamesonuk]: https://github.com/jamesonuk
[@jbouwh]: https://github.com/jbouwh
[@joostlek]: https://github.com/joostlek
[@jterrace]: https://github.com/jterrace
[@juliangeiges]: https://github.com/juliangeiges
[@m-u-xyz]: https://github.com/m-u-xyz
[@marcelveldt]: https://github.com/marcelveldt
[@mib1185]: https://github.com/mib1185
[@rokam]: https://github.com/rokam
[@rrooggiieerr]: https://github.com/rrooggiieerr
[@zivgin]: https://github.com/zivgin
[airos docs]: https://www.home-assistant.io/integrations/airos/
[alexa_devices docs]: https://www.home-assistant.io/integrations/alexa_devices/
[comelit docs]: https://www.home-assistant.io/integrations/comelit/
[cookidoo docs]: https://www.home-assistant.io/integrations/cookidoo/
[electrolux docs]: https://www.home-assistant.io/integrations/electrolux/
[fritz docs]: https://www.home-assistant.io/integrations/fritz/
[hp_printer docs]: https://www.home-assistant.io/integrations/hp_printer/
[huawei_lte docs]: https://www.home-assistant.io/integrations/huawei_lte/
[hue docs]: https://www.home-assistant.io/integrations/hue/
[imap docs]: https://www.home-assistant.io/integrations/imap/
[lifx docs]: https://www.home-assistant.io/integrations/lifx/
[midea docs]: https://www.home-assistant.io/integrations/midea/
[miele docs]: https://www.home-assistant.io/integrations/miele/
[mqtt docs]: https://www.home-assistant.io/integrations/mqtt/
[music_assistant docs]: https://www.home-assistant.io/integrations/music_assistant/
[onvif docs]: https://www.home-assistant.io/integrations/onvif/
[open_router docs]: https://www.home-assistant.io/integrations/open_router/
[smartthings docs]: https://www.home-assistant.io/integrations/smartthings/
[totalconnect docs]: https://www.home-assistant.io/integrations/totalconnect/
[workday docs]: https://www.home-assistant.io/integrations/workday/

### 2026.12.3 - 2026-12-19
Source: https://github.com/home-assistant/core/releases/tag/2026.12.3

- Bump aioswitcher to 6.8.1 ([@thecode] - [#197797]) ([switcher_kis docs]) (dependency)
- Name the wake word to the Voice app only when it can verify it ([@synesthesiam] - [#196758]) ([voice_support docs])
- Only add PLAY_MEDIA to appropriate devices in Alexa Devices ([@jamesonuk] - [#196967]) ([alexa_devices docs])
- Switch brightness property between LogoLED and LightLED ([@dgomes] - [#196879]) ([v2c docs])
- Skip template section with a blueprint error ([@emontnemery] - [#197671]) ([template docs])
- Fix Emby entity name fallback ([@mezz64] - [#197002]) ([emby docs])
- Treat an unspecified ESPHome RF frequency range as any frequency ([@kbx81] - [#197459]) ([esphome docs])
- Fix firmware update progress in devolo Home Network ([@Shutgun] - [#197733]) ([devolo_home_network docs])
- Keep last SmartTub data through aiohttp client errors ([@mdz] - [#197482]) ([smarttub docs])
- Return the browsed identifier from the iCloud media source ([@varunbhandarii] - [#197417]) ([icloud docs])
- Raise a browse error when Roon rejects a stale browse item key ([@varunbhandarii] - [#197495]) ([roon docs])
- Pass the deep standby option to the Enigma2 device ([@varunbhandarii] - [#197416]) ([enigma2 docs])
- Return no PrusaLink preview image when the printer does not find it ([@varunbhandarii] - [#197496]) ([prusalink docs])
- Avoid signing public uploaded image URLs ([@BookCatKid] - [#197033]) ([media_player docs])
- Handle missing runtime_data from forecast solar energy ([@andrew-codechimp] - [#197168]) ([forecast_solar docs])
- Recognize Arabic question mark for continue conversation ([@loydlobo7] - [#197536]) ([conversation docs])
- Use the update listener to reload Google Generative AI after reauth ([@martin-s-a] - [#196826]) ([google_generative_ai_conversation docs])
- Skip ignored entries in ZBT-1/ZBT-2 USB port event callback ([@eddarmitage] - [#195673]) ([homeassistant_connect_zbt2 docs]) ([homeassistant_sky_connect docs])
- Fix Plex account setup failing when a discovered server is ignored ([@jaeminbird] - [#195251]) ([plex docs])
- Fix Synology DSM 2SA step crashing when the flow is reopened ([@hereiszepedro] - [#196951]) ([synology_dsm docs])
- Raise HomeAssistantError on CalDAV get_events errors ([@guilhermekardoso] - [#196993]) ([caldav docs])
- Restore the generic thermostat preset temperature when a target is set ([@cpruijsen] - [#197195]) ([generic_thermostat docs])
- Stop integrating Riemann sum sensor while Home Assistant is stopping ([@chandak-Shubham] - [#197172]) ([integration docs])
- Start Dexcom reauth on account error during data update ([@twiesing] - [#197805]) ([dexcom docs])
- Only offer the Google Assistant camera stream when the camera has HLS ([@alexdonzel] - [#197350]) ([alexa docs]) ([google_assistant docs])
- Only offer the Alexa HLS camera stream when the camera has HLS ([@alexdonzel] - [#197372]) ([alexa docs])
- Handle network errors in the xiaomi_miio update ([@Nghiauet] - [#194441]) ([xiaomi_miio docs])
- Bump aioshelly to 14.8.1 ([@thecode] - [#197891]) ([shelly docs]) (dependency)
- Bump frontend to 20261125.6 ([@bramkragten] - [#197893]) ([frontend docs]) (dependency)
- Bump aioamazondevices to 18.2.1 ([@chemelli74] - [#197865]) ([alexa_devices docs]) (dependency)
- Bump aiohpprinter to 3.9.1 ([@chemelli74] - [#197866]) ([hp_printer docs]) (dependency)
- Bump aiovitesy to 1.4.10 ([@chemelli74] - [#197867]) ([vitesy docs]) (dependency)
- Bump aiocomelit to 3.0.3 ([@chemelli74] - [#197869]) ([comelit docs]) (dependency)
- Bump aiovodafone to 3.3.15 ([@chemelli74] - [#197870]) ([vodafone_station docs]) (dependency)
- Bump aiowebostv to 2.0.2 ([@thecode] - [#197885]) ([webostv docs]) (dependency)
- Bump reolink_aio to 0.23.4 ([@starkillerOG] - [#197898]) ([reolink docs]) (dependency)
- Bump deebot-client to 18.8.0 ([@erwindouna] - [#194608]) ([ecovacs docs]) (dependency)
- Bump deebot-client to 18.9.0 ([@edenhaus] - [#197899]) ([ecovacs docs]) (dependency)
- Explain Bluetooth proxy in Shelly options flow ([@thecode] - [#197948]) ([shelly docs])
- Use selected firmware channel from SMLIGHT SLZB-OS ([@tl-sl] - [#197964]) ([smlight docs])
- Bump sofar-modbus to 0.33.0 ([@darkrain-nl] - [#197994]) ([sofar docs]) (dependency)
- Bump meteoalarmapi to 0.9.0 ([@mastermc0] - [#194721]) ([meteoalarm docs]) (breaking-change)
- Bump meteoalarmapi to 0.11.0 ([@mastermc0] - [#197941]) ([meteoalarm docs]) (dependency)
- Clear Shelly CoIoT repair on first push update after setup ([@InterferencePattern] - [#197715]) ([shelly docs])
- Reconnect a silent Sofar link ([@darkrain-nl] - [#198000]) ([sofar docs])
- Bump aiowebostv to 2.0.3 ([@thecode] - [#198048]) ([webostv docs]) (dependency)
- Bump pyomie to 1.2.2 ([@luuuis] - [#198068]) ([omie docs]) (dependency)
- Bump arcam-fmj to 3.3.0 ([@elupus] - [#198022]) ([arcam_fmj docs]) (dependency)
- Bump ring-doorbell to 0.11.0 ([@balloobbot] - [#197628]) ([ring docs]) (dependency)
- Bump ring-doorbell to 0.11.1 for push registration recovery ([@balloob] - [#198014]) ([ring docs]) (dependency)
- Bump sofar-modbus to 0.33.1 ([@darkrain-nl] - [#198085]) ([sofar docs]) (dependency)
- Bump pydaikin to 2.24.3 ([@fredrike] - [#198103]) ([daikin docs]) (dependency)
- Show the stored workday custom holidays in the options form ([@varunbhandarii] - [#197494]) ([workday docs])
- Bump pysmarty2 to 0.10.4 ([@martinssipenko] - [#198113]) ([smarty docs]) (dependency)
- Drop null enum values from Google Generative AI tool schemas ([@martin-s-a] - [#196824]) ([google_generative_ai_conversation docs])
- Keep reloading automations when one fails to unload ([@martin-s-a] - [#196828]) ([automation docs])
- Fix go2rtc race dropping WebRTC candidates sent during stream sync ([@dermotduffy] - [#197236]) ([go2rtc docs])
- Fix Supervisor update entity stuck in progress after failed update ([@balloob] - [#198015]) ([hassio docs])
- Fix SkyConnect hardware page failing when a ZBT-1 is ignored ([@jaeminbird] - [#198192]) ([homeassistant_sky_connect docs])
- Mark offline TP-Link hub children unavailable ([@rytilahti] - [#198059]) ([tplink docs])
- Keep linked sensors out of the stored HomeKit options ([@RaHehl] - [#196984]) ([homekit docs])
- Fix EnOcean light turn_off leaving the dimmer on ([@henningkerstan] - [#198084]) ([enocean docs])
- Fix emulated Hue brightness feedback for covers ([@pipesmoker300] - [#197972]) ([emulated_hue docs])
- Add Malay (Bahasa Melayu) language ([@zubir2k] - [#198027])
- Use the newest ready recording in Ring camera history ([@thomasgregg] - [#195890]) ([ring docs])
- Skip updating available Squeezebox players during discovery ([@niklasdoerfler] - [#196768]) ([squeezebox docs])
- Base Emby entity availability on the server connection ([@mezz64] - [#197003]) ([emby docs])
- Fix Fully Kiosk MQTT discovery for compact deviceID payloads ([@8666] - [#197190]) ([fully_kiosk docs])
- Report Withings API errors as failed updates, not unexpected errors ([@varunbhandarii] - [#197856]) ([withings docs])
- Keep the Tesla Fleet export rule when the energy site omits it ([@varunbhandarii] - [#197857]) ([tesla_fleet docs])
- Update host on DHCP discovery in Palazzetti ([@dotvav] - [#197977]) ([palazzetti docs])
- Bump sofar-modbus to 0.33.2 ([@darkrain-nl] - [#198216]) ([sofar docs]) (dependency)
- Fix MySensors device removal for unloaded entries and stale devices ([@MartinHjelmare] - [#198073]) ([mysensors docs])
- Handle OSError during GoodWe setup as ConfigEntryNotReady ([@Yaraill] - [#198154]) ([goodwe docs])
- Allow ignored Victron BLE devices to be set up from the user flow ([@jaeminbird] - [#198200]) ([victron_ble docs])
- Load cached Roborock maps and defer API check when offline on startup ([@benrafshoon] - [#198054]) ([roborock docs])
- Handle Freebox disks and partitions that disappear ([@FredM67] - [#196936]) ([freebox docs])
- Render translated service errors before raising them to a caller thread ([@Humper] - [#197744]) ([python_script docs])
- Fix Lyric min/max temperature to follow the HVAC mode ([@Steve-Swingler] - [#196890]) ([lyric docs])
- Allow changing Enigma2 options while the receiver is unreachable ([@the-cyberspace] - [#197886]) ([enigma2 docs])
- Ignore the all-zero Refoss frame sent after a device reboot ([@udivankin] - [#197737]) ([refoss docs])
- Dynamically add Palazzetti temperature sensors discovered after setup ([@dotvav] - [#196949]) ([palazzetti docs])
- Add FGLair devices that come online after setup ([@fdcastel] - [#197412]) ([fujitsu_fglair docs])
- Raise translated errors for failed Hive commands ([@dsumeet14] - [#197832]) ([hive docs])
- Re-poll Sonos media position after transport changes ([@PeteRager] - [#197784]) ([sonos docs])
- Fix Anthropic repair flow for multiple subentries ([@Shulyaka] - [#196925]) ([anthropic docs])
- Stop Assist runs with blank text before the conversation agent ([@cpruijsen] - [#197981]) ([assist_pipeline docs])
- Don't resolve a kept Z-Wave JS device to the replacement node ([@MartinHjelmare] - [#197883]) ([zwave_js docs])
- Sort Marketplace releases newest first ([@marcomsousa] - [#197922]) ([marketplace docs])
- Don't block script.turn_on when the script mode refuses the run ([@akilhassane] - [#197402]) ([script docs])
- Check the Victron BLE key against the latest advertisement ([@varunbhandarii] - [#197838]) ([victron_ble docs])
- Key System Bridge battery sensors on their serial ([@timmo001] - [#198225]) ([system_bridge docs])
- Retry transient token errors in Volvo integration ([@thomasddn] - [#198253]) ([volvo docs])
- Fix restoring BTHome timestamp sensors ([@michaeltandy] - [#197998]) ([bthome docs])
- Fix Shelly thermostat setpoint change reloading the entry ([@thecode] - [#198278]) ([shelly docs])
- Add missing Miele steam oven, dishwasher and hood codes ([@steven-cardini] - [#198046]) ([miele docs])
- Unsubscribe the registry hook of a removed MQTT entity ([@jbouwh] - [#198247]) ([mqtt docs])
- Retry FRITZ!Box Tools setup on timeouts and parse errors ([@jvilhuber] - [#197930]) ([fritz docs])
- Fix Starlink entities going unavailable on slow dish replies ([@mastermc0] - [#196961]) ([starlink docs])
- Add the missing state for the Tractive scratch status sensor ([@bieniu] - [#198130]) ([tractive docs])
- Bump pydaikin to 2.24.4 ([@thorstenhornung1] - [#198350]) ([daikin docs]) (dependency)
- Exclude database files in config subdirectories from backups ([@iulianmac] - [#198148]) ([backup docs])
- Bump pylamarzocco to 2.6.1 ([@zweckj] - [#198440]) ([lamarzocco docs]) (dependency)
- Do not return duplicate days for daily forecasts ([@jdejaegh] - [#198435]) ([irm_kmi docs])
- Bump holidays to 0.111 ([@gjohansson-ST] - [#196487]) ([holiday docs]) ([workday docs]) (dependency)
- Bump pyjvcprojector to 2.2.0 ([@SteveEasley] - [#198459]) ([jvc_projector docs]) (dependency)
- Raise a translated error when a Sofar button or select write fails ([@darkrain-nl] - [#198520]) ([sofar docs])
- Retry JVC Projector setup when the projector is unreachable ([@SteveEasley] - [#198460]) ([jvc_projector docs])
- Restore HmIP-WGTC temperature and humidity sensors in HomematicIP Cloud ([@lackas] - [#198362]) ([homematicip_cloud docs])
- Fix Telegram bot actions on notify entities of an unloaded bot ([@Rustam751] - [#198477]) ([telegram_bot docs])
- Bump pyjvcprojector to 2.2.1 ([@SteveEasley] - [#198659]) ([jvc_projector docs]) (dependency)
- Bump pysqueezebox to 0.14.2 ([@rajlaud] - [#198643]) ([squeezebox docs]) (dependency)
- Bump pydaikin to 2.26.0 ([@thorstenhornung1] - [#198738]) ([daikin docs]) (dependency)
- Send at least 1% brightness to Bond lights ([@briandconnelly] - [#198838]) ([bond docs])
- Bump electrolux-group-developer-sdk to 0.7.2 ([@giovesoft] - [#198836]) ([electrolux docs]) (dependency)
- Clean up cancelled Victron GX setup ([@tomer-w] - [#198852]) ([victron_gx docs])
- Fix inverted Eco preset reporting for YoLink thermostats ([@matrixd2] - [#198797]) ([yolink docs])
- Leave Broadlink RF learning mode when no code is learned ([@DAB-LABS] - [#198741]) ([broadlink docs])
- Handle lock failures when the door is open in Matter ([@lboue] - [#198803]) ([matter docs])
- Keep the ZHA radio path when the adapter has no unique serial number ([@TheJulianJES] - [#198493]) ([zha docs])
- Report the Electric Kiwi next billing date as a date ([@Rustam751] - [#198707]) ([electric_kiwi docs])
- Apply the Wyoming info timeout to connecting ([@miguelangel-nubla] - [#198822]) ([wyoming docs])
- Round HomeKit Device light brightness to an integer ([@rtho782] - [#198712]) ([homekit_controller docs])
- Log the go2rtc server output in one entry ([@martin-s-a] - [#196841]) ([go2rtc docs])
- Fix utility_meter tariff sensors tracking the source more than once ([@dsumeet14] - [#198329]) ([utility_meter docs])
- Prevent utility meter readings being lost on tariff selector updates ([@dsumeet14] - [#198457]) ([utility_meter docs])
- Stop the stream worker when the stream never starts ([@jimen0] - [#198642]) ([stream docs])
- Fix Starlink usage sensors counting usage twice ([@mastermc0] - [#198674]) ([starlink docs])
- Wait for the UPnP IGD services of a booting FRITZ!Box ([@jvilhuber] - [#197927]) ([fritz docs])
- Fix decrypting backups with inner archives larger than 8 GiB ([@agners] - [#198677]) ([backup docs])
- Fix Touchline SL zones on a local schedule or time limit ([@hod25] - [#198617]) ([touchline_sl docs])
- Bump frontend to 20261125.7 ([@bramkragten] - [#198977]) ([frontend docs]) (dependency)
- Bump pynintendoparental to 2.7.2 ([@joostlek] - [#199049]) ([nintendo_parental_controls docs]) (dependency)

[#194441]: https://github.com/home-assistant/core/pull/194441
[#194608]: https://github.com/home-assistant/core/pull/194608
[#194721]: https://github.com/home-assistant/core/pull/194721
[#195251]: https://github.com/home-assistant/core/pull/195251
[#195673]: https://github.com/home-assistant/core/pull/195673
[#195890]: https://github.com/home-assistant/core/pull/195890
[#196487]: https://github.com/home-assistant/core/pull/196487
[#196758]: https://github.com/home-assistant/core/pull/196758
[#196768]: https://github.com/home-assistant/core/pull/196768
[#196824]: https://github.com/home-assistant/core/pull/196824
[#196826]: https://github.com/home-assistant/core/pull/196826
[#196828]: https://github.com/home-assistant/core/pull/196828
[#196841]: https://github.com/home-assistant/core/pull/196841
[#196879]: https://github.com/home-assistant/core/pull/196879
[#196890]: https://github.com/home-assistant/core/pull/196890
[#196925]: https://github.com/home-assistant/core/pull/196925
[#196936]: https://github.com/home-assistant/core/pull/196936
[#196949]: https://github.com/home-assistant/core/pull/196949
[#196951]: https://github.com/home-assistant/core/pull/196951
[#196961]: https://github.com/home-assistant/core/pull/196961
[#196967]: https://github.com/home-assistant/core/pull/196967
[#196984]: https://github.com/home-assistant/core/pull/196984
[#196993]: https://github.com/home-assistant/core/pull/196993
[#197002]: https://github.com/home-assistant/core/pull/197002
[#197003]: https://github.com/home-assistant/core/pull/197003
[#197033]: https://github.com/home-assistant/core/pull/197033
[#197168]: https://github.com/home-assistant/core/pull/197168
[#197172]: https://github.com/home-assistant/core/pull/197172
[#197190]: https://github.com/home-assistant/core/pull/197190
[#197195]: https://github.com/home-assistant/core/pull/197195
[#197236]: https://github.com/home-assistant/core/pull/197236
[#197350]: https://github.com/home-assistant/core/pull/197350
[#197372]: https://github.com/home-assistant/core/pull/197372
[#197402]: https://github.com/home-assistant/core/pull/197402
[#197412]: https://github.com/home-assistant/core/pull/197412
[#197416]: https://github.com/home-assistant/core/pull/197416
[#197417]: https://github.com/home-assistant/core/pull/197417
[#197459]: https://github.com/home-assistant/core/pull/197459
[#197482]: https://github.com/home-assistant/core/pull/197482
[#197494]: https://github.com/home-assistant/core/pull/197494
[#197495]: https://github.com/home-assistant/core/pull/197495
[#197496]: https://github.com/home-assistant/core/pull/197496
[#197536]: https://github.com/home-assistant/core/pull/197536
[#197628]: https://github.com/home-assistant/core/pull/197628
[#197671]: https://github.com/home-assistant/core/pull/197671
[#197715]: https://github.com/home-assistant/core/pull/197715
[#197733]: https://github.com/home-assistant/core/pull/197733
[#197737]: https://github.com/home-assistant/core/pull/197737
[#197744]: https://github.com/home-assistant/core/pull/197744
[#197784]: https://github.com/home-assistant/core/pull/197784
[#197797]: https://github.com/home-assistant/core/pull/197797
[#197805]: https://github.com/home-assistant/core/pull/197805
[#197832]: https://github.com/home-assistant/core/pull/197832
[#197838]: https://github.com/home-assistant/core/pull/197838
[#197856]: https://github.com/home-assistant/core/pull/197856
[#197857]: https://github.com/home-assistant/core/pull/197857
[#197865]: https://github.com/home-assistant/core/pull/197865
[#197866]: https://github.com/home-assistant/core/pull/197866
[#197867]: https://github.com/home-assistant/core/pull/197867
[#197869]: https://github.com/home-assistant/core/pull/197869
[#197870]: https://github.com/home-assistant/core/pull/197870
[#197883]: https://github.com/home-assistant/core/pull/197883
[#197885]: https://github.com/home-assistant/core/pull/197885
[#197886]: https://github.com/home-assistant/core/pull/197886
[#197891]: https://github.com/home-assistant/core/pull/197891
[#197893]: https://github.com/home-assistant/core/pull/197893
[#197898]: https://github.com/home-assistant/core/pull/197898
[#197899]: https://github.com/home-assistant/core/pull/197899
[#197922]: https://github.com/home-assistant/core/pull/197922
[#197927]: https://github.com/home-assistant/core/pull/197927
[#197930]: https://github.com/home-assistant/core/pull/197930
[#197941]: https://github.com/home-assistant/core/pull/197941
[#197948]: https://github.com/home-assistant/core/pull/197948
[#197964]: https://github.com/home-assistant/core/pull/197964
[#197972]: https://github.com/home-assistant/core/pull/197972
[#197977]: https://github.com/home-assistant/core/pull/197977
[#197981]: https://github.com/home-assistant/core/pull/197981
[#197994]: https://github.com/home-assistant/core/pull/197994
[#197998]: https://github.com/home-assistant/core/pull/197998
[#198000]: https://github.com/home-assistant/core/pull/198000
[#198014]: https://github.com/home-assistant/core/pull/198014
[#198015]: https://github.com/home-assistant/core/pull/198015
[#198022]: https://github.com/home-assistant/core/pull/198022
[#198027]: https://github.com/home-assistant/core/pull/198027
[#198046]: https://github.com/home-assistant/core/pull/198046
[#198048]: https://github.com/home-assistant/core/pull/198048
[#198054]: https://github.com/home-assistant/core/pull/198054
[#198059]: https://github.com/home-assistant/core/pull/198059
[#198068]: https://github.com/home-assistant/core/pull/198068
[#198073]: https://github.com/home-assistant/core/pull/198073
[#198084]: https://github.com/home-assistant/core/pull/198084
[#198085]: https://github.com/home-assistant/core/pull/198085
[#198103]: https://github.com/home-assistant/core/pull/198103
[#198113]: https://github.com/home-assistant/core/pull/198113
[#198130]: https://github.com/home-assistant/core/pull/198130
[#198148]: https://github.com/home-assistant/core/pull/198148
[#198154]: https://github.com/home-assistant/core/pull/198154
[#198192]: https://github.com/home-assistant/core/pull/198192
[#198200]: https://github.com/home-assistant/core/pull/198200
[#198216]: https://github.com/home-assistant/core/pull/198216
[#198225]: https://github.com/home-assistant/core/pull/198225
[#198247]: https://github.com/home-assistant/core/pull/198247
[#198253]: https://github.com/home-assistant/core/pull/198253
[#198278]: https://github.com/home-assistant/core/pull/198278
[#198329]: https://github.com/home-assistant/core/pull/198329
[#198350]: https://github.com/home-assistant/core/pull/198350
[#198362]: https://github.com/home-assistant/core/pull/198362
[#198435]: https://github.com/home-assistant/core/pull/198435
[#198440]: https://github.com/home-assistant/core/pull/198440
[#198457]: https://github.com/home-assistant/core/pull/198457
[#198459]: https://github.com/home-assistant/core/pull/198459
[#198460]: https://github.com/home-assistant/core/pull/198460
[#198477]: https://github.com/home-assistant/core/pull/198477
[#198493]: https://github.com/home-assistant/core/pull/198493
[#198520]: https://github.com/home-assistant/core/pull/198520
[#198617]: https://github.com/home-assistant/core/pull/198617
[#198642]: https://github.com/home-assistant/core/pull/198642
[#198643]: https://github.com/home-assistant/core/pull/198643
[#198659]: https://github.com/home-assistant/core/pull/198659
[#198674]: https://github.com/home-assistant/core/pull/198674
[#198677]: https://github.com/home-assistant/core/pull/198677
[#198707]: https://github.com/home-assistant/core/pull/198707
[#198712]: https://github.com/home-assistant/core/pull/198712
[#198738]: https://github.com/home-assistant/core/pull/198738
[#198741]: https://github.com/home-assistant/core/pull/198741
[#198797]: https://github.com/home-assistant/core/pull/198797
[#198803]: https://github.com/home-assistant/core/pull/198803
[#198822]: https://github.com/home-assistant/core/pull/198822
[#198836]: https://github.com/home-assistant/core/pull/198836
[#198838]: https://github.com/home-assistant/core/pull/198838
[#198852]: https://github.com/home-assistant/core/pull/198852
[#198977]: https://github.com/home-assistant/core/pull/198977
[#199049]: https://github.com/home-assistant/core/pull/199049
[@8666]: https://github.com/8666
[@BookCatKid]: https://github.com/BookCatKid
[@DAB-LABS]: https://github.com/DAB-LABS
[@FredM67]: https://github.com/FredM67
[@Humper]: https://github.com/Humper
[@InterferencePattern]: https://github.com/InterferencePattern
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@Nghiauet]: https://github.com/Nghiauet
[@PeteRager]: https://github.com/PeteRager
[@RaHehl]: https://github.com/RaHehl
[@Rustam751]: https://github.com/Rustam751
[@Shulyaka]: https://github.com/Shulyaka
[@Shutgun]: https://github.com/Shutgun
[@Steve-Swingler]: https://github.com/Steve-Swingler
[@SteveEasley]: https://github.com/SteveEasley
[@TheJulianJES]: https://github.com/TheJulianJES
[@Yaraill]: https://github.com/Yaraill
[@agners]: https://github.com/agners
[@akilhassane]: https://github.com/akilhassane
[@alexdonzel]: https://github.com/alexdonzel
[@andrew-codechimp]: https://github.com/andrew-codechimp
[@balloob]: https://github.com/balloob
[@balloobbot]: https://github.com/balloobbot
[@benrafshoon]: https://github.com/benrafshoon
[@bieniu]: https://github.com/bieniu
[@bramkragten]: https://github.com/bramkragten
[@briandconnelly]: https://github.com/briandconnelly
[@chandak-Shubham]: https://github.com/chandak-Shubham
[@chemelli74]: https://github.com/chemelli74
[@cpruijsen]: https://github.com/cpruijsen
[@darkrain-nl]: https://github.com/darkrain-nl
[@dermotduffy]: https://github.com/dermotduffy
[@dgomes]: https://github.com/dgomes
[@dotvav]: https://github.com/dotvav
[@dsumeet14]: https://github.com/dsumeet14
[@eddarmitage]: https://github.com/eddarmitage
[@edenhaus]: https://github.com/edenhaus
[@elupus]: https://github.com/elupus
[@emontnemery]: https://github.com/emontnemery
[@erwindouna]: https://github.com/erwindouna
[@fdcastel]: https://github.com/fdcastel
[@fredrike]: https://github.com/fredrike
[@giovesoft]: https://github.com/giovesoft
[@gjohansson-ST]: https://github.com/gjohansson-ST
[@guilhermekardoso]: https://github.com/guilhermekardoso
[@henningkerstan]: https://github.com/henningkerstan
[@hereiszepedro]: https://github.com/hereiszepedro
[@hod25]: https://github.com/hod25
[@iulianmac]: https://github.com/iulianmac
[@jaeminbird]: https://github.com/jaeminbird
[@jamesonuk]: https://github.com/jamesonuk
[@jbouwh]: https://github.com/jbouwh
[@jdejaegh]: https://github.com/jdejaegh
[@jimen0]: https://github.com/jimen0
[@joostlek]: https://github.com/joostlek
[@jvilhuber]: https://github.com/jvilhuber
[@kbx81]: https://github.com/kbx81
[@lackas]: https://github.com/lackas
[@lboue]: https://github.com/lboue
[@loydlobo7]: https://github.com/loydlobo7
[@luuuis]: https://github.com/luuuis
[@marcomsousa]: https://github.com/marcomsousa
[@martin-s-a]: https://github.com/martin-s-a
[@martinssipenko]: https://github.com/martinssipenko
[@mastermc0]: https://github.com/mastermc0
[@matrixd2]: https://github.com/matrixd2
[@mdz]: https://github.com/mdz
[@mezz64]: https://github.com/mezz64
[@michaeltandy]: https://github.com/michaeltandy
[@miguelangel-nubla]: https://github.com/miguelangel-nubla
[@niklasdoerfler]: https://github.com/niklasdoerfler
[@pipesmoker300]: https://github.com/pipesmoker300
[@rajlaud]: https://github.com/rajlaud
[@rtho782]: https://github.com/rtho782
[@rytilahti]: https://github.com/rytilahti
[@starkillerOG]: https://github.com/starkillerOG
[@steven-cardini]: https://github.com/steven-cardini
[@synesthesiam]: https://github.com/synesthesiam
[@the-cyberspace]: https://github.com/the-cyberspace
[@thecode]: https://github.com/thecode
[@thomasddn]: https://github.com/thomasddn
[@thomasgregg]: https://github.com/thomasgregg
[@thorstenhornung1]: https://github.com/thorstenhornung1
[@timmo001]: https://github.com/timmo001
[@tl-sl]: https://github.com/tl-sl
[@tomer-w]: https://github.com/tomer-w
[@twiesing]: https://github.com/twiesing
[@udivankin]: https://github.com/udivankin
[@varunbhandarii]: https://github.com/varunbhandarii
[@zubir2k]: https://github.com/zubir2k
[@zweckj]: https://github.com/zweckj
[alexa docs]: https://www.home-assistant.io/integrations/alexa/
[alexa_devices docs]: https://www.home-assistant.io/integrations/alexa_devices/
[anthropic docs]: https://www.home-assistant.io/integrations/anthropic/
[arcam_fmj docs]: https://www.home-assistant.io/integrations/arcam_fmj/
[assist_pipeline docs]: https://www.home-assistant.io/integrations/assist_pipeline/
[automation docs]: https://www.home-assistant.io/integrations/automation/
[backup docs]: https://www.home-assistant.io/integrations/backup/
[bond docs]: https://www.home-assistant.io/integrations/bond/
[broadlink docs]: https://www.home-assistant.io/integrations/broadlink/
[bthome docs]: https://www.home-assistant.io/integrations/bthome/
[caldav docs]: https://www.home-assistant.io/integrations/caldav/
[comelit docs]: https://www.home-assistant.io/integrations/comelit/
[conversation docs]: https://www.home-assistant.io/integrations/conversation/
[daikin docs]: https://www.home-assistant.io/integrations/daikin/
[devolo_home_network docs]: https://www.home-assistant.io/integrations/devolo_home_network/
[dexcom docs]: https://www.home-assistant.io/integrations/dexcom/
[ecovacs docs]: https://www.home-assistant.io/integrations/ecovacs/
[electric_kiwi docs]: https://www.home-assistant.io/integrations/electric_kiwi/
[electrolux docs]: https://www.home-assistant.io/integrations/electrolux/
[emby docs]: https://www.home-assistant.io/integrations/emby/
[emulated_hue docs]: https://www.home-assistant.io/integrations/emulated_hue/
[enigma2 docs]: https://www.home-assistant.io/integrations/enigma2/
[enocean docs]: https://www.home-assistant.io/integrations/enocean/
[esphome docs]: https://www.home-assistant.io/integrations/esphome/
[forecast_solar docs]: https://www.home-assistant.io/integrations/forecast_solar/
[freebox docs]: https://www.home-assistant.io/integrations/freebox/
[fritz docs]: https://www.home-assistant.io/integrations/fritz/
[frontend docs]: https://www.home-assistant.io/integrations/frontend/
[fujitsu_fglair docs]: https://www.home-assistant.io/integrations/fujitsu_fglair/
[fully_kiosk docs]: https://www.home-assistant.io/integrations/fully_kiosk/
[generic_thermostat docs]: https://www.home-assistant.io/integrations/generic_thermostat/
[go2rtc docs]: https://www.home-assistant.io/integrations/go2rtc/
[goodwe docs]: https://www.home-assistant.io/integrations/goodwe/
[google_assistant docs]: https://www.home-assistant.io/integrations/google_assistant/
[google_generative_ai_conversation docs]: https://www.home-assistant.io/integrations/google_generative_ai_conversation/
[hassio docs]: https://www.home-assistant.io/integrations/hassio/
[hive docs]: https://www.home-assistant.io/integrations/hive/
[holiday docs]: https://www.home-assistant.io/integrations/holiday/
[homeassistant_connect_zbt2 docs]: https://www.home-assistant.io/integrations/homeassistant_connect_zbt2/
[homeassistant_sky_connect docs]: https://www.home-assistant.io/integrations/homeassistant_sky_connect/
[homekit docs]: https://www.home-assistant.io/integrations/homekit/
[homekit_controller docs]: https://www.home-assistant.io/integrations/homekit_controller/
[homematicip_cloud docs]: https://www.home-assistant.io/integrations/homematicip_cloud/
[hp_printer docs]: https://www.home-assistant.io/integrations/hp_printer/
[icloud docs]: https://www.home-assistant.io/integrations/icloud/
[integration docs]: https://www.home-assistant.io/integrations/integration/
[irm_kmi docs]: https://www.home-assistant.io/integrations/irm_kmi/
[jvc_projector docs]: https://www.home-assistant.io/integrations/jvc_projector/
[lamarzocco docs]: https://www.home-assistant.io/integrations/lamarzocco/
[lyric docs]: https://www.home-assistant.io/integrations/lyric/
[marketplace docs]: https://www.home-assistant.io/integrations/marketplace/
[matter docs]: https://www.home-assistant.io/integrations/matter/
[media_player docs]: https://www.home-assistant.io/integrations/media_player/
[meteoalarm docs]: https://www.home-assistant.io/integrations/meteoalarm/
[miele docs]: https://www.home-assistant.io/integrations/miele/
[mqtt docs]: https://www.home-assistant.io/integrations/mqtt/
[mysensors docs]: https://www.home-assistant.io/integrations/mysensors/
[nintendo_parental_controls docs]: https://www.home-assistant.io/integrations/nintendo_parental_controls/
[omie docs]: https://www.home-assistant.io/integrations/omie/
[palazzetti docs]: https://www.home-assistant.io/integrations/palazzetti/
[plex docs]: https://www.home-assistant.io/integrations/plex/
[prusalink docs]: https://www.home-assistant.io/integrations/prusalink/
[python_script docs]: https://www.home-assistant.io/integrations/python_script/
[refoss docs]: https://www.home-assistant.io/integrations/refoss/
[reolink docs]: https://www.home-assistant.io/integrations/reolink/
[ring docs]: https://www.home-assistant.io/integrations/ring/
[roborock docs]: https://www.home-assistant.io/integrations/roborock/
[roon docs]: https://www.home-assistant.io/integrations/roon/
[script docs]: https://www.home-assistant.io/integrations/script/
[shelly docs]: https://www.home-assistant.io/integrations/shelly/
[smarttub docs]: https://www.home-assistant.io/integrations/smarttub/
[smarty docs]: https://www.home-assistant.io/integrations/smarty/
[smlight docs]: https://www.home-assistant.io/integrations/smlight/
[sofar docs]: https://www.home-assistant.io/integrations/sofar/
[sonos docs]: https://www.home-assistant.io/integrations/sonos/
[squeezebox docs]: https://www.home-assistant.io/integrations/squeezebox/
[starlink docs]: https://www.home-assistant.io/integrations/starlink/
[stream docs]: https://www.home-assistant.io/integrations/stream/
[switcher_kis docs]: https://www.home-assistant.io/integrations/switcher_kis/
[synology_dsm docs]: https://www.home-assistant.io/integrations/synology_dsm/
[system_bridge docs]: https://www.home-assistant.io/integrations/system_bridge/
[telegram_bot docs]: https://www.home-assistant.io/integrations/telegram_bot/
[template docs]: https://www.home-assistant.io/integrations/template/
[tesla_fleet docs]: https://www.home-assistant.io/integrations/tesla_fleet/
[touchline_sl docs]: https://www.home-assistant.io/integrations/touchline_sl/
[tplink docs]: https://www.home-assistant.io/integrations/tplink/
[tractive docs]: https://www.home-assistant.io/integrations/tractive/
[utility_meter docs]: https://www.home-assistant.io/integrations/utility_meter/
[v2c docs]: https://www.home-assistant.io/integrations/v2c/
[victron_ble docs]: https://www.home-assistant.io/integrations/victron_ble/
[victron_gx docs]: https://www.home-assistant.io/integrations/victron_gx/
[vitesy docs]: https://www.home-assistant.io/integrations/vitesy/
[vodafone_station docs]: https://www.home-assistant.io/integrations/vodafone_station/
[voice_support docs]: https://www.home-assistant.io/integrations/voice_support/
[volvo docs]: https://www.home-assistant.io/integrations/volvo/
[webostv docs]: https://www.home-assistant.io/integrations/webostv/
[withings docs]: https://www.home-assistant.io/integrations/withings/
[workday docs]: https://www.home-assistant.io/integrations/workday/
[wyoming docs]: https://www.home-assistant.io/integrations/wyoming/
[xiaomi_miio docs]: https://www.home-assistant.io/integrations/xiaomi_miio/
[yolink docs]: https://www.home-assistant.io/integrations/yolink/
[zha docs]: https://www.home-assistant.io/integrations/zha/
[zwave_js docs]: https://www.home-assistant.io/integrations/zwave_js/

### 2026.12.2 - 2026-12-10
Source: https://github.com/home-assistant/core/releases/tag/2026.12.2

- Fix deprecated climate attribute use in Fujitsu Infrared ([@epenet] - [#197385]) ([fujitsu_infrared docs])
- Bump onvif_parsers to 3.3.1 ([@jterrace] - [#195187]) ([onvif docs]) (dependency)
- Fix Minut Point device version fields ([@BookCatKid] - [#196774]) ([point docs])
- Bump aiohpprinter to 3.8.0 ([@chemelli74] - [#197200]) ([hp_printer docs]) (dependency)
- Bump pysmlight to v0.6.3 ([@tl-sl] - [#196942]) ([smlight docs]) (dependency)
- Bump sense-energy to 0.15.1 ([@kbickar] - [#197034]) ([emulated_kasa docs]) ([sense docs]) (dependency)
- Bump aioanylist to 1.0.4 ([@BookCatKid] - [#196987]) ([any_list docs]) (dependency)
- Update aioairzone to v1.1.2 ([@Noltari] - [#195359]) ([airzone docs]) (dependency)
- Bump aioairzone to 1.1.3 ([@Noltari] - [#196124]) ([airzone docs]) (dependency)
- Update aioairzone to v1.2.0 ([@Noltari] - [#196835]) ([airzone docs]) (dependency)
- Update aioairzone to v1.2.1 ([@Noltari] - [#197325]) ([airzone docs]) (dependency)
- Fix deprecated water heater attribute use in Google Assistant ([@epenet] - [#197384]) ([google_assistant docs])
- Don't cancel pending Google sync when sending a notification ([@javitonino] - [#197514]) ([google_assistant docs])
- Bump onedrive-personal-sdk to 0.2.1 ([@zweckj] - [#197546]) ([onedrive docs]) ([onedrive_for_business docs]) (dependency)
- Bump aioamazondevices to 18.1.0 ([@chemelli74] - [#197549]) ([alexa_devices docs]) (dependency)
- Bump aiowebdav2 to 1.0.4 ([@jpbede] - [#197570]) ([webdav docs]) (dependency)
- Try to resync devices on 404 when reporting state ([@javitonino] - [#197513]) ([cloud docs])
- Bump asusrouter to 1.21.4 ([@Vaskivskyi] - [#197333]) ([asuswrt docs])
- Bump aiohpprinter to 3.9.0 ([@chemelli74] - [#197695]) ([hp_printer docs]) (dependency)
- Bump midea-local to 15.5.0 ([@chemelli74] - [#197694]) ([midea docs]) (dependency)
- Bump aiovitesy to 1.4.9 ([@chemelli74] - [#197692]) ([vitesy docs]) (dependency)
- Bump aiocomelit to 3.0.2 ([@chemelli74] - [#197693]) ([comelit docs]) (dependency)
- Use own client session in MELCloud Home ([@erwindouna] - [#197682]) ([melcloud_home docs])
- Default zero ESPHome voice volume_multiplier to 1.0 ([@TrueWLAN] - [#194857]) ([esphome docs])
- Stop tracking a deleted disabled MQTT entity ([@jbouwh] - [#197678]) ([mqtt docs])
- Update MQTT entity discovery data only after an accepted update ([@jbouwh] - [#197679]) ([mqtt docs])
- Fix laundrify reauth flow not storing the new access token ([@xLarry] - [#197405]) ([laundrify docs])
- Fix MQTT device discovery skipping components after a queued update ([@jbouwh] - [#197663]) ([mqtt docs])
- Keep the MQTT device while it has disabled entities ([@jbouwh] - [#197676]) ([mqtt docs])
- Bump aioamazondevices to 18.1.2 ([@chemelli74] - [#197764]) ([alexa_devices docs]) (dependency)
- Use meteorjson as a drop-in replacement for orjson ([@frenck] - [#197772]) (dependency)

[#194857]: https://github.com/home-assistant/core/pull/194857
[#195187]: https://github.com/home-assistant/core/pull/195187
[#195359]: https://github.com/home-assistant/core/pull/195359
[#196124]: https://github.com/home-assistant/core/pull/196124
[#196774]: https://github.com/home-assistant/core/pull/196774
[#196835]: https://github.com/home-assistant/core/pull/196835
[#196942]: https://github.com/home-assistant/core/pull/196942
[#196987]: https://github.com/home-assistant/core/pull/196987
[#197034]: https://github.com/home-assistant/core/pull/197034
[#197200]: https://github.com/home-assistant/core/pull/197200
[#197325]: https://github.com/home-assistant/core/pull/197325
[#197333]: https://github.com/home-assistant/core/pull/197333
[#197384]: https://github.com/home-assistant/core/pull/197384
[#197385]: https://github.com/home-assistant/core/pull/197385
[#197405]: https://github.com/home-assistant/core/pull/197405
[#197513]: https://github.com/home-assistant/core/pull/197513
[#197514]: https://github.com/home-assistant/core/pull/197514
[#197546]: https://github.com/home-assistant/core/pull/197546
[#197549]: https://github.com/home-assistant/core/pull/197549
[#197570]: https://github.com/home-assistant/core/pull/197570
[#197663]: https://github.com/home-assistant/core/pull/197663
[#197676]: https://github.com/home-assistant/core/pull/197676
[#197678]: https://github.com/home-assistant/core/pull/197678
[#197679]: https://github.com/home-assistant/core/pull/197679
[#197682]: https://github.com/home-assistant/core/pull/197682
[#197692]: https://github.com/home-assistant/core/pull/197692
[#197693]: https://github.com/home-assistant/core/pull/197693
[#197694]: https://github.com/home-assistant/core/pull/197694
[#197695]: https://github.com/home-assistant/core/pull/197695
[#197764]: https://github.com/home-assistant/core/pull/197764
[#197772]: https://github.com/home-assistant/core/pull/197772
[@BookCatKid]: https://github.com/BookCatKid
[@Noltari]: https://github.com/Noltari
[@TrueWLAN]: https://github.com/TrueWLAN
[@Vaskivskyi]: https://github.com/Vaskivskyi
[@chemelli74]: https://github.com/chemelli74
[@epenet]: https://github.com/epenet
[@erwindouna]: https://github.com/erwindouna
[@frenck]: https://github.com/frenck
[@javitonino]: https://github.com/javitonino
[@jbouwh]: https://github.com/jbouwh
[@jpbede]: https://github.com/jpbede
[@jterrace]: https://github.com/jterrace
[@kbickar]: https://github.com/kbickar
[@tl-sl]: https://github.com/tl-sl
[@xLarry]: https://github.com/xLarry
[@zweckj]: https://github.com/zweckj
[airzone docs]: https://www.home-assistant.io/integrations/airzone/
[alexa_devices docs]: https://www.home-assistant.io/integrations/alexa_devices/
[any_list docs]: https://www.home-assistant.io/integrations/any_list/
[asuswrt docs]: https://www.home-assistant.io/integrations/asuswrt/
[cloud docs]: https://www.home-assistant.io/integrations/cloud/
[comelit docs]: https://www.home-assistant.io/integrations/comelit/
[emulated_kasa docs]: https://www.home-assistant.io/integrations/emulated_kasa/
[esphome docs]: https://www.home-assistant.io/integrations/esphome/
[fujitsu_infrared docs]: https://www.home-assistant.io/integrations/fujitsu_infrared/
[google_assistant docs]: https://www.home-assistant.io/integrations/google_assistant/
[hp_printer docs]: https://www.home-assistant.io/integrations/hp_printer/
[laundrify docs]: https://www.home-assistant.io/integrations/laundrify/
[melcloud_home docs]: https://www.home-assistant.io/integrations/melcloud_home/
[midea docs]: https://www.home-assistant.io/integrations/midea/
[mqtt docs]: https://www.home-assistant.io/integrations/mqtt/
[onedrive docs]: https://www.home-assistant.io/integrations/onedrive/
[onedrive_for_business docs]: https://www.home-assistant.io/integrations/onedrive_for_business/
[onvif docs]: https://www.home-assistant.io/integrations/onvif/
[point docs]: https://www.home-assistant.io/integrations/point/
[sense docs]: https://www.home-assistant.io/integrations/sense/
[smlight docs]: https://www.home-assistant.io/integrations/smlight/
[vitesy docs]: https://www.home-assistant.io/integrations/vitesy/
[webdav docs]: https://www.home-assistant.io/integrations/webdav/

### 2026.12.1 - 2026-12-07
Source: https://github.com/home-assistant/core/releases/tag/2026.12.1

- Bump bosch-shc-camera-client to 0.8.3 ([@mosandlt] - [#193834]) ([bosch_smart_camera docs]) (dependency)
- Update ghcr.io/alexxit/go2rtc Docker tag to v1.10.0 (@renovatebot - [#195428]) ([go2rtc docs]) (dependency)
- Log the reason when the Bosch Smart Camera list request fails ([@mosandlt] - [#195784]) ([bosch_smart_camera docs])
- Fix missing SwitchBot Cloud remotes ([@XiaoLing-git] - [#196289]) ([switchbot_cloud docs])
- Show the Shelly logo on media browser folders ([@balloob] - [#196251]) ([shelly docs])
- Remove empty street names from Waze Travel Time filters ([@cpruijsen] - [#196334]) ([waze_travel_time docs])
- Recover iCloud sessions rejected during setup ([@timlaing] - [#194535]) ([icloud docs])
- Restore template cover tilt options ([@Petro31] - [#196133]) ([template docs])
- Bump aioproxmox for ProxmoxVE to 0.2.0 ([@CoMPaTech] - [#195276]) ([proxmoxve docs]) (dependency)
- Bump aioproxmox to 0.2.1 ([@CoMPaTech] - [#196350]) ([proxmoxve docs]) (dependency)
- Handle every tool call delta in a llama.cpp stream chunk ([@cpruijsen] - [#195880]) ([llama_cpp docs])
- Create Teslemetry grid services power sensor from site info ([@Bre77] - [#195950]) ([teslemetry docs])
- Only prefix KNX suggestion names shared between devices ([@farmio] - [#196301]) ([knx docs])
- Fix eufy light and switch power state type for protobuf v7 ([@jlclarkrx] - [#196231]) ([eufy docs])
- Bump aiohue to 4.9.3 ([@marcelveldt] - [#196233]) ([hue docs]) (dependency)
- Fix RuntimeError on Motionblinds close ([@starkillerOG] - [#196364]) ([motion_blinds docs])
- Fix minimum brightness step value in light action selector ([@chvogel] - [#196227]) ([light docs])
- Fetch older Withings readings for sensors without a value ([@somansch] - [#196207]) ([withings docs])
- Add invalid_auth exception translation to Nintendo Parental Controls ([@joostlek] - [#196375]) ([nintendo_parental_controls docs])
- Allow setting up the Telldus Live local API again ([@gjohansson-ST] - [#196491]) ([tellduslive docs])
- Play media on the selected Music Assistant player when it is in a group ([@marcelveldt] - [#192013]) ([music_assistant docs])
- Bump python-hotspring to 5.0.2 ([@Moustachauve] - [#196529]) ([hotspring docs]) (dependency)
- Report MIME types when browsing iCloud media ([@balloobbot] - [#196495]) ([icloud docs])
- Accept apps_local archive name for the local add-ons folder in backups ([@DigoArj] - [#196511]) ([backup docs])
- Fix stale Ambient Weather Station values when a sensor key is missing ([@gmann14] - [#196378]) ([ambient_station docs])
- Don't let numeric state trigger overwrite the trace of other runs ([@Mieoin] - [#195948]) ([homeassistant docs])
- Mark Freebox entities unavailable while the router cannot be updated ([@ghidosoft] - [#196603]) ([freebox docs])
- Make find_paths_unserializable_data terminate on circular data ([@emontnemery] - [#196432])
- Make Matter contact sensor the device's primary entity ([@lboue] - [#196268]) ([matter docs])
- Bump knx-frontend to 2026.12.3.95500 ([@farmio] - [#196345]) ([knx docs]) (dependency)
- Bump frontend to 20261125.5 ([@bramkragten] - [#196663]) ([frontend docs]) (dependency)
- Suggest a KNX channel once for multiple platforms ([@farmio] - [#196317]) ([knx docs])
- Use display_name for Roborock water_box_mode select options ([@allenporter] - [#191300]) ([roborock docs])
- Bump python-homewizard-energy to 10.4.1 ([@lexpostma] - [#195759]) ([homewizard docs]) (dependency)
- Bump aioipp to 0.22.0 ([@brianegge] - [#195833]) ([ipp docs]) (dependency)
- Explain TLS failures in the IPP config flow ([@brianegge] - [#195834]) ([ipp docs])
- Fix UniFi device temperature scaling ([@Kane610] - [#196762]) ([unifi docs])
- Fix Alexa Devices to-do items added by voice showing last ([@ApocalypseMike] - [#196769]) ([alexa_devices docs])
- Bump DoorBirdPy to 3.0.14 ([@pierrenicolasr] - [#196805]) ([doorbird docs]) (dependency)
- Bump python-duco-connectivity to 0.19.0 ([@ronaldvdmeer] - [#196803]) ([duco docs]) (dependency)
- Fix Xbox storage sensors when a console is removed ([@scardus] - [#196870]) ([xbox docs])
- Bump pyEmby to 1.11 ([@mezz64] - [#196861]) ([emby docs]) (dependency)
- Bump python-picnic-api2 to 2.0.4 and store a device ID per config entry ([@codesalatdev] - [#196856]) ([picnic docs]) (dependency)
- Bump solarlog_cli to 0.7.4 ([@dontinelli] - [#196834]) ([solarlog docs]) (dependency)
- Add new LG TV codes to LG Infrared ([@abmantis] - [#195536]) ([lg_infrared docs])
- Fall back to older TLS cipher suites for IPPS printers that need them ([@brianegge] - [#195628]) ([ipp docs])
- Fix MQTT losing all subscriptions after a wildcard unsubscribe race ([@pcc0x] - [#196903]) ([mqtt docs])
- Bump aioswitcher to 6.8.0 ([@thecode] - [#197015]) ([switcher_kis docs]) (dependency)
- Bump aioshelly to 14.8.0 ([@thecode] - [#197013]) ([shelly docs]) (dependency)
- Update Shelly RPC cover position support when calibration changes ([@thecode] - [#196788]) ([shelly docs])
- Avoid Telldus per-device info requests during discovery ([@ToBPower] - [#190901]) ([tellduslive docs])
- Fix IoTaWatt power factor sensor crashing without a value ([@jyavenard] - [#197010]) ([iotawatt docs])
- Bump aioimmich to 0.19.0 ([@mib1185] - [#196940]) ([immich docs]) (dependency)
- Bump reolink_aio to 0.23.3 ([@starkillerOG] - [#197086]) ([reolink docs]) (dependency)
- Update infrared-protocols to 10.9.0 (@renovatebot - [#196621]) ([infrared docs]) (dependency)
- Fix CI failure caused by obsolete Kodi dependency exception ([@BookCatKid] - [#196775])

[#190901]: https://github.com/home-assistant/core/pull/190901
[#191300]: https://github.com/home-assistant/core/pull/191300
[#192013]: https://github.com/home-assistant/core/pull/192013
[#193834]: https://github.com/home-assistant/core/pull/193834
[#194535]: https://github.com/home-assistant/core/pull/194535
[#195276]: https://github.com/home-assistant/core/pull/195276
[#195428]: https://github.com/home-assistant/core/pull/195428
[#195536]: https://github.com/home-assistant/core/pull/195536
[#195628]: https://github.com/home-assistant/core/pull/195628
[#195759]: https://github.com/home-assistant/core/pull/195759
[#195784]: https://github.com/home-assistant/core/pull/195784
[#195833]: https://github.com/home-assistant/core/pull/195833
[#195834]: https://github.com/home-assistant/core/pull/195834
[#195880]: https://github.com/home-assistant/core/pull/195880
[#195948]: https://github.com/home-assistant/core/pull/195948
[#195950]: https://github.com/home-assistant/core/pull/195950
[#196133]: https://github.com/home-assistant/core/pull/196133
[#196207]: https://github.com/home-assistant/core/pull/196207
[#196227]: https://github.com/home-assistant/core/pull/196227
[#196231]: https://github.com/home-assistant/core/pull/196231
[#196233]: https://github.com/home-assistant/core/pull/196233
[#196251]: https://github.com/home-assistant/core/pull/196251
[#196268]: https://github.com/home-assistant/core/pull/196268
[#196289]: https://github.com/home-assistant/core/pull/196289
[#196301]: https://github.com/home-assistant/core/pull/196301
[#196317]: https://github.com/home-assistant/core/pull/196317
[#196334]: https://github.com/home-assistant/core/pull/196334
[#196345]: https://github.com/home-assistant/core/pull/196345
[#196350]: https://github.com/home-assistant/core/pull/196350
[#196364]: https://github.com/home-assistant/core/pull/196364
[#196375]: https://github.com/home-assistant/core/pull/196375
[#196378]: https://github.com/home-assistant/core/pull/196378
[#196432]: https://github.com/home-assistant/core/pull/196432
[#196491]: https://github.com/home-assistant/core/pull/196491
[#196495]: https://github.com/home-assistant/core/pull/196495
[#196511]: https://github.com/home-assistant/core/pull/196511
[#196529]: https://github.com/home-assistant/core/pull/196529
[#196603]: https://github.com/home-assistant/core/pull/196603
[#196621]: https://github.com/home-assistant/core/pull/196621
[#196663]: https://github.com/home-assistant/core/pull/196663
[#196762]: https://github.com/home-assistant/core/pull/196762
[#196769]: https://github.com/home-assistant/core/pull/196769
[#196775]: https://github.com/home-assistant/core/pull/196775
[#196788]: https://github.com/home-assistant/core/pull/196788
[#196803]: https://github.com/home-assistant/core/pull/196803
[#196805]: https://github.com/home-assistant/core/pull/196805
[#196834]: https://github.com/home-assistant/core/pull/196834
[#196856]: https://github.com/home-assistant/core/pull/196856
[#196861]: https://github.com/home-assistant/core/pull/196861
[#196870]: https://github.com/home-assistant/core/pull/196870
[#196903]: https://github.com/home-assistant/core/pull/196903
[#196940]: https://github.com/home-assistant/core/pull/196940
[#197010]: https://github.com/home-assistant/core/pull/197010
[#197013]: https://github.com/home-assistant/core/pull/197013
[#197015]: https://github.com/home-assistant/core/pull/197015
[#197086]: https://github.com/home-assistant/core/pull/197086
[@ApocalypseMike]: https://github.com/ApocalypseMike
[@BookCatKid]: https://github.com/BookCatKid
[@Bre77]: https://github.com/Bre77
[@CoMPaTech]: https://github.com/CoMPaTech
[@DigoArj]: https://github.com/DigoArj
[@Kane610]: https://github.com/Kane610
[@Mieoin]: https://github.com/Mieoin
[@Moustachauve]: https://github.com/Moustachauve
[@Petro31]: https://github.com/Petro31
[@ToBPower]: https://github.com/ToBPower
[@XiaoLing-git]: https://github.com/XiaoLing-git
[@abmantis]: https://github.com/abmantis
[@allenporter]: https://github.com/allenporter
[@balloob]: https://github.com/balloob
[@balloobbot]: https://github.com/balloobbot
[@bramkragten]: https://github.com/bramkragten
[@brianegge]: https://github.com/brianegge
[@chvogel]: https://github.com/chvogel
[@codesalatdev]: https://github.com/codesalatdev
[@cpruijsen]: https://github.com/cpruijsen
[@dontinelli]: https://github.com/dontinelli
[@emontnemery]: https://github.com/emontnemery
[@farmio]: https://github.com/farmio
[@ghidosoft]: https://github.com/ghidosoft
[@gjohansson-ST]: https://github.com/gjohansson-ST
[@gmann14]: https://github.com/gmann14
[@jlclarkrx]: https://github.com/jlclarkrx
[@joostlek]: https://github.com/joostlek
[@jyavenard]: https://github.com/jyavenard
[@lboue]: https://github.com/lboue
[@lexpostma]: https://github.com/lexpostma
[@marcelveldt]: https://github.com/marcelveldt
[@mezz64]: https://github.com/mezz64
[@mib1185]: https://github.com/mib1185
[@mosandlt]: https://github.com/mosandlt
[@pcc0x]: https://github.com/pcc0x
[@pierrenicolasr]: https://github.com/pierrenicolasr
[@ronaldvdmeer]: https://github.com/ronaldvdmeer
[@scardus]: https://github.com/scardus
[@somansch]: https://github.com/somansch
[@starkillerOG]: https://github.com/starkillerOG
[@thecode]: https://github.com/thecode
[@timlaing]: https://github.com/timlaing
[alexa_devices docs]: https://www.home-assistant.io/integrations/alexa_devices/
[ambient_station docs]: https://www.home-assistant.io/integrations/ambient_station/
[backup docs]: https://www.home-assistant.io/integrations/backup/
[bosch_smart_camera docs]: https://www.home-assistant.io/integrations/bosch_smart_camera/
[doorbird docs]: https://www.home-assistant.io/integrations/doorbird/
[duco docs]: https://www.home-assistant.io/integrations/duco/
[emby docs]: https://www.home-assistant.io/integrations/emby/
[eufy docs]: https://www.home-assistant.io/integrations/eufy/
[freebox docs]: https://www.home-assistant.io/integrations/freebox/
[frontend docs]: https://www.home-assistant.io/integrations/frontend/
[go2rtc docs]: https://www.home-assistant.io/integrations/go2rtc/
[homeassistant docs]: https://www.home-assistant.io/integrations/homeassistant/
[homewizard docs]: https://www.home-assistant.io/integrations/homewizard/
[hotspring docs]: https://www.home-assistant.io/integrations/hotspring/
[hue docs]: https://www.home-assistant.io/integrations/hue/
[icloud docs]: https://www.home-assistant.io/integrations/icloud/
[immich docs]: https://www.home-assistant.io/integrations/immich/
[infrared docs]: https://www.home-assistant.io/integrations/infrared/
[iotawatt docs]: https://www.home-assistant.io/integrations/iotawatt/
[ipp docs]: https://www.home-assistant.io/integrations/ipp/
[knx docs]: https://www.home-assistant.io/integrations/knx/
[lg_infrared docs]: https://www.home-assistant.io/integrations/lg_infrared/
[light docs]: https://www.home-assistant.io/integrations/light/
[llama_cpp docs]: https://www.home-assistant.io/integrations/llama_cpp/
[matter docs]: https://www.home-assistant.io/integrations/matter/
[motion_blinds docs]: https://www.home-assistant.io/integrations/motion_blinds/
[mqtt docs]: https://www.home-assistant.io/integrations/mqtt/
[music_assistant docs]: https://www.home-assistant.io/integrations/music_assistant/
[nintendo_parental_controls docs]: https://www.home-assistant.io/integrations/nintendo_parental_controls/
[picnic docs]: https://www.home-assistant.io/integrations/picnic/
[proxmoxve docs]: https://www.home-assistant.io/integrations/proxmoxve/
[reolink docs]: https://www.home-assistant.io/integrations/reolink/
[roborock docs]: https://www.home-assistant.io/integrations/roborock/
[shelly docs]: https://www.home-assistant.io/integrations/shelly/
[solarlog docs]: https://www.home-assistant.io/integrations/solarlog/
[switchbot_cloud docs]: https://www.home-assistant.io/integrations/switchbot_cloud/
[switcher_kis docs]: https://www.home-assistant.io/integrations/switcher_kis/
[tellduslive docs]: https://www.home-assistant.io/integrations/tellduslive/
[template docs]: https://www.home-assistant.io/integrations/template/
[teslemetry docs]: https://www.home-assistant.io/integrations/teslemetry/
[unifi docs]: https://www.home-assistant.io/integrations/unifi/
[waze_travel_time docs]: https://www.home-assistant.io/integrations/waze_travel_time/
[withings docs]: https://www.home-assistant.io/integrations/withings/
[xbox docs]: https://www.home-assistant.io/integrations/xbox/

### 2026.12.0 - 2026-12-02
Source: https://github.com/home-assistant/core/releases/tag/2026.12.0

Home Assistant 2026.12 is here! 🎉

Read all about it in the [release notes](https://www.home-assistant.io/blog/2026/12/02/release-202612/).

- 15 new integrations
- 5,111 pull requests by 626 people
- [Full changelog](https://www.home-assistant.io/changelogs/core-2026.12)

Enjoy the release!

### 2026.12.0b7 (pre-release) - 2026-12-02
Source: https://github.com/home-assistant/core/releases/tag/2026.12.0b7

- Refactor here_travel_time test_sensor setup (@eifinger - #194996)
- Fix Assist volume up and down for step-only media players (@balloob - #195924)
- Handle a refused grant in Nintendo add_bonus_time action (@theSiegs - #195914)
- Fix universal media player state after reload (@felipecrs - #195717)
- Fix clearing Nmap Tracker exclusions (@cnotin - #195684)
- Keep PECO outage sensors available when the map alert can't be fetched (@neilbrookins - #195913)
- Refuse Whirlpool oven cook mode changes while cooking (@armandkd - #195882)
- Pass Wyoming satellite audio settings to the pipeline (@synesthesiam - #195887)
- Add missing Miele dryer codes (@astrandb - #196002)
- Bump frontend to 20261125.4 (@bramkragten - #196029)

### 2026.12.0b6 (pre-release) - 2026-12-02
Source: https://github.com/home-assistant/core/releases/tag/2026.12.0b6

- Add uid to the unique_id of Shelly IR code button (@bieniu - #195894)
- Bump ZHA to 2.5.2 and zha-quirks to 2.5.1 (@TheJulianJES - #195925)
- Ignore Shelly RPC call errors stopping the BLE scanner on unload (@thecode - #195952)
- Fix Shelly diagnostics when the device is not initialized (@thecode - #195967)
- Handle Shelly RPC call errors when running connected events (@thecode - #195972)
- Bump frontend to 20261125.3 (@bramkragten - #195996)

### 2026.12.0b5 (pre-release) - 2026-12-02
Source: https://github.com/home-assistant/core/releases/tag/2026.12.0b5

- Update pydantic to 2.14.4 (@renovate[bot] - #194911)

### 2026.12.0b4 (pre-release) - 2026-12-01
Source: https://github.com/home-assistant/core/releases/tag/2026.12.0b4

- Bump aiohpprinter to 3.7.1 (@chemelli74 - #195588)
- Record interrupted wake word verification in Assist run traces (@balloob - #195373)
- Fix setting the tilt position of acmeda covers (@epenet - #195520)
- Clamp Prana fan percentage to 100 (@prana-dev-official - #195546)
- Fix unload callback leak in Squeezebox player discovery (@peteS-UK - #195036)
- Fix HomeKit camera audio packet size for remote streaming (@virgafox - #195591)
- Fix first here_travel_time reading after startup (@eifinger - #195457)
- Bump pytouchlinesl to 0.6.2 (@jnsgruk - #195491)
- Bump aioamazondevices to 18.0.04 (@jamesonuk - #195604)
- Reload Xbox only on subentry change (@scardus - #181228)
- Power on LED BLE lights before setting colour or brightness (@8none1 - #194147)
- Update frontend to 20261125.2 (@bramkragten - #195624)
- Bump aiowebostv to 2.0.1 (@thecode - #195629)
- Set assumed state on webOS TV screen switch (@thecode - #195630)
- Fix homee light always reporting HS color mode (@surajvelip - #189297)
- Make the Overkiz tilt-only venetian blind a tilt cover (@bramkragten - #194732)
- Assume the state of Overkiz covers without state feedback (@bramkragten - #194737)
- Send removed attributes and entities to ESPHome as None (@balloobbot - #195189)
- Retry AlarmDecoder connects that fail on the first write (@pleasantone - #195709)
- Fix stale restored here_travel_time readings (@eifinger - #195671)
- Only reload switchbot config entries when options change (@joostlek - #195701)
- Add capabilities to entity selector filter and use it for button triggers (@arturpragacz - #194794)
- Bump midea-local to 15.4.0 (@chemelli74 - #195804)
- Refresh MQTT YAML issues by a list of issue prefixes (@jbouwh - #195801)
- Fix isinstance checks with deprecated UndefinedType alias (@arturpragacz - #195803)
- Warn about deprecated constants only once per caller (@arturpragacz - #195805)
- Refresh the deprecated tilt values issue of MQTT cover on reload (@jbouwh - #195809)
- Unsubscribe MQTT topics removed by a discovery update (@jbouwh - #195766)
- Bump aiomelcloudhome to 0.3.3 (@erwindouna - #195839)
- Add tilt position options to template cover (@Petro31 - #194770)
- Skip hosts update in FRITZ!Box tools when mesh topology is not accessible (@mib1185 - #192601)
- Deprecate unverified SSL downloads by default in Telegram bot (@MartinHjelmare - #195700)
- Skip System Monitor battery entities on hosts without a battery (@cpruijsen - #195840)
- Keep a stable IP address on HomeWizard zeroconf discovery (@lexpostma - #195761)
- Bump hassil to 3.13.1 (@synesthesiam - #195679)
- Bump intents to 2026.12.1 (@synesthesiam - #195845)
- Move llama.cpp chat initialization off the event loop (@ltechdnb - #195244)
- Restart Wyoming satellite pipeline after errors following a wake word (@synesthesiam - #192999)
- Close tilt to nearest in Qbus integration (@thomasddn - #195343)
- Skip Litter-Robot robots that are no longer onboarded (@natekspencer - #195079)
- Fix related search for automation and script entity registry IDs (@godara-alt - #194204)
- Don't fail the recorder commit for a deleted state's last reported time (@olliemaller - #193753)
- Limit the websocket close to 0.25 s while Home Assistant stops (@luukvisser - #195585)
- Skip disabled Mitsubishi Comfort devices in setup and address repair (@nikolairahimi - #195853)
- Bump aioshelly to 14.7.0 (@bieniu - #195893)
- Bump python-picnic-api2 to 2.0.2 (@codesalatdev - #195847)
- Track webOS TV host changes from SSDP announcements (@thecode - #195896)

### 2026.12.0b3 (pre-release) - 2026-11-30
Source: https://github.com/home-assistant/core/releases/tag/2026.12.0b3

- Fix timing in WLED websocket shutdown test (@balloob - #194652)
- Bump aioanylist to 1.0.3 (@BookCatKid - #194659)
- Mark LOQED entities unavailable when the lock is offline (@mikewoudenberg - #190256)
- Bump devialet to 1.6.0 (@fwestenberg - #194713)
- Close BleBox 180 degree slats to the nearest closed end (@bkobus-bbx - #194689)
- Use the legacy gateway login for Teslemetry Gateway 1 sites (@Bre77 - #194397)
- Bump midea-local to 15.3.0 (@rokam - #194771)
- Bump habluetooth to 7.2.0 and dbus-fast to 5.2.0 (@thecode - #194828)
- Bump aioshelly to 14.6.1 (@thecode - #194835)
- Use the Deluge daemon version as device software version (@frenck - #190500)
- Close the temporary webOS TV connection in the config flow (@thecode - #194823)
- Fix Victron GX discovery during disconnect (@tomer-w - #194809)
- Log a rejected failsafe at Keba setup (@skolima - #194796)
- Bump ZHA to 2.5.1 (@TheJulianJES - #194853)
- Fix the webOS TV options flow without a TV connection or selected sources (@thecode - #194848)
- Fix Electricity Maps reauth validating the API key against the home location (@VIKTORVAV99 - #194856)
- Allow configured Marantz receivers to connect in standby (@balloob - #194657)
- Bump aiolibrenms to 0.0.5 (@mib1185 - #194861)
- Bump py-synologydsm-api to 2.12.2 (@mib1185 - #194855)
- Fix Home Connect unload after an appliance is depaired (@frenck - #194831)
- Stop the InfluxDB writer thread when Home Assistant stops (@frenck - #194843)
- Group UniFi firewall policy entities under a child device per policy (@bhamiltoncx - #194557)
- Revert "Add Music Assistant sleep timer time entity" (@fmunkes - #194896)
- Bump glances-api to 0.11.0 (@olliemaller - #194927)
- Bump aiowebostv to 2.0.0 (@thecode - #194891)
- Use atmospheric pressure device class for Aranet pressure sensor (@thecode - #194908)
- Only log intent handling error tracebacks when debugging (@rccoleman - #194866)
- Read back the Intesis modbus gateway right after a write (@TimoPtr - #194755)
- Update Hyperion entity availability on connection changes (@candrews - #194913)
- Handle unexpected data from a LinkPlay device during discovery and setup (@olliemaller - #194346)
- Fix Modbus cover restoring unknown state as opening or open (@DanShinde - #193918)
- Fix restoring the color mode of SmartThings lights (@epenet - #194960)
- Fix Zonneplan gas price overnight (@erwindouna - #194943)
- Bump openhomedevice to 2.8 (@bazwilliams - #194847)
- Retry Electricity Maps auth errors four times before starting reauth (@VIKTORVAV99 - #194858)
- Fix Twinkly brightness below 1% turning the light off (@helmerzNL - #192824)
- Keep tado target temperature in sync with the zone state (@navjul - #192820)
- Block deleting application credentials in use under their auth domain (@julieganzer - #193151)
- Restore the color mode of SmartThings lights that were off (@epenet - #194988)
- Cache received MQTT messages per topic and encoding (@frenck - #194841)
- Use the address that reaches the Shelly device as its CoIoT peer (@cpruijsen - #194894)
- Poll battery-powered TP-Link cameras less often (@alberttwong - #192736)
- Bump habluetooth to 7.2.1 (@thecode - #195107)
- Make BUSY Bar Wi-Fi signal sensor diagnostic and disabled by default (@abmantis - #195119)
- Bump env-canada to 0.20.8 (@michaeldavie - #195132)
- Bump pyimouapi to 1.4.5 (@Imou-OpenPlatform - #194666)
- Bump xknxproject to 3.12.0 (@farmio - #194899)
- Bump myuplink to 0.8.0 (@astrandb - #194946)
- Bump python-izone to 2.1.2 (@Swamp-Ig - #194999)
- Bump aioipp to 0.21.2 (@brianegge - #195031)
- Bump tuya-device-handlers to 2026.12.2 (@Mephisto090 - #195045)
- Bump av to 19.0.2 (@eshattow - #195090)
- Bump pyElectra to 1.2.15 in electrasmart (@noamokman - #195140)
- Bump python-kasa to 0.13.0 (@rytilahti - #195125)
- Keep Hikvision http entries unverified when the SSL option is missing (@frenck - #194825)
- Drop the API connection after a connection error in Mikrotik (@chemelli74 - #194990)
- Add password length note to Midea cloud login (@chemelli74 - #195012)
- Add Bluetooth API to register event-driven devices (@thecode - #194859)
- Take new BTHome packets of sleepy devices from any Bluetooth proxy (@thecode - #194829)
- Refresh Shelly thermostat config in place on setpoint and mode changes (@thecode - #195180)
- Bump irm-kmi-api to 1.2.0 (@YP30 - #195209)
- Fix bosch_alarm ready to arm binary sensor observer (@TiSocks - #195245)
- Fix push threading issues in Fibaro (@rappenze - #195249)
- Fix dwd stays unavailable (@stephan192 - #193697)
- Fix heating states values for Indevolt devices (@Xirt - #194975)
- Require admin for Schlage PIN code actions (@dknowles2 - #195204)
- Fix Samsung TV setup for encrypted models without the REST API (@chemelli74 - #195198)
- Add missing code to Miele oven (@astrandb - #195194)
- Only offer radar options that apply to the chosen Environment Canada layer (@michaeldavie - #195131
- Fix Matter thermostat treating 0 °C as unknown (@adamjernst - #194800)
- Log an unreachable Keba station instead of a traceback (@skolima - #195108)
- Remove the Google Assistant entry when its YAML configuration is gone (@olliemaller - #195241)
- Fix Fully Kiosk IP update from DHCP when another tablet is ignored (@jaeminbird - #195252)
- Report an unknown Z-Wave list sensor value as unknown (@olliemaller - #195242)
- Initialize generic hygrostat action from existing output state (@Wheemer - #195134)
- Write the Acmeda roller state on the event loop (@cpruijsen - #195161)
- Log failed members of legacy notify groups (@felipecrs - #195040)
- Skip the HomematicIP Cloud identify buttons for restricted clients (@lackas - #194987)
- Fix System Bridge pairing and media URL follow-ups (@timmo001 - #194991)
- Update Airthings API client link to the Consumer API dashboard (@LaStrada - #195097)
- Support episode and track browse thumbnails and skip empty folder headers in Kodi (@d01 - #195116)
- Remove transition feature for lights in qbus integration (@thomasddn - #195273)
- Velbus redact possible password in diagnostics (@cereal2nd - #195272)
- Add Broadlink RM4 sensors when the HTS2 cable reports after setup (@mayerwin - #195284)
- Fix coordinators not updating in `ntfy` integration (@tr4nt0r - #195309)
- Add PKCE and resource indicator support to MCP OAuth2 (@allenporter - #195129)
- Respect a disabled Bluetooth entry of an ESPHome scanner (@balloobbot - #195424)
- Handle errors of script runs started without waiting (@mib1185 - #195382)
- Treat an empty domain list as no domain filter in intents (@Apertur3 - #195383)
- Fix XMPP server address for Ecovacs accounts in China (@kiracus - #195401)
- Only drop idle Imou RTSP streams (@Imou-OpenPlatform - #195414)
- Respect a disabled Bluetooth entry of a Shelly scanner (@balloobbot - #195430)
- Add missing temperature unit to Overkiz DHW target temperature numbers (@cvsb-prog - #195396)
- Bump knx-frontend to 2026.11.29.210756 (@farmio - #195390)

### 2026.12.0b2 (pre-release) - 2026-11-26
Source: https://github.com/home-assistant/core/releases/tag/2026.12.0b2

- Add tilt angles and positions to MQTT cover (@jbouwh - #194600)
- Bump python-homewizard-energy to 10.4.0 (@lexpostma - #194728)
- Use the action field enums in template (@epenet - #194683)
- Set quality scale to gold in Météo-France (@piitaya - #194410)
- Log the cause of a translated evohome setup error, not its key (@zxdavb - #194730)
- Bump matter-python-client to 1.6.1 (@TheJulianJES - #194734)
- Abort Overkiz Zeroconf discovery without a gateway PIN (@KainanP - #194723)
- Fix Melnor RSSI sensor with Bleak 1.0 (@KainanP - #194607)
- Don't suggest KNX channels that already have an entity of the platform (@farmio - #194720)
- Don't reload Overkiz when a rebooted gateway re-announces its devices (@ppuetsch - #193278)
- Fix automation setup failing on a null key in a YAML automation (@arturpragacz - #194740)
- Retry Pushbullet setup on network errors (@mabhub - #194764)
- Bump pynintendoparental to 2.7.1 (@theSiegs - #194805)
- Load every page of the Google calendar list (@cpruijsen - #194791)
- Write Slide Local cover state after commands (@FrankTub - #194442)
- Update HomeKit security system valid values in place (@mattias-arrelid - #189591)
- Report failed and timed-out SMLIGHT firmware updates (@CutSnake01 - #193741)
- Update frontend to 20261125.1 (@bramkragten - #194827)

### 2026.12.0b1 (pre-release) - 2026-11-26
Source: https://github.com/home-assistant/core/releases/tag/2026.12.0b1

- Check keyring imported on KNX reconfigure against the configured gateway (@farmio - #194201)
- Fix A Better Routeplanner garage test with disabled voltage sensor (@joostlek - #194563)
- Update qBittorrent diagnostics snapshot (@joostlek - #194564)
- Allow loading MQTT certificates from files and add client certificate expiry repairs (@jbouwh - #190476)
- Revert "Add Bambu Lab integration (#192828)" (@joostlek - #194580)
- Validate the hvac modes in the MQTT climate config (@jbouwh - #194551)
- Use Undefined instead of the deprecated alias in template light (@gjohansson-ST - #194581)
- Set the tilt positions of Velux blinds (@piitaya - #194419)
- Only publish the Electra Smart state that a fetch confirmed (@noamokman - #194566)
- Add missing icon for Matter commodity price sensor (@lboue - #194604)
- Only apply backup retention to backup locations that are switched on (@matthiasdebaat - #192788)
- Fix the list of effects for the Shelly ledstrip component (@bieniu - #194610)
- Fall back to the battery's own cycle count for Roomba battery cycles (@natekspencer - #194605)
- Add missing effect name for the Shelly ledstrip component (@bieniu - #194620)
- Bump intents (@synesthesiam - #194619)
- Bump `simplisafe-python` to fix stale sessions (@rlippmann - #185750)
- Disconnect SolarEdge Modbus link when a poll fails (@tronikos - #191566)
- Skip SolarEdge Modbus attachment checks when polling is disabled (@tronikos - #191774)
- Don't reconnect the WLED WebSocket while Home Assistant stops (@joe-meyer - #193015)
- Fix WLED entities staying available after the WebSocket closes (@isaacrushworth2002 - #188756)
- Refresh Elgato state right after each command (@enguar80 - #192129)
- Settle SolarEdge Modbus battery probes when storage control is silent (@tronikos - #191778)
- Bump pysnooz to 0.11.1 (@AustinBrunkhorst - #194597)
- Release the response in system health URL reachability check (@xenjke - #193763)
- Fix generic thermostat restart after max cycle cooldown (@Kevin-Tamayose - #187264)
- Use one MQTT client certificate repair issue per problem (@jbouwh - #194585)
- Bump opower to 0.24.0 (@tronikos - #194642)
- Mark the ISY/IoX get_zwave_parameter parameter field as required (@Michael-Civitillo - #194644)
- Mark the hue_activate_scene names as required (@Rustam751 - #193158)
- Fix OpenWrt (ubus) presence detection for roaming clients (@Rudd-O - #192626)
- Bump marantz-rs232 to 2.2.0 (@balloob - #194650)
- Fix script condition cache growth after template renders (@jgaalen - #182183)
- Return default for out of range timestamps in template filters (@LemonCondor - #187312)
- Set non-numeric manual trigger sensor values to unknown instead of raising (@zivgin - #191363)
- Evaluate the translated state template filters at render time (@ivenos - #190336)
- Read device and entity references from trigger and condition options (@DaanVervacke - #191252)
- Use directional Teslemetry rear trunk commands on command protocol vehicles (@Bre77 - #194664)
- Subtract every wait from integration setup times (@jharris4 - #184898)

### 2026.12.0b0 (pre-release) - 2026-11-25
Source: https://github.com/home-assistant/core/releases/tag/2026.12.0b0

Beta release notes can be found here: https://rc.home-assistant.io/latest-release-notes

Please note that these release notes are a work in progress. 👷‍♀️ We will be completing them over the next couple of days. Not all features might be final yet, and some features _**may not** make it into the final release_.

---

**Want to help test the beta?** Awesome! ❤️ We have documented how you [can join our beta channel and install the beta here](https://www.home-assistant.io/common-tasks/os/#running-a-beta-version).

While running the beta, we highly recommend joining our _#beta_ channel on the [Home Assistant Discord chat](https://www.home-assistant.io/join-chat)! 💬 Most developers and beta testers are in this channel during the beta period to share experiences, ideas, and iterate over new features, fine-tuning them before the final release. It's a really fun place to hang out. 😎

**Reporting issues**: As this is a beta test, you might encounter unexpected behavior or issues. 🐞 We use the GitHub issue tracker to track beta issues. You can find our issue trackers and the reported issues during beta here:

- [Report(ed) beta **dashboards/UI/frontend** issues](https://github.com/home-assistant/frontend/milestone/151)
- [Report(ed) beta **integrations/automations/backend/core** issues](https://github.com/home-assistant/core/milestone/851)
- [Report(ed) beta **documentation** issues](https://github.com/home-assistant/home-assistant.io/milestone/157)

🙏 When reporting issues, **make sure to mention the exact beta version you are running** in the issue description. This will help us identify and track the issue correctly. Read more about [reporting issues here](https://www.home-assistant.io/help/reporting_issues/).

### 2026.11.3 - 2026-11-23
Source: https://github.com/home-assistant/core/releases/tag/2026.11.3

- Fix add_bonus_time selector range in Nintendo Parental Controls ([@theSiegs] - [#192891]) ([nintendo_parental_controls docs])
- Re-login Vodafone Station on session expired by the router ([@chemelli74] - [#193102]) ([vodafone_station docs])
- Bump aioamazondevices to 17.3.2 ([@jamesonuk] - [#193129]) ([alexa_devices docs]) (dependency)
- Disable UniFi polling for unavailable v2 endpoints ([@fermulator] - [#188431]) ([unifi docs])
- Clear Shelly RPC update progress when the device reconnects ([@thecode] - [#193168]) ([shelly docs])
- Revert iometer to 1.0.2 to restore sensor updates ([@jukrebs] - [#193267]) ([iometer docs]) (dependency)
- Bump earn-e-p1 to 0.4.0 ([@Miggets7] - [#193283]) ([earn_e_p1 docs]) (dependency)
- Bump earn-e-p1 to 0.4.2 ([@Miggets7] - [#193292]) ([earn_e_p1 docs]) (dependency)
- Fix Tasmota discovery after a device was removed ([@tux1337] - [#193290]) ([tasmota docs])
- Check the time zone before other core config changes ([@balloob] - [#193306])
- Bump hydroquebec_peak to 0.3.0 ([@Beat-YT] - [#192960]) ([hydroquebec_peak docs]) (dependency)
- Do not log RESTful Command header values ([@DCSBL] - [#193394]) ([rest_command docs])
- Accept unquoted E.164 phone numbers in twilio_call and clicksend_tts ([@frenck] - [#193434]) ([clicksend_tts docs]) ([twilio_call docs])
- Keep the resolved Marketplace content when the catalog install falls back ([@frenck] - [#193438]) ([marketplace docs])
- Give the Marketplace card gzip the same file mode as the card ([@frenck] - [#193439]) ([marketplace docs])
- Stop re-adding go2rtc streams that have credentials in their URL ([@frenck] - [#193436]) ([go2rtc docs])
- Add SmartThings air conditioners without a demand response status ([@frenck] - [#193458]) ([smartthings docs])
- Allow large response headers when fetching the IndieAuth client_id ([@frenck] - [#193440]) ([auth docs])
- Stop the Tuya MQ thread when Home Assistant stops ([@frenck] - [#193461]) ([tuya docs])
- Store every Blink token refresh, not only the first one ([@frenck] - [#193455]) ([blink docs])
- Bump midea-local to 15.2.1 ([@chemelli74] - [#193567]) ([midea docs]) (dependency)
- Update frontend to 20261028.8 ([@bramkragten] - [#193593]) ([frontend docs]) (dependency)
- Bump vizaio to 0.7.1 ([@raman325] - [#193637]) ([vizio docs]) (dependency)
- Bump pydrawise to 2026.11.0 ([@dknowles2] - [#193708]) ([hydrawise docs]) (dependency)
- Keep webOS TV volume set when the TV speaker is active ([@thecode] - [#193694]) ([webostv docs])
- Bump aiovodafone to 3.3.13 ([@chemelli74] - [#193730]) ([vodafone_station docs]) (dependency)
- Bump aiowebostv to 1.1.1 ([@thecode] - [#193731]) ([webostv docs]) (dependency)
- Fix availability of FRITZ!Box tools profile switches ([@mib1185] - [#193682]) ([fritz docs])
- Skip non-monotonic packets in stream recorder ([@chemelli74] - [#193668]) ([stream docs])
- Bump modbus-connection to 4.12.8 ([@balloob] - [#193617]) ([modbus docs]) (dependency)
- Further reduce API calls in FRITZ!Box tools ([@mib1185] - [#193680]) ([fritz docs])
- Fix initial hvac mode for MQTT climate in optimistic mode ([@jbouwh] - [#193626]) ([mqtt docs])
- Fix missing SSL option on older FRITZ!Box tools config entries ([@mib1185] - [#193670]) ([fritz docs])
- Add a note about the credentials docs in the FRITZ!Box tools re-auth flow ([@mib1185] - [#193673]) ([fritz docs])
- Fix duplicate unique ID during FRITZ!Box Tools switch migration ([@ldeutschland] - [#185485]) ([fritz docs])
- Redact Switcher credentials in diagnostics ([@thecode] - [#193835]) ([switcher_kis docs])
- Keep polling manual Sonos hosts when one can not be resolved ([@frenck] - [#193579]) ([sonos docs])
- Bump aiovodafone to 3.3.14 ([@chemelli74] - [#193869]) ([vodafone_station docs]) (dependency)
- Remove AC entities for unsupported capabilities ([@chemelli74] - [#193994]) ([midea docs])
- Handle Shelly virtual components without a view ([@frenck] - [#193460]) ([shelly docs])

[#185485]: https://github.com/home-assistant/core/pull/185485
[#188431]: https://github.com/home-assistant/core/pull/188431
[#192891]: https://github.com/home-assistant/core/pull/192891
[#192960]: https://github.com/home-assistant/core/pull/192960
[#193102]: https://github.com/home-assistant/core/pull/193102
[#193129]: https://github.com/home-assistant/core/pull/193129
[#193168]: https://github.com/home-assistant/core/pull/193168
[#193267]: https://github.com/home-assistant/core/pull/193267
[#193283]: https://github.com/home-assistant/core/pull/193283
[#193290]: https://github.com/home-assistant/core/pull/193290
[#193292]: https://github.com/home-assistant/core/pull/193292
[#193306]: https://github.com/home-assistant/core/pull/193306
[#193394]: https://github.com/home-assistant/core/pull/193394
[#193434]: https://github.com/home-assistant/core/pull/193434
[#193436]: https://github.com/home-assistant/core/pull/193436
[#193438]: https://github.com/home-assistant/core/pull/193438
[#193439]: https://github.com/home-assistant/core/pull/193439
[#193440]: https://github.com/home-assistant/core/pull/193440
[#193455]: https://github.com/home-assistant/core/pull/193455
[#193458]: https://github.com/home-assistant/core/pull/193458
[#193460]: https://github.com/home-assistant/core/pull/193460
[#193461]: https://github.com/home-assistant/core/pull/193461
[#193567]: https://github.com/home-assistant/core/pull/193567
[#193579]: https://github.com/home-assistant/core/pull/193579
[#193593]: https://github.com/home-assistant/core/pull/193593
[#193617]: https://github.com/home-assistant/core/pull/193617
[#193626]: https://github.com/home-assistant/core/pull/193626
[#193637]: https://github.com/home-assistant/core/pull/193637
[#193668]: https://github.com/home-assistant/core/pull/193668
[#193670]: https://github.com/home-assistant/core/pull/193670
[#193673]: https://github.com/home-assistant/core/pull/193673
[#193680]: https://github.com/home-assistant/core/pull/193680
[#193682]: https://github.com/home-assistant/core/pull/193682
[#193694]: https://github.com/home-assistant/core/pull/193694
[#193708]: https://github.com/home-assistant/core/pull/193708
[#193730]: https://github.com/home-assistant/core/pull/193730
[#193731]: https://github.com/home-assistant/core/pull/193731
[#193835]: https://github.com/home-assistant/core/pull/193835
[#193869]: https://github.com/home-assistant/core/pull/193869
[#193994]: https://github.com/home-assistant/core/pull/193994
[@Beat-YT]: https://github.com/Beat-YT
[@DCSBL]: https://github.com/DCSBL
[@Miggets7]: https://github.com/Miggets7
[@balloob]: https://github.com/balloob
[@bramkragten]: https://github.com/bramkragten
[@chemelli74]: https://github.com/chemelli74
[@dknowles2]: https://github.com/dknowles2
[@fermulator]: https://github.com/fermulator
[@frenck]: https://github.com/frenck
[@jamesonuk]: https://github.com/jamesonuk
[@jbouwh]: https://github.com/jbouwh
[@jukrebs]: https://github.com/jukrebs
[@ldeutschland]: https://github.com/ldeutschland
[@mib1185]: https://github.com/mib1185
[@raman325]: https://github.com/raman325
[@theSiegs]: https://github.com/theSiegs
[@thecode]: https://github.com/thecode
[@tux1337]: https://github.com/tux1337
[alexa_devices docs]: https://www.home-assistant.io/integrations/alexa_devices/
[auth docs]: https://www.home-assistant.io/integrations/auth/
[blink docs]: https://www.home-assistant.io/integrations/blink/
[clicksend_tts docs]: https://www.home-assistant.io/integrations/clicksend_tts/
[earn_e_p1 docs]: https://www.home-assistant.io/integrations/earn_e_p1/
[fritz docs]: https://www.home-assistant.io/integrations/fritz/
[frontend docs]: https://www.home-assistant.io/integrations/frontend/
[go2rtc docs]: https://www.home-assistant.io/integrations/go2rtc/
[hydrawise docs]: https://www.home-assistant.io/integrations/hydrawise/
[hydroquebec_peak docs]: https://www.home-assistant.io/integrations/hydroquebec_peak/
[iometer docs]: https://www.home-assistant.io/integrations/iometer/
[marketplace docs]: https://www.home-assistant.io/integrations/marketplace/
[midea docs]: https://www.home-assistant.io/integrations/midea/
[modbus docs]: https://www.home-assistant.io/integrations/modbus/
[mqtt docs]: https://www.home-assistant.io/integrations/mqtt/
[nintendo_parental_controls docs]: https://www.home-assistant.io/integrations/nintendo_parental_controls/
[rest_command docs]: https://www.home-assistant.io/integrations/rest_command/
[shelly docs]: https://www.home-assistant.io/integrations/shelly/
[smartthings docs]: https://www.home-assistant.io/integrations/smartthings/
[sonos docs]: https://www.home-assistant.io/integrations/sonos/
[stream docs]: https://www.home-assistant.io/integrations/stream/
[switcher_kis docs]: https://www.home-assistant.io/integrations/switcher_kis/
[tasmota docs]: https://www.home-assistant.io/integrations/tasmota/
[tuya docs]: https://www.home-assistant.io/integrations/tuya/
[twilio_call docs]: https://www.home-assistant.io/integrations/twilio_call/
[unifi docs]: https://www.home-assistant.io/integrations/unifi/
[vizio docs]: https://www.home-assistant.io/integrations/vizio/
[vodafone_station docs]: https://www.home-assistant.io/integrations/vodafone_station/
[webostv docs]: https://www.home-assistant.io/integrations/webostv/

### 2026.11.2 - 2026-11-16
Source: https://github.com/home-assistant/core/releases/tag/2026.11.2

- Bump midea-local to v15.1.0 ([@chemelli74] - [#191702]) ([midea docs]) (dependency)
- Fix UniFi options flow for unloaded entries ([@Kane610] - [#191684]) ([unifi docs])
- indi_allsky: Bump aioindiallsky to 0.1.8 ([@TN-1] - [#191797]) ([indi_allsky docs]) (dependency)
- Bump iometer to 1.0.3 ([@torben-iometer] - [#191801]) ([iometer docs]) (dependency)
- Bump rapt-ble to 2.0.1 ([@sairon] - [#191777]) ([rapt_ble docs]) (dependency)
- Bump reolink_aio to 0.23.0 ([@starkillerOG] - [#191779]) ([reolink docs]) (dependency)
- Bump velbus-aio to 2026.11.3 ([@cereal2nd] - [#191783]) ([velbus docs]) (dependency)
- Don't subscribe to ONVIF webhook notifications without a URL ([@MartinHjelmare] - [#191846]) ([onvif docs])
- Redact the Solar-Log password in diagnostics ([@Dhairya-007] - [#191582]) ([solarlog docs])
- Fix Hue migration failing for multi-channel Zigbee devices ([@jaeminbird] - [#191719]) ([hue docs])
- Bump trmnl to 0.2.0 ([@joostlek] - [#191919]) ([trmnl docs]) (dependency)
- Fix webostv going unavailable when the TV resets the connection ([@thecode] - [#191905]) ([webostv docs])
- Fix Axis camera basic auth support ([@Kane610] - [#191972]) ([axis docs])
- Bump arcam-fmj to 3.1.2 ([@elupus] - [#191963]) ([arcam_fmj docs]) (dependency)
- Bump aiowebostv to 1.0.2 ([@thecode] - [#192042]) ([webostv docs]) (dependency)
- Apply the Tedee auth failure grace period during setup ([@zweckj] - [#192058]) ([tedee docs])
- Add priority sensor to myuplink SMO20 devices ([@astrandb] - [#192061]) ([myuplink docs])
- Bump egauge-async to 0.6.0 to support virtual registers ([@altontoth] - [#192004]) ([egauge docs]) (dependency)
- Fix Reolink playback for NVRs and Hubs ([@starkillerOG] - [#191946]) ([reolink docs])
- Add translations for humidifier modes in Midea ([@chemelli74] - [#191844]) ([midea docs])
- Bump aiowebostv to 1.1.0 ([@thecode] - [#192121]) ([webostv docs]) (dependency)
- Reject input_text.set_value values that violate the pattern ([@surajvelip] - [#192100]) ([input_text docs])
- Fix SmartThings Do Not Disturb time entities with missing value ([@joostlek] - [#192071]) ([smartthings docs])
- Hide webOS TV volume set when the TV reports it is not supported ([@thecode] - [#192203]) ([webostv docs])
- fix FRITZ!OS version parsing ([@mib1185] - [#192332]) ([fritz docs])
- Fix diagnostics for (older) FRITZ!Repeaters ([@mib1185] - [#192328]) ([fritz docs])
- Update frontend to 20261028.6 ([@bramkragten] - [#192530]) ([frontend docs]) (dependency)
- Bump Todoist SDK to fix project view style deserialization ([@nats12] - [#192431]) ([todoist docs]) (dependency)
- Fix MQTT reload loop on duplicate unique ID of a disabled entity ([@jbouwh] - [#192176]) ([mqtt docs])
- Fix MQTT unsubscribe callback after the MQTT entry is reloaded ([@jbouwh] - [#192440]) ([mqtt docs])
- Prevent voice event from replaying last command after reload in Alexa Devices ([@chemelli74] - [#192463]) ([alexa_devices docs])
- Redact account identifiers in Alexa Devices ([@chemelli74] - [#192518]) ([alexa_devices docs])
- Handle Proxmox HTTP skipping nodes that return 596 ([@Kevin-Tamayose] - [#190487]) ([proxmoxve docs])
- Bump midea-local to 15.2.0 ([@chemelli74] - [#192648]) ([midea docs]) (dependency)
- Bump axis to 75 ([@Kane610] - [#192662]) ([axis docs])
- Set ephember iot_class to cloud_polling ([@roberty99] - [#192811]) ([ephember docs])
- Respect device volume support in Spotify media player ([@FrancescoEsk] - [#192778]) ([spotify docs])
- ViCare: use temperature delta (K) for heating curve shift and dhw hysteresis ([@plata] - [#191179]) ([vicare docs])
- Update LG webOS TV device info when the TV connects ([@thecode] - [#192823]) ([webostv docs])
- Fix dropping of selected regions in NINA config flow ([@Shivansh-S17] - [#192587]) ([nina docs])
- Bump airOS fixing firmware install ([@CoMPaTech] - [#192777]) ([airos docs])
- Upgrade aioftp to 0.28.3 (security) ([@scop] - [#192780]) ([yi docs]) (dependency)
- Ignore a self-referencing MQTT via_device ([@jbouwh] - [#192776]) ([mqtt docs])
- Fix Jellyfin media source showing no albums for artists ([@RunC0deRun] - [#192822]) ([jellyfin docs])
- Retry fetching the ONVIF stream URI after a failure ([@Glockner00] - [#192768]) ([onvif docs])
- Do not log configuration values in empty_config_schema ([@jlapenna] - [#191715])
- Fix Axis camera stream cleanup on unload ([@Kane610] - [#192098]) ([axis docs])
- Set SolarEdge Modbus read timeout before probing ([@tronikos] - [#191780]) ([solaredge_modbus docs])

[#190487]: https://github.com/home-assistant/core/pull/190487
[#191179]: https://github.com/home-assistant/core/pull/191179
[#191582]: https://github.com/home-assistant/core/pull/191582
[#191684]: https://github.com/home-assistant/core/pull/191684
[#191702]: https://github.com/home-assistant/core/pull/191702
[#191715]: https://github.com/home-assistant/core/pull/191715
[#191719]: https://github.com/home-assistant/core/pull/191719
[#191777]: https://github.com/home-assistant/core/pull/191777
[#191779]: https://github.com/home-assistant/core/pull/191779
[#191780]: https://github.com/home-assistant/core/pull/191780
[#191783]: https://github.com/home-assistant/core/pull/191783
[#191797]: https://github.com/home-assistant/core/pull/191797
[#191801]: https://github.com/home-assistant/core/pull/191801
[#191844]: https://github.com/home-assistant/core/pull/191844
[#191846]: https://github.com/home-assistant/core/pull/191846
[#191905]: https://github.com/home-assistant/core/pull/191905
[#191919]: https://github.com/home-assistant/core/pull/191919
[#191946]: https://github.com/home-assistant/core/pull/191946
[#191963]: https://github.com/home-assistant/core/pull/191963
[#191972]: https://github.com/home-assistant/core/pull/191972
[#192004]: https://github.com/home-assistant/core/pull/192004
[#192042]: https://github.com/home-assistant/core/pull/192042
[#192058]: https://github.com/home-assistant/core/pull/192058
[#192061]: https://github.com/home-assistant/core/pull/192061
[#192071]: https://github.com/home-assistant/core/pull/192071
[#192098]: https://github.com/home-assistant/core/pull/192098
[#192100]: https://github.com/home-assistant/core/pull/192100
[#192121]: https://github.com/home-assistant/core/pull/192121
[#192176]: https://github.com/home-assistant/core/pull/192176
[#192203]: https://github.com/home-assistant/core/pull/192203
[#192328]: https://github.com/home-assistant/core/pull/192328
[#192332]: https://github.com/home-assistant/core/pull/192332
[#192431]: https://github.com/home-assistant/core/pull/192431
[#192440]: https://github.com/home-assistant/core/pull/192440
[#192463]: https://github.com/home-assistant/core/pull/192463
[#192518]: https://github.com/home-assistant/core/pull/192518
[#192530]: https://github.com/home-assistant/core/pull/192530
[#192587]: https://github.com/home-assistant/core/pull/192587
[#192648]: https://github.com/home-assistant/core/pull/192648
[#192662]: https://github.com/home-assistant/core/pull/192662
[#192768]: https://github.com/home-assistant/core/pull/192768
[#192776]: https://github.com/home-assistant/core/pull/192776
[#192777]: https://github.com/home-assistant/core/pull/192777
[#192778]: https://github.com/home-assistant/core/pull/192778
[#192780]: https://github.com/home-assistant/core/pull/192780
[#192811]: https://github.com/home-assistant/core/pull/192811
[#192822]: https://github.com/home-assistant/core/pull/192822
[#192823]: https://github.com/home-assistant/core/pull/192823
[@CoMPaTech]: https://github.com/CoMPaTech
[@Dhairya-007]: https://github.com/Dhairya-007
[@FrancescoEsk]: https://github.com/FrancescoEsk
[@Glockner00]: https://github.com/Glockner00
[@Kane610]: https://github.com/Kane610
[@Kevin-Tamayose]: https://github.com/Kevin-Tamayose
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@RunC0deRun]: https://github.com/RunC0deRun
[@Shivansh-S17]: https://github.com/Shivansh-S17
[@TN-1]: https://github.com/TN-1
[@altontoth]: https://github.com/altontoth
[@astrandb]: https://github.com/astrandb
[@bramkragten]: https://github.com/bramkragten
[@cereal2nd]: https://github.com/cereal2nd
[@chemelli74]: https://github.com/chemelli74
[@elupus]: https://github.com/elupus
[@jaeminbird]: https://github.com/jaeminbird
[@jbouwh]: https://github.com/jbouwh
[@jlapenna]: https://github.com/jlapenna
[@joostlek]: https://github.com/joostlek
[@mib1185]: https://github.com/mib1185
[@nats12]: https://github.com/nats12
[@plata]: https://github.com/plata
[@roberty99]: https://github.com/roberty99
[@sairon]: https://github.com/sairon
[@scop]: https://github.com/scop
[@starkillerOG]: https://github.com/starkillerOG
[@surajvelip]: https://github.com/surajvelip
[@thecode]: https://github.com/thecode
[@torben-iometer]: https://github.com/torben-iometer
[@tronikos]: https://github.com/tronikos
[@zweckj]: https://github.com/zweckj
[airos docs]: https://www.home-assistant.io/integrations/airos/
[alexa_devices docs]: https://www.home-assistant.io/integrations/alexa_devices/
[arcam_fmj docs]: https://www.home-assistant.io/integrations/arcam_fmj/
[axis docs]: https://www.home-assistant.io/integrations/axis/
[egauge docs]: https://www.home-assistant.io/integrations/egauge/
[ephember docs]: https://www.home-assistant.io/integrations/ephember/
[fritz docs]: https://www.home-assistant.io/integrations/fritz/
[frontend docs]: https://www.home-assistant.io/integrations/frontend/
[hue docs]: https://www.home-assistant.io/integrations/hue/
[indi_allsky docs]: https://www.home-assistant.io/integrations/indi_allsky/
[input_text docs]: https://www.home-assistant.io/integrations/input_text/
[iometer docs]: https://www.home-assistant.io/integrations/iometer/
[jellyfin docs]: https://www.home-assistant.io/integrations/jellyfin/
[midea docs]: https://www.home-assistant.io/integrations/midea/
[mqtt docs]: https://www.home-assistant.io/integrations/mqtt/
[myuplink docs]: https://www.home-assistant.io/integrations/myuplink/
[nina docs]: https://www.home-assistant.io/integrations/nina/
[onvif docs]: https://www.home-assistant.io/integrations/onvif/
[proxmoxve docs]: https://www.home-assistant.io/integrations/proxmoxve/
[rapt_ble docs]: https://www.home-assistant.io/integrations/rapt_ble/
[reolink docs]: https://www.home-assistant.io/integrations/reolink/
[smartthings docs]: https://www.home-assistant.io/integrations/smartthings/
[solaredge_modbus docs]: https://www.home-assistant.io/integrations/solaredge_modbus/
[solarlog docs]: https://www.home-assistant.io/integrations/solarlog/
[spotify docs]: https://www.home-assistant.io/integrations/spotify/
[tedee docs]: https://www.home-assistant.io/integrations/tedee/
[todoist docs]: https://www.home-assistant.io/integrations/todoist/
[trmnl docs]: https://www.home-assistant.io/integrations/trmnl/
[unifi docs]: https://www.home-assistant.io/integrations/unifi/
[velbus docs]: https://www.home-assistant.io/integrations/velbus/
[vicare docs]: https://www.home-assistant.io/integrations/vicare/
[webostv docs]: https://www.home-assistant.io/integrations/webostv/
[yi docs]: https://www.home-assistant.io/integrations/yi/

### 2026.11.1 - 2026-11-09
Source: https://github.com/home-assistant/core/releases/tag/2026.11.1

- Bump aiounifi to v98 ([@bhamiltoncx] - [#190145]) ([unifi docs]) (dependency)
- Fix HomeKit camera motion events never reaching HomeKit ([@RaHehl] - [#190440]) ([homekit docs])
- Add new entities to restored sleeping Shelly RPC devices on wake ([@thecode] - [#190447]) ([shelly docs])
- Bump broadlink-async to 1.2.1 ([@DAB-LABS] - [#190471]) ([broadlink docs]) (dependency)
- Bump opower to 0.23.0 ([@tronikos] - [#190486]) ([opower docs]) (dependency)
- Make nexia set_hvac_run_mode fields optional ([@frenck] - [#190498]) ([nexia docs])
- Bump googlewifiapi to 0.1.3 ([@gittastic] - [#190515]) ([google_wifi docs]) (dependency)
- Mark SimpliSafe sensors unavailable when reported offline ([@frenck] - [#190501]) ([simplisafe docs])
- Bump aioamazondevice to 17.2.7 ([@jamesonuk] - [#190576]) ([alexa_devices docs]) (dependency)
- Bump pylamarzocco to 2.5.5 ([@zweckj] - [#190580]) ([lamarzocco docs]) (dependency)
- Bump pylamarzocco to 2.5.6 ([@zweckj] - [#190624]) ([lamarzocco docs]) (dependency)
- Prefer the cloud model over Bluetooth in La Marzocco ([@zweckj] - [#190623]) ([lamarzocco docs])
- Bump ZHA to 2.4.3 ([@puddly] - [#190645]) ([zha docs]) (dependency)
- Close devices when Home Assistant stops for Midea ([@chemelli74] - [#190640]) ([midea docs])
- Use serial proxy URL builder for ESPHome capabilities API ([@puddly] - [#190430]) ([esphome docs])
- Validate the MQTT payload encoding and handle an unknown encoding on receive ([@jbouwh] - [#190539]) ([mqtt docs])
- Bump pyvesync to 3.5.0 ([@chemelli74] - [#190701]) ([vesync docs]) (dependency)
- Bump holidays to 0.108 ([@gjohansson-ST] - [#190725]) ([holiday docs]) ([workday docs]) (dependency)
- Bump xknx to 4.1.1 ([@farmio] - [#190766]) ([knx docs]) (dependency)
- Bump zm-py to 0.5.12 ([@nabbi] - [#190768]) ([zoneminder docs]) (dependency)
- Only fetch account's read resolution on Opower incremental updates ([@tronikos] - [#190808]) ([opower docs])
- fix vesync missing modes ([@cdnninja] - [#190803]) ([vesync docs])
- Revert removal of energy log sensors for myuplink ([@astrandb] - [#190696]) ([myuplink docs])
- Use PowerState for the first power check after setup for SamsungTV ([@chemelli74] - [#190882]) ([samsungtv docs])
- Update frontend to 20261028.5 ([@bramkragten] - [#190925]) ([frontend docs]) (dependency)
- Delay La Marzocco settings refresh after firmware update ([@zweckj] - [#190926]) ([lamarzocco docs])
- Add mm to homee units ([@lazerg] - [#190649]) ([homee docs])
- Map ESPHome climate defrosting action ([@jjprz] - [#189776]) ([esphome docs])
- Fix Agent DVR alarm panel update when no profile is active ([@ispysoftware] - [#191023]) ([agent_dvr docs])
- Skip duplicate device probe after key validation in Midea ([@chemelli74] - [#191041]) ([midea docs])
- Fix Tomorrow.io never polling after setup ([@raman325] - [#191017]) ([tomorrowio docs])
- Bump velbus-aio to 2026.11.0 ([@cereal2nd] - [#191095]) ([velbus docs]) (dependency)
- Bump aiovitesy to 1.4.8 ([@chemelli74] - [#191098]) ([vitesy docs]) (dependency)
- Bump knx-frontend to 2026.11.8.11926 ([@farmio] - [#191159]) ([knx docs]) (dependency)
- Bump aiowebostv to 1.0.1 ([@thecode] - [#191134]) ([webostv docs]) (dependency)
- Log Marketplace rate limit connection errors without a traceback ([@janvt] - [#191093]) ([marketplace docs])
- Bump python-google-maps-routing-api to 0.0.4 ([@tronikos] - [#191234]) ([google_travel_time docs])
- Bump python-google-drive-api to 0.2.1 ([@tronikos] - [#191233]) ([google_drive docs])
- Bump python-google-weather-api to 0.0.10 ([@tronikos] - [#191235]) ([google_weather docs])
- Bump androidtvremote2 to 0.3.3 ([@tronikos] - [#191214]) ([androidtv_remote docs]) (dependency)
- Fetch the Marketplace README again after an install or uninstall ([@alexhass] - [#191129]) ([marketplace docs])
- Bump lorawan-connection to 1.3.1 ([@balloob] - [#191052]) ([chirpstack docs]) ([lorawan docs]) ([thethingsnetwork_lorawan docs]) (dependency)
- Bump renault-api to v0.6.3 ([@empty88] - [#191068]) ([renault docs]) (dependency)
- bump pyvesync to 3.5.1 ([@cdnninja] - [#191265]) ([vesync docs]) (dependency)
- Fix Shelly RPC cover not closed at position 0 ([@thecode] - [#191287]) ([shelly docs])
- Bump lorawan-connection to 1.3.2 ([@balloob] - [#191271]) ([chirpstack docs]) ([lorawan docs]) ([thethingsnetwork_lorawan docs]) (dependency)
- Bump opower to 0.23.1 ([@tronikos] - [#191341]) ([opower docs]) (dependency)
- Bump aioswitcher to 6.5.0 ([@thecode] - [#191336]) ([switcher_kis docs]) (dependency)
- Explain ChirpStack HTTP/2 and certificate connection failures ([@balloob] - [#191055]) ([chirpstack docs]) ([lorawan docs]) ([thethingsnetwork_lorawan docs])
- Retry SolarEdge Modbus poll when the first sub-system times out ([@tronikos] - [#191357]) ([solaredge_modbus docs])
- SolarEdge: Allow removing devices when no API key is configured ([@tronikos] - [#191373]) ([solaredge docs])
- Bump my-PV library to 0.0.17 ([@rrooggiieerr] - [#191577]) ([my_pv docs]) (dependency)
- Fix Kostal Plenticore Integration after Firmware Upgrade ([@stegm] - [#189884]) ([kostal_plenticore docs]) (dependency)
- Link the Foreca setup step to the Freemium sign-up page ([@EetuPelkonen] - [#191573]) ([foreca docs])
- Bump pyoverkiz to 2.3.2 ([@joostlek] - [#191589]) ([overkiz docs]) (dependency)
- Fix WeatherFlow Cloud entities getting stuck when a station disappears from the payload ([@zhengqiuyang] - [#191537]) ([weatherflow_cloud docs])
- Fix NUT alarm sensor updates ([@skcc321] - [#191479]) ([nut docs])
- Use random webhook id for ONVIF events ([@MartinHjelmare] - [#191606]) ([onvif docs])
- Fix KeyError in tplink_omada device and switch port sensors ([@zhengqiuyang] - [#190963]) ([tplink_omada docs])

[#189776]: https://github.com/home-assistant/core/pull/189776
[#189884]: https://github.com/home-assistant/core/pull/189884
[#190145]: https://github.com/home-assistant/core/pull/190145
[#190430]: https://github.com/home-assistant/core/pull/190430
[#190440]: https://github.com/home-assistant/core/pull/190440
[#190447]: https://github.com/home-assistant/core/pull/190447
[#190471]: https://github.com/home-assistant/core/pull/190471
[#190486]: https://github.com/home-assistant/core/pull/190486
[#190498]: https://github.com/home-assistant/core/pull/190498
[#190501]: https://github.com/home-assistant/core/pull/190501
[#190515]: https://github.com/home-assistant/core/pull/190515
[#190539]: https://github.com/home-assistant/core/pull/190539
[#190576]: https://github.com/home-assistant/core/pull/190576
[#190580]: https://github.com/home-assistant/core/pull/190580
[#190623]: https://github.com/home-assistant/core/pull/190623
[#190624]: https://github.com/home-assistant/core/pull/190624
[#190640]: https://github.com/home-assistant/core/pull/190640
[#190645]: https://github.com/home-assistant/core/pull/190645
[#190649]: https://github.com/home-assistant/core/pull/190649
[#190696]: https://github.com/home-assistant/core/pull/190696
[#190701]: https://github.com/home-assistant/core/pull/190701
[#190725]: https://github.com/home-assistant/core/pull/190725
[#190766]: https://github.com/home-assistant/core/pull/190766
[#190768]: https://github.com/home-assistant/core/pull/190768
[#190803]: https://github.com/home-assistant/core/pull/190803
[#190808]: https://github.com/home-assistant/core/pull/190808
[#190882]: https://github.com/home-assistant/core/pull/190882
[#190925]: https://github.com/home-assistant/core/pull/190925
[#190926]: https://github.com/home-assistant/core/pull/190926
[#190963]: https://github.com/home-assistant/core/pull/190963
[#191017]: https://github.com/home-assistant/core/pull/191017
[#191023]: https://github.com/home-assistant/core/pull/191023
[#191041]: https://github.com/home-assistant/core/pull/191041
[#191052]: https://github.com/home-assistant/core/pull/191052
[#191055]: https://github.com/home-assistant/core/pull/191055
[#191068]: https://github.com/home-assistant/core/pull/191068
[#191093]: https://github.com/home-assistant/core/pull/191093
[#191095]: https://github.com/home-assistant/core/pull/191095
[#191098]: https://github.com/home-assistant/core/pull/191098
[#191129]: https://github.com/home-assistant/core/pull/191129
[#191134]: https://github.com/home-assistant/core/pull/191134
[#191159]: https://github.com/home-assistant/core/pull/191159
[#191214]: https://github.com/home-assistant/core/pull/191214
[#191233]: https://github.com/home-assistant/core/pull/191233
[#191234]: https://github.com/home-assistant/core/pull/191234
[#191235]: https://github.com/home-assistant/core/pull/191235
[#191265]: https://github.com/home-assistant/core/pull/191265
[#191271]: https://github.com/home-assistant/core/pull/191271
[#191287]: https://github.com/home-assistant/core/pull/191287
[#191336]: https://github.com/home-assistant/core/pull/191336
[#191341]: https://github.com/home-assistant/core/pull/191341
[#191357]: https://github.com/home-assistant/core/pull/191357
[#191373]: https://github.com/home-assistant/core/pull/191373
[#191479]: https://github.com/home-assistant/core/pull/191479
[#191537]: https://github.com/home-assistant/core/pull/191537
[#191573]: https://github.com/home-assistant/core/pull/191573
[#191577]: https://github.com/home-assistant/core/pull/191577
[#191589]: https://github.com/home-assistant/core/pull/191589
[#191606]: https://github.com/home-assistant/core/pull/191606
[@DAB-LABS]: https://github.com/DAB-LABS
[@EetuPelkonen]: https://github.com/EetuPelkonen
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@RaHehl]: https://github.com/RaHehl
[@alexhass]: https://github.com/alexhass
[@astrandb]: https://github.com/astrandb
[@balloob]: https://github.com/balloob
[@bhamiltoncx]: https://github.com/bhamiltoncx
[@bramkragten]: https://github.com/bramkragten
[@cdnninja]: https://github.com/cdnninja
[@cereal2nd]: https://github.com/cereal2nd
[@chemelli74]: https://github.com/chemelli74
[@empty88]: https://github.com/empty88
[@farmio]: https://github.com/farmio
[@frenck]: https://github.com/frenck
[@gittastic]: https://github.com/gittastic
[@gjohansson-ST]: https://github.com/gjohansson-ST
[@ispysoftware]: https://github.com/ispysoftware
[@jamesonuk]: https://github.com/jamesonuk
[@janvt]: https://github.com/janvt
[@jbouwh]: https://github.com/jbouwh
[@jjprz]: https://github.com/jjprz
[@joostlek]: https://github.com/joostlek
[@lazerg]: https://github.com/lazerg
[@nabbi]: https://github.com/nabbi
[@puddly]: https://github.com/puddly
[@raman325]: https://github.com/raman325
[@rrooggiieerr]: https://github.com/rrooggiieerr
[@skcc321]: https://github.com/skcc321
[@stegm]: https://github.com/stegm
[@thecode]: https://github.com/thecode
[@tronikos]: https://github.com/tronikos
[@zhengqiuyang]: https://github.com/zhengqiuyang
[@zweckj]: https://github.com/zweckj
[agent_dvr docs]: https://www.home-assistant.io/integrations/agent_dvr/
[alexa_devices docs]: https://www.home-assistant.io/integrations/alexa_devices/
[androidtv_remote docs]: https://www.home-assistant.io/integrations/androidtv_remote/
[broadlink docs]: https://www.home-assistant.io/integrations/broadlink/
[chirpstack docs]: https://www.home-assistant.io/integrations/chirpstack/
[esphome docs]: https://www.home-assistant.io/integrations/esphome/
[foreca docs]: https://www.home-assistant.io/integrations/foreca/
[frontend docs]: https://www.home-assistant.io/integrations/frontend/
[google_drive docs]: https://www.home-assistant.io/integrations/google_drive/
[google_travel_time docs]: https://www.home-assistant.io/integrations/google_travel_time/
[google_weather docs]: https://www.home-assistant.io/integrations/google_weather/
[google_wifi docs]: https://www.home-assistant.io/integrations/google_wifi/
[holiday docs]: https://www.home-assistant.io/integrations/holiday/
[homee docs]: https://www.home-assistant.io/integrations/homee/
[homekit docs]: https://www.home-assistant.io/integrations/homekit/
[knx docs]: https://www.home-assistant.io/integrations/knx/
[kostal_plenticore docs]: https://www.home-assistant.io/integrations/kostal_plenticore/
[lamarzocco docs]: https://www.home-assistant.io/integrations/lamarzocco/
[lorawan docs]: https://www.home-assistant.io/integrations/lorawan/
[marketplace docs]: https://www.home-assistant.io/integrations/marketplace/
[midea docs]: https://www.home-assistant.io/integrations/midea/
[mqtt docs]: https://www.home-assistant.io/integrations/mqtt/
[my_pv docs]: https://www.home-assistant.io/integrations/my_pv/
[myuplink docs]: https://www.home-assistant.io/integrations/myuplink/
[nexia docs]: https://www.home-assistant.io/integrations/nexia/
[nut docs]: https://www.home-assistant.io/integrations/nut/
[onvif docs]: https://www.home-assistant.io/integrations/onvif/
[opower docs]: https://www.home-assistant.io/integrations/opower/
[overkiz docs]: https://www.home-assistant.io/integrations/overkiz/
[renault docs]: https://www.home-assistant.io/integrations/renault/
[samsungtv docs]: https://www.home-assistant.io/integrations/samsungtv/
[shelly docs]: https://www.home-assistant.io/integrations/shelly/
[simplisafe docs]: https://www.home-assistant.io/integrations/simplisafe/
[solaredge docs]: https://www.home-assistant.io/integrations/solaredge/
[solaredge_modbus docs]: https://www.home-assistant.io/integrations/solaredge_modbus/
[switcher_kis docs]: https://www.home-assistant.io/integrations/switcher_kis/
[thethingsnetwork_lorawan docs]: https://www.home-assistant.io/integrations/thethingsnetwork_lorawan/
[tomorrowio docs]: https://www.home-assistant.io/integrations/tomorrowio/
[tplink_omada docs]: https://www.home-assistant.io/integrations/tplink_omada/
[unifi docs]: https://www.home-assistant.io/integrations/unifi/
[velbus docs]: https://www.home-assistant.io/integrations/velbus/
[vesync docs]: https://www.home-assistant.io/integrations/vesync/
[vitesy docs]: https://www.home-assistant.io/integrations/vitesy/
[weatherflow_cloud docs]: https://www.home-assistant.io/integrations/weatherflow_cloud/
[webostv docs]: https://www.home-assistant.io/integrations/webostv/
[workday docs]: https://www.home-assistant.io/integrations/workday/
[zha docs]: https://www.home-assistant.io/integrations/zha/
[zoneminder docs]: https://www.home-assistant.io/integrations/zoneminder/

### 2026.11.0 - 2026-11-04
Source: https://github.com/home-assistant/core/releases/tag/2026.11.0

Home Assistant 2026.11 is here! 🎉

Read all about it in the [release notes](https://www.home-assistant.io/blog/2026/11/04/release-202611/).

- 38 new integrations
- 5,827 pull requests by 557 people
- [Full changelog](https://www.home-assistant.io/changelogs/core-2026.11)

Enjoy the release!

### 2026.11.0b6 (pre-release) - 2026-11-04
Source: https://github.com/home-assistant/core/releases/tag/2026.11.0b6

- Fix No devices found translation for OKOK Scale (@rrooggiieerr - #190360)
- Append legacy to old flic integration (@joostlek - #190364)
- Bump pydaikin to 2.22.0 (@hannnnn-l - #189794)
- Bump pydaikin to 2.22.1 (@thorstenhornung1 - #190270)
- Bump spotifyaio to 2.1.0 (@joostlek - #190363)
- Bump volvocarsapi to v0.5.0 (@thomasddn - #190380)
- Handle all httpx errors in PrusaLink coordinator (@joostlek - #190392)
- Bump zha-quirks to 2.4.1 (@TheJulianJES - #190397)

### 2026.11.0b5 (pre-release) - 2026-11-04
Source: https://github.com/home-assistant/core/releases/tag/2026.11.0b5

- Add GL.iNet brand (@joostlek - #189014)
- Fix reload loop on devices without traffic data in FRITZ!Box Tools (@jimjaeger - #189614)
- Add websocket command to explain target excludes (@jpbede - #190119)
- Bump pysnooz to 0.10.1 (@AustinBrunkhorst - #190140)
- Add China mirror support to the Marketplace (@frenck - #190251)
- Fix Netatmo update failing when the publisher queue changes mid-fetch (@cgtobi - #190262)
- Bump aiowebostv to 1.0.0 (@thecode - #190265)
- Fix MQTT entry reload with discovered tags or device triggers (@jbouwh - #190275)
- Run delayed commands as the user who set the timer (@balloob - #190287)
- Bump tuya-device-handlers to 0.0.34 (@epenet - #190327)
- Unregister Tedee webhooks on config entry unload (@zweckj - #190328)
- Allow a grace period for Tedee bridge auth errors before reauth (@zweckj - #190338)
- Reolink two-way audio in options flow (@starkillerOG - #190354)
- Update frontend to 20261028.4 (@bramkragten - #190359)

### 2026.11.0b4 (pre-release) - 2026-11-03
Source: https://github.com/home-assistant/core/releases/tag/2026.11.0b4

- Bump aiovodafone to 3.3.11 (@chemelli74 - #188591)
- Treat missing iCloud Reminders zone as an acceptable state (@timlaing - #189369)
- Import LiteLLM client resources outside the event loop (@cpruijsen - #189833)
- Publish pytest package on PyPI (@joostlek - #190049)
- Bump pypalazzetti to 0.1.21 (@dotvav - #190076)
- Report Freebox connection timeouts as cannot connect (@epenet - #190079)
- Fix palazzetti slow communication (@dotvav - #190080)
- Pass the airvisual_pro device model as a string (@gjohansson-ST - #190082)
- Bump aioamazondevices to 17.2.4 (@jamesonuk - #190086)
- Bump samsungtvws to 3.0.7 (@chemelli74 - #190087)
- Bump okokscale to 0.0.5 (@rrooggiieerr - #190089)
- Add extra bluetooth registrations for OKOK Scale (@rrooggiieerr - #190099)
- Fix an evohome override duration that spans a change to/from DST (@zxdavb - #190109)
- Bump xknx to 4.1.0 (@farmio - #190116)
- Bump knx-frontend to 2026.11.2.195507 (@farmio - #190120)
- Tasmota total sensor mappings (@jziolkowski - #190133)
- Bump pychromecast to 14.1.1 (@emontnemery - #190164)
- Fix Sofar fault event replaying old faults after a night setup (@darkrain-nl - #190165)
- Fix NRGkick host normalization for URLs (@andijakl - #190166)

### 2026.11.0b3 (pre-release) - 2026-11-02
Source: https://github.com/home-assistant/core/releases/tag/2026.11.0b3

- Add temperature device class to Teslemetry module temperature sensors (@Bre77 - #189012)
- Remove duplicate Airthings BLE devices left by incomplete reads (@joostlek - #189324)
- [airtouch5] Add support for new intelligent auto AcFanSpeed item (@danzel - #189389)
- Don't block SwitchBot migration when only passive scanners hear the device (@joostlek - #189400)
- Fix Sofar reload loop and phantom sensors after a night setup (@darkrain-nl - #189423)
- Deprecate silent and default speeds in Velux covers (@gjohansson-ST - #189438)
- Add a title and icon to the Marketplace panel (@piitaya - #189511)
- Fix blocking jsonschema load in MCP tool calls (@lukelloyd1985 - #189516)
- Share Modbus connection setup strings across integrations (@balloob - #189555)
- Only provide the Flic Twist numbers the push-twist mode supports (@alhia - #189573)
- Update frontend to 20261028.2 (@bramkragten - #189624)
- Handle unset favorite state in Music Assistant actions (@arturpragacz - #189634)
- Fix OpenRouter calling tools twice (@RyabovNick - #189701)
- Bump VoIP utils to 0.5.1 (@jaminh - #189747)
- Bump kaco-serial to 1.0.3 (@g4bri3lDev - #189750)
- Bump pyjvcprojector to 2.1.1 (@SteveEasley - #189751)
- Fix Panasonic Viera TVs without the PAC service reported as off (@jerome-pouiller - #189767)
- Bump zeroconf to 0.152.0 (@bdraco - #189785)
- Bump aioesphomeapi to 46.25.0 (@bdraco - #189786)
- Fix Matter battery time sensors not discovered when value is null (@lboue - #189804)
- Bump aioswitcher to 6.4.0 (@thecode - #189818)
- Add Bluetooth connectivity metadata to integrations (@balloob - #189894)
- Add cloud connectivity metadata to integrations (@balloob - #189895)
- Add DALI connectivity metadata to integrations (@balloob - #189896)
- Add DECT connectivity metadata to integrations (@balloob - #189897)
- Add EnOcean connectivity metadata to integrations (@balloob - #189898)
- Add ESPHome connectivity metadata to integrations (@balloob - #189899)
- Add HomeKit connectivity metadata to integrations (@balloob - #189900)
- Add infrared connectivity metadata to integrations (@balloob - #189902)
- Add Insteon connectivity metadata to integrations (@balloob - #189903)
- Add KNX connectivity metadata to integrations (@balloob - #189904)
- Add LoRaWAN connectivity metadata to integrations (@balloob - #189905)
- Add Matter connectivity metadata to integrations (@balloob - #189906)
- Add Modbus connectivity metadata to integrations (@balloob - #189907)
- Add MQTT connectivity metadata to integrations (@balloob - #189908)
- Add connectivity metadata for integrations with multiple connection types (@balloob - #189909)
- Add local network connectivity metadata to integrations (@balloob - #189910)
- Add 1-Wire connectivity metadata to integrations (@balloob - #189911)
- Add radio frequency connectivity metadata to integrations (@balloob - #189912)
- Add serial connectivity metadata to integrations (@balloob - #189913)
- Add X10 connectivity metadata to integrations (@balloob - #189914)
- Add Zigbee connectivity metadata to integrations (@balloob - #189915)
- Add Z-Wave connectivity metadata to integrations (@balloob - #189916)
- bump soco to 0.32.1 (@PeteRager - #189917)
- Bump universal-silabs-flasher to 1.3.0 (@puddly - #189929)
- Fix zengge legacy platform setup not being a coroutine (@gjohansson-ST - #189934)
- Clear Teslemetry gateway repair on first successful local poll (@Bre77 - #189947)
- Bump skoda-public-api to 1.4.0 (@DavidMagyarics - #189997)
- Fix Flic Button pairing when the flow is aborted or refreshed (@alhia - #190005)
- Fix wrong breaks_in_version for device tracker deprecation (@emontnemery - #190020)
- Handle Flic Button connection state per device (@alhia - #190029)
- Fix the Flic Button pairing instructions (@alhia - #190033)
- Remove redundant comments from Flic Button (@alhia - #190069)
- Update frontend to 20261028.3 (@bramkragten - #190085)

### 2026.11.0b2 (pre-release) - 2026-10-30
Source: https://github.com/home-assistant/core/releases/tag/2026.11.0b2

- Bump pyanglianwater to 3.3.3 (@pantherale0 - #189350)
- Do not end a truncated entity ID with an underscore (@weatherhog - #189403)
- Fixed some missing action validation cases for Satel Integra (@Tommatheussen - #189415)
- Govee light local temperature ranges (@Galorhallen - #189442)
- Show ZBT-2 and ZBT-1 connections via ESPHome serial proxies (@puddly - #189450)
- Update Marketplace update entities when a repository is refreshed from its page (@Markus98 - #189452)
- Prefer cloud custom domains in get_url (@balloob - #189471)
- Fix aerosmart polling after general timeout (@kayloehmann - #189475)
- Bump py-synologydsm-api to 2.11.1 (@mib1185 - #189479)
- Bump pyfirefly to 0.1.17 (@erwindouna - #189480)
- Bump pystiebeleltron to 0.10.1 (@Optic00 - #189495)
- Update knx-frontend to 2026.10.29.192948 (@farmio - #189505)
- Bump midea-local to 15.0.0 (@rokam - #189508)
- Close shared modbus connections when HA stops or restarts (@WillCodeForCats - #189514)
- Bump arcam-fmj to 3.1.1 (@elupus - #189518)
- Bump sofar-modbus to 0.25.3 (@darkrain-nl - #189540)
- Bump pyflic-ble to 0.2.6 (@alhia - #189543)
- Bump tuya-device-handlers to 0.0.33 (@LCouvry - #189556)

### 2026.11.0b1 (pre-release) - 2026-10-29
Source: https://github.com/home-assistant/core/releases/tag/2026.11.0b1

- Use the standard cover speeds in Overkiz (@Bascht74 - #188980)
- Retry Control4 setup when the first poll fails (@davidrecordon - #188992)
- Match the Shelly outbound WebSocket repair on the URL path (@cpruijsen - #189255)
- Bump hass-nabucasa to 2.8.1 (@javitonino - #189295)
- Wait for diagnostics platforms in device diagnostics test helper (@joostlek - #189299)
- Align cloud auth request timeouts with hass-nabucasa (@javitonino - #189309)
- Fix Plugwise removing the started listener twice (@joostlek - #189313)
- Keep Withings device polling active with webhooks (@Herbertmt978 - #189332)
- Bump zinvolt to 1.1.1 (@joostlek - #189334)
- Retain the latest Withings workout on refresh (@Herbertmt978 - #189339)
- Recommend Intermediate v6 and clarify the http SSL profile repair (@agners - #189341)
- Pin srptools below 2 to fix Apple TV (@piitaya - #189349)
- Fix System Monitor IP sensor setup with missing addresses (@jagostinhoj - #189353)
- Bump ZHA to 2.4.2 (@puddly - #189385)
- Bump python-open-router to 0.5.0 (@joostlek - #189401)
- Read the Supervisor log for the integration log history (@erwindouna - #189404)
- Bump pylamarzocco to 2.5.3 (@zweckj - #189408)
- Bump sofar-modbus to 0.25.1 (@darkrain-nl - #189413)
- Bump aiopowerwall to 0.10.0 (@Bre77 - #189424)
- Bump idasen-ha to 3.0.2 (@abmantis - #189426)
- Bump sofar-modbus to 0.25.2 (@darkrain-nl - #189437)
- Fix flaky WiZ reconfigure loaded entry test (@joostlek - #189298)
- Show the AI tools field as a checkbox list (@piitaya - #189320)
- Ask to accept the La Marzocco privacy policy in config and reauth flows (@zweckj - #189414)
- Use stored data in Nord Pool get prices action (@gjohansson-ST - #189455)
- Use the request origin for MCP server icon URLs (@balloob - #189460)
- Update frontend to 20261028.1 (@bramkragten - #189465)

### 2026.11.0b0 (pre-release) - 2026-10-28
Source: https://github.com/home-assistant/core/releases/tag/2026.11.0b0

Beta release notes can be found here: https://rc.home-assistant.io/latest-release-notes

Please note that these release notes are a work in progress. 👷‍♀️ We will be completing them over the next couple of days. Not all features might be final yet, and some features _**may not** make it into the final release_.

---

**Want to help test the beta?** Awesome! ❤️ We have documented how you [can join our beta channel and install the beta here](https://www.home-assistant.io/common-tasks/os/#running-a-beta-version).

While running the beta, we highly recommend joining our _#beta_ channel on the [Home Assistant Discord chat](https://www.home-assistant.io/join-chat)! 💬 Most developers and beta testers are in this channel during the beta period to share experiences, ideas, and iterate over new features, fine-tuning them before the final release. It's a really fun place to hang out. 😎

**Reporting issues**: As this is a beta test, you might encounter unexpected behavior or issues. 🐞 We use the GitHub issue tracker to track beta issues. You can find our issue trackers and the reported issues during beta here:

- [Report(ed) beta **dashboards/UI/frontend** issues](https://github.com/home-assistant/frontend/milestone/150)
- [Report(ed) beta **integrations/automations/backend/core** issues](https://github.com/home-assistant/core/milestone/842)
- [Report(ed) beta **documentation** issues](https://github.com/home-assistant/home-assistant.io/milestone/156)

🙏 When reporting issues, **make sure to mention the exact beta version you are running** in the issue description. This will help us identify and track the issue correctly. Read more about [reporting issues here](https://www.home-assistant.io/help/reporting_issues/).

### 2026.10.4 - 2026-10-24
Source: https://github.com/home-assistant/core/releases/tag/2026.10.4

- Raise aiohttp client header limits to 64 KiB ([@MichaelMKKelly] - [#188329])
- Bump pylutron-caseta to 0.30.0 ([@TheJulianJES] - [#188388]) ([lutron_caseta docs]) (dependency)

[#188329]: https://github.com/home-assistant/core/pull/188329
[#188388]: https://github.com/home-assistant/core/pull/188388
[@MichaelMKKelly]: https://github.com/MichaelMKKelly
[@TheJulianJES]: https://github.com/TheJulianJES
[lutron_caseta docs]: https://www.home-assistant.io/integrations/lutron_caseta

### 2026.10.3 - 2026-10-23
Source: https://github.com/home-assistant/core/releases/tag/2026.10.3

- Fix Proxmox VE update version detection ([@ezaekiel] - [#184823]) ([proxmoxve docs])
- Fix duplicate access events in UniFi Access integration ([@imhotep] - [#185160]) ([unifi_access docs])
- Handle missing Omada controller update fields ([@rubempoli] - [#185164]) ([tplink_omada docs])
- Bump wheels and base image to 2026.10.0 ([@agners] - [#185227]) (dependency)
- Upgrade runner to Ubuntu 26.04 ([@edenhaus] - [#186424])
- Bump Python to 3.14.8 ([@edenhaus] - [#186429]) (dependency)
- Create new SSL context instead of sharing context in SMTP integration ([@tr4nt0r] - [#186812]) ([smtp docs])
- Update uv to 0.12.24 (@renovate] - [#186899]) (dependency)
- Fix missing EnergyZero gas prices before 06:00 ([@klaasnicolaas] - [#186917]) ([energyzero docs])
- Bump opower to 0.22.3 ([@tronikos] - [#186928]) ([opower docs]) (dependency)
- Update uv to 0.13.0 (@renovate - [#186930]) (dependency)
- Handle errors in Synology DSM button press actions ([@mib1185] - [#186931]) ([synology_dsm docs])
- Hold off the bootstrap timeout while the KNX telegram store initializes ([@farmio] - [#186980]) ([knx docs])
- Constrain bitstring<5 to fix edl21 (pysml incompatibility) ([@SchmidSP] - [#186985])
- Fix Sensibo full_state action modifying the coordinator data ([@DeviousCardi] - [#187014]) ([sensibo docs])
- Correct the mix-ed up lock and device lock FRITZ!SmartHome sensors ([@mib1185] - [#187119]) ([fritzbox docs])
- Fix Home Connect event listener stopping on token refresh errors ([@nikslim] - [#187207]) ([home_connect docs])
- Bump blebox-uniapi to v2.5.8 ([@bkobus-bbx] - [#183968]) ([blebox docs]) (dependency)
- Bump blebox-uniapi to v2.5.9 ([@bkobus-bbx] - [#187300]) ([blebox docs]) (dependency)
- Fix holiday category selector translations ([@gjohansson-ST] - [#187606]) ([holiday docs])
- Bump pyhive-integration to 1.0.10 ([@KJonline] - [#187610]) ([hive docs]) (dependency)
- Update uv to 0.13.4 ([@edenhaus] - [#187742]) (dependency)
- Bump pynina to 1.0.4 ([@DeerMaximum] - [#187868]) ([nina docs]) (dependency)
- Bump victron-vrm to 0.1.14 ([@AndyTempel] - [#188016]) ([victron_remote_monitoring docs]) (dependency)
- Bump base image to 2026.10.1 ([@edenhaus] - [#188204]) (dependency)
- Update frontend to 20260930.5 ([@bramkragten] - [#188206]) ([frontend docs]) (dependency)
- Update uv to 0.13.5 (@renovate - [#188208]) (dependency)

[#183968]: https://github.com/home-assistant/core/pull/183968
[#184707]: https://github.com/home-assistant/core/pull/184707
[#184823]: https://github.com/home-assistant/core/pull/184823
[#185160]: https://github.com/home-assistant/core/pull/185160
[#185164]: https://github.com/home-assistant/core/pull/185164
[#185227]: https://github.com/home-assistant/core/pull/185227
[#185554]: https://github.com/home-assistant/core/pull/185554
[#186424]: https://github.com/home-assistant/core/pull/186424
[#186429]: https://github.com/home-assistant/core/pull/186429
[#186812]: https://github.com/home-assistant/core/pull/186812
[#186899]: https://github.com/home-assistant/core/pull/186899
[#186913]: https://github.com/home-assistant/core/pull/186913
[#186917]: https://github.com/home-assistant/core/pull/186917
[#186928]: https://github.com/home-assistant/core/pull/186928
[#186930]: https://github.com/home-assistant/core/pull/186930
[#186931]: https://github.com/home-assistant/core/pull/186931
[#186980]: https://github.com/home-assistant/core/pull/186980
[#186985]: https://github.com/home-assistant/core/pull/186985
[#187014]: https://github.com/home-assistant/core/pull/187014
[#187119]: https://github.com/home-assistant/core/pull/187119
[#187207]: https://github.com/home-assistant/core/pull/187207
[#187300]: https://github.com/home-assistant/core/pull/187300
[#187332]: https://github.com/home-assistant/core/pull/187332
[#187606]: https://github.com/home-assistant/core/pull/187606
[#187610]: https://github.com/home-assistant/core/pull/187610
[#187742]: https://github.com/home-assistant/core/pull/187742
[#187868]: https://github.com/home-assistant/core/pull/187868
[#187985]: https://github.com/home-assistant/core/pull/187985
[#188016]: https://github.com/home-assistant/core/pull/188016
[#188204]: https://github.com/home-assistant/core/pull/188204
[#188206]: https://github.com/home-assistant/core/pull/188206
[#188208]: https://github.com/home-assistant/core/pull/188208
[@AndyTempel]: https://github.com/AndyTempel
[@DeerMaximum]: https://github.com/DeerMaximum
[@DeviousCardi]: https://github.com/DeviousCardi
[@KJonline]: https://github.com/KJonline
[@SchmidSP]: https://github.com/SchmidSP
[@agners]: https://github.com/agners
[@bkobus-bbx]: https://github.com/bkobus-bbx
[@bramkragten]: https://github.com/bramkragten
[@edenhaus]: https://github.com/edenhaus
[@ezaekiel]: https://github.com/ezaekiel
[@farmio]: https://github.com/farmio
[@frenck]: https://github.com/frenck
[@gjohansson-ST]: https://github.com/gjohansson-ST
[@imhotep]: https://github.com/imhotep
[@jamesonuk]: https://github.com/jamesonuk
[@klaasnicolaas]: https://github.com/klaasnicolaas
[@mib1185]: https://github.com/mib1185
[@nikslim]: https://github.com/nikslim
[@rubempoli]: https://github.com/rubempoli
[@tr4nt0r]: https://github.com/tr4nt0r
[@tronikos]: https://github.com/tronikos
[alexa_devices docs]: https://www.home-assistant.io/integrations/alexa_devices/
[blebox docs]: https://www.home-assistant.io/integrations/blebox/
[energyzero docs]: https://www.home-assistant.io/integrations/energyzero/
[fritzbox docs]: https://www.home-assistant.io/integrations/fritzbox/
[frontend docs]: https://www.home-assistant.io/integrations/frontend/
[hive docs]: https://www.home-assistant.io/integrations/hive/
[holiday docs]: https://www.home-assistant.io/integrations/holiday/
[home_connect docs]: https://www.home-assistant.io/integrations/home_connect/
[knx docs]: https://www.home-assistant.io/integrations/knx/
[nina docs]: https://www.home-assistant.io/integrations/nina/
[opower docs]: https://www.home-assistant.io/integrations/opower/
[proxmoxve docs]: https://www.home-assistant.io/integrations/proxmoxve/
[sensibo docs]: https://www.home-assistant.io/integrations/sensibo/
[smtp docs]: https://www.home-assistant.io/integrations/smtp/
[synology_dsm docs]: https://www.home-assistant.io/integrations/synology_dsm/
[tplink_omada docs]: https://www.home-assistant.io/integrations/tplink_omada/
[unifi_access docs]: https://www.home-assistant.io/integrations/unifi_access/
[victron_remote_monitoring docs]: https://www.home-assistant.io/integrations/victron_remote_monitoring/

### 2026.10.2 - 2026-10-16
Source: https://github.com/home-assistant/core/releases/tag/2026.10.2

- Fix IndexError on out-of-range heater levels in Tesla Fleet ([@sebr] - [#178049]) ([tesla_fleet docs])
- Deduplicate sleepers within a single SleepIQ bed ([@derekcentrico] - [#181461]) ([sleepiq docs])
- Handle Enphase envoy Session is Closed in background tasks ([@catsmanac] - [#183172]) ([enphase_envoy docs])
- Treat MPD protocol errors as a connection failure ([@mattias-arrelid] - [#184481]) ([mpd docs])
- Bump py-opendisplay to 7.18.1 ([@g4bri3lDev] - [#184911]) ([opendisplay docs]) (dependency)
- Bump aiotankerkoenig to 0.5.5 ([@mib1185] - [#185714]) ([tankerkoenig docs]) (dependency)
- Tankerkoenig handle api errors config flow ([@mib1185] - [#185719]) ([tankerkoenig docs])
- Handle Gemini generation parameters and complete WAV TTS responses ([@oohhddaanngg] - [#185723]) ([google_generative_ai_conversation docs])
- Fix SmartTub error sensor reporting stale historical errors ([@mdz] - [#185726]) ([smarttub docs])
- Bump aiohttp to 3.14.5 ([@bdraco] - [#185746]) (dependency)
- Mark Aquacell sensors unavailable when data is stale ([@alexborro] - [#185762]) ([aquacell docs])
- Bump aionanoleaf2 to 1.0.5 ([@feixm1] - [#185777]) ([nanoleaf docs]) (dependency)
- Bump my-pv to 0.0.13 ([@rrooggiieerr] - [#185797]) ([my_pv docs]) (dependency)
- Catch TimeoutError in the Nettigo Air Monitor integration ([@bieniu] - [#185812]) ([nam docs])
- Ignore devices without TR-064 support during FRITZ!Box Tools SSDP discovery ([@mib1185] - [#185816]) ([fritz docs])
- Bump arcam-fmj to 3.0.1 ([@elupus] - [#185887]) ([arcam_fmj docs]) (dependency)
- Handle Alexa RequireRelink on cloud entity registry updates ([@balloob] - [#185894]) ([cloud docs])
- Redact schedule coordinates in Teslemetry and Tesla Fleet diagnostics ([@Bre77] - [#185905]) ([teslemetry docs]) ([tesla_fleet docs])
- Report a dedicated error when the Tedee bridge has no locks ([@zweckj] - [#185907]) ([tedee docs])
- Prevent WiiM browse failures from marking devices unavailable ([@Linkplay2020] - [#185926]) ([wiim docs])
- Fix group sensor crash when the group has no members ([@joostlek] - [#185931]) ([group docs])
- Do not cut off KNX SQLite telegram store initialization with a timeout ([@farmio] - [#185940]) ([knx docs])
- Bump nyt_games to 1.0.1 ([@joostlek] - [#185968]) ([nyt_games docs]) (dependency)
- Gate Nanoleaf event listener on supports_events ([@loebi-ch] - [#185977]) ([nanoleaf docs])
- Fix MQTT device triggers and tags firing twice after reload ([@klejejs] - [#185998]) ([mqtt docs])
- Fix FRITZ!SmartHome SSDP host selection ([@mib1185] - [#186029]) ([fritzbox docs])
- switch Broadlink to broadlink-async (fixes #184800, replaces #184806) ([@DAB-LABS] - [#186053]) ([broadlink docs])
- Fix weatherflow last_reset updating on every device report ([@jeeftor] - [#186141]) ([weatherflow docs])
- Bump weatherflow4py to 1.5.12 ([@jeeftor] - [#186142]) ([weatherflow_cloud docs]) (dependency)
- Bump intellifire4py to 4.5.6 ([@jeeftor] - [#186143]) ([intellifire docs]) (dependency)
- Fix scrape subentry reconfigure flow not finishing ([@joostlek] - [#186144]) ([scrape docs])
- pin pycares to 5.0.1 ([@aclerici38] - [#186164])
- Allow a list of states for state conditions with a duration ([@emontnemery] - [#186165])
- Bump airthings-ble to 1.3.1 ([@LaStrada] - [#186387]) ([airthings_ble docs]) (dependency)
- Guard owner and existing credentials in auth provider create command ([@zweckj] - [#186398]) ([config docs])
- Fetch missing Renault vehicle details ([@epenet] - [#186402]) ([renault docs])
- Fix Discogs random record sensor when release has no format description ([@cerealkiller57540] - [#186405]) ([discogs docs])
- Fix permissions validation for ProxmoxVE ([@CoMPaTech] - [#186420]) ([proxmoxve docs])
- Hide MELCloud Home swing modes on units without vanes ([@erwindouna] - [#186468]) ([melcloud_home docs])
- Fix modbus reload without YAML config ([@joyjit] - [#186554]) ([modbus docs])
- Revoke refresh tokens when removing a user ([@frenck] - [#186558])
- Redact credentials and host in SFR Box diagnostics ([@epenet] - [#186668]) ([sfr_box docs])
- Fix SolarEdge module statistics sum resetting after a gap ([@tronikos] - [#186753]) ([solaredge docs])
- Bump deebot-client to 18.7.0 ([@edenhaus] - [#186779]) ([ecovacs docs]) (dependency)
- Redact identifying data in NRGkick diagnostics ([@andijakl] - [#186781]) ([nrgkick docs])
- Persist Ecovacs account credentials to avoid device verification ([@erwindouna] - [#186796]) ([ecovacs docs])
- Update frontend to 20260930.4 ([@bramkragten] - [#186813]) ([frontend docs]) (dependency)
- Fix Fritz setup failing when UPnP info lacks NewEnable key ([@mib1185] - [#186896]) ([fritz docs])
- Bump aiomelcloudhome to 0.3.0 ([@erwindouna] - [#185769]) ([melcloud_home docs]) (dependency)
- Pin pypasser below 1.0.0 ([@erwindouna] - [#186527])

[#178049]: https://github.com/home-assistant/core/pull/178049
[#181461]: https://github.com/home-assistant/core/pull/181461
[#183172]: https://github.com/home-assistant/core/pull/183172
[#184481]: https://github.com/home-assistant/core/pull/184481
[#184707]: https://github.com/home-assistant/core/pull/184707
[#184911]: https://github.com/home-assistant/core/pull/184911
[#185554]: https://github.com/home-assistant/core/pull/185554
[#185714]: https://github.com/home-assistant/core/pull/185714
[#185719]: https://github.com/home-assistant/core/pull/185719
[#185723]: https://github.com/home-assistant/core/pull/185723
[#185726]: https://github.com/home-assistant/core/pull/185726
[#185746]: https://github.com/home-assistant/core/pull/185746
[#185762]: https://github.com/home-assistant/core/pull/185762
[#185769]: https://github.com/home-assistant/core/pull/185769
[#185777]: https://github.com/home-assistant/core/pull/185777
[#185797]: https://github.com/home-assistant/core/pull/185797
[#185812]: https://github.com/home-assistant/core/pull/185812
[#185816]: https://github.com/home-assistant/core/pull/185816
[#185887]: https://github.com/home-assistant/core/pull/185887
[#185894]: https://github.com/home-assistant/core/pull/185894
[#185905]: https://github.com/home-assistant/core/pull/185905
[#185907]: https://github.com/home-assistant/core/pull/185907
[#185926]: https://github.com/home-assistant/core/pull/185926
[#185931]: https://github.com/home-assistant/core/pull/185931
[#185940]: https://github.com/home-assistant/core/pull/185940
[#185968]: https://github.com/home-assistant/core/pull/185968
[#185977]: https://github.com/home-assistant/core/pull/185977
[#185998]: https://github.com/home-assistant/core/pull/185998
[#186029]: https://github.com/home-assistant/core/pull/186029
[#186053]: https://github.com/home-assistant/core/pull/186053
[#186141]: https://github.com/home-assistant/core/pull/186141
[#186142]: https://github.com/home-assistant/core/pull/186142
[#186143]: https://github.com/home-assistant/core/pull/186143
[#186144]: https://github.com/home-assistant/core/pull/186144
[#186164]: https://github.com/home-assistant/core/pull/186164
[#186165]: https://github.com/home-assistant/core/pull/186165
[#186387]: https://github.com/home-assistant/core/pull/186387
[#186398]: https://github.com/home-assistant/core/pull/186398
[#186402]: https://github.com/home-assistant/core/pull/186402
[#186405]: https://github.com/home-assistant/core/pull/186405
[#186420]: https://github.com/home-assistant/core/pull/186420
[#186468]: https://github.com/home-assistant/core/pull/186468
[#186527]: https://github.com/home-assistant/core/pull/186527
[#186554]: https://github.com/home-assistant/core/pull/186554
[#186558]: https://github.com/home-assistant/core/pull/186558
[#186668]: https://github.com/home-assistant/core/pull/186668
[#186753]: https://github.com/home-assistant/core/pull/186753
[#186779]: https://github.com/home-assistant/core/pull/186779
[#186781]: https://github.com/home-assistant/core/pull/186781
[#186796]: https://github.com/home-assistant/core/pull/186796
[#186813]: https://github.com/home-assistant/core/pull/186813
[#186896]: https://github.com/home-assistant/core/pull/186896
[@Bre77]: https://github.com/Bre77
[@CoMPaTech]: https://github.com/CoMPaTech
[@DAB-LABS]: https://github.com/DAB-LABS
[@LaStrada]: https://github.com/LaStrada
[@Linkplay2020]: https://github.com/Linkplay2020
[@aclerici38]: https://github.com/aclerici38
[@alexborro]: https://github.com/alexborro
[@andijakl]: https://github.com/andijakl
[@balloob]: https://github.com/balloob
[@bdraco]: https://github.com/bdraco
[@bieniu]: https://github.com/bieniu
[@bramkragten]: https://github.com/bramkragten
[@catsmanac]: https://github.com/catsmanac
[@cerealkiller57540]: https://github.com/cerealkiller57540
[@derekcentrico]: https://github.com/derekcentrico
[@edenhaus]: https://github.com/edenhaus
[@elupus]: https://github.com/elupus
[@emontnemery]: https://github.com/emontnemery
[@epenet]: https://github.com/epenet
[@erwindouna]: https://github.com/erwindouna
[@farmio]: https://github.com/farmio
[@feixm1]: https://github.com/feixm1
[@frenck]: https://github.com/frenck
[@g4bri3lDev]: https://github.com/g4bri3lDev
[@jeeftor]: https://github.com/jeeftor
[@joostlek]: https://github.com/joostlek
[@joyjit]: https://github.com/joyjit
[@klejejs]: https://github.com/klejejs
[@loebi-ch]: https://github.com/loebi-ch
[@mattias-arrelid]: https://github.com/mattias-arrelid
[@mdz]: https://github.com/mdz
[@mib1185]: https://github.com/mib1185
[@oohhddaanngg]: https://github.com/oohhddaanngg
[@rrooggiieerr]: https://github.com/rrooggiieerr
[@sebr]: https://github.com/sebr
[@tronikos]: https://github.com/tronikos
[@zweckj]: https://github.com/zweckj
[airthings_ble docs]: https://www.home-assistant.io/integrations/airthings_ble/
[aquacell docs]: https://www.home-assistant.io/integrations/aquacell/
[arcam_fmj docs]: https://www.home-assistant.io/integrations/arcam_fmj/
[broadlink docs]: https://www.home-assistant.io/integrations/broadlink/
[cloud docs]: https://www.home-assistant.io/integrations/cloud/
[config docs]: https://www.home-assistant.io/integrations/config/
[discogs docs]: https://www.home-assistant.io/integrations/discogs/
[ecovacs docs]: https://www.home-assistant.io/integrations/ecovacs/
[enphase_envoy docs]: https://www.home-assistant.io/integrations/enphase_envoy/
[fritz docs]: https://www.home-assistant.io/integrations/fritz/
[fritzbox docs]: https://www.home-assistant.io/integrations/fritzbox/
[frontend docs]: https://www.home-assistant.io/integrations/frontend/
[google_generative_ai_conversation docs]: https://www.home-assistant.io/integrations/google_generative_ai_conversation/
[group docs]: https://www.home-assistant.io/integrations/group/
[intellifire docs]: https://www.home-assistant.io/integrations/intellifire/
[knx docs]: https://www.home-assistant.io/integrations/knx/
[melcloud_home docs]: https://www.home-assistant.io/integrations/melcloud_home/
[modbus docs]: https://www.home-assistant.io/integrations/modbus/
[mpd docs]: https://www.home-assistant.io/integrations/mpd/
[mqtt docs]: https://www.home-assistant.io/integrations/mqtt/
[my_pv docs]: https://www.home-assistant.io/integrations/my_pv/
[nam docs]: https://www.home-assistant.io/integrations/nam/
[nanoleaf docs]: https://www.home-assistant.io/integrations/nanoleaf/
[nrgkick docs]: https://www.home-assistant.io/integrations/nrgkick/
[nyt_games docs]: https://www.home-assistant.io/integrations/nyt_games/
[opendisplay docs]: https://www.home-assistant.io/integrations/opendisplay/
[proxmoxve docs]: https://www.home-assistant.io/integrations/proxmoxve/
[renault docs]: https://www.home-assistant.io/integrations/renault/
[scrape docs]: https://www.home-assistant.io/integrations/scrape/
[sfr_box docs]: https://www.home-assistant.io/integrations/sfr_box/
[sleepiq docs]: https://www.home-assistant.io/integrations/sleepiq/
[smarttub docs]: https://www.home-assistant.io/integrations/smarttub/
[solaredge docs]: https://www.home-assistant.io/integrations/solaredge/
[tankerkoenig docs]: https://www.home-assistant.io/integrations/tankerkoenig/
[tedee docs]: https://www.home-assistant.io/integrations/tedee/
[tesla_fleet docs]: https://www.home-assistant.io/integrations/tesla_fleet/
[teslemetry docs]: https://www.home-assistant.io/integrations/teslemetry/
[weatherflow docs]: https://www.home-assistant.io/integrations/weatherflow/
[weatherflow_cloud docs]: https://www.home-assistant.io/integrations/weatherflow_cloud/
[wiim docs]: https://www.home-assistant.io/integrations/wiim/

### 2026.10.1 - 2026-10-10
Source: https://github.com/home-assistant/core/releases/tag/2026.10.1

- Split Matter TemperatureOffset range by Thermostat ClusterRevision ([@lboue] - [#180517]) ([matter docs])
- Bump pywaze to 1.2.4 ([@eifinger] - [#184663]) ([waze_travel_time docs]) (dependency)
- Bump pyicloud to 2.7.0 ([@FezVrasta] - [#184728]) ([icloud docs]) (dependency)
- Retry failed Analytics insights refresh ([@chemelli74] - [#184731]) ([analytics_insights docs])
- Fix WLED color modes not following a changed LED setup ([@frenck] - [#184778]) ([wled docs])
- Bump dwdwfsapi to 1.1.0 ([@frenck] - [#184784]) ([dwd_weather_warnings docs]) (dependency)
- Add description for the device selection field in the Qingping config… ([@tengfeili-qingping] - [#184797]) ([qingping docs])
- Send a result for the ZHA reconfigure websocket subscription ([@frenck] - [#184812]) ([zha docs])
- Bump solaredge-web to 0.5.0 ([@tronikos] - [#184821]) ([solaredge docs]) (dependency)
- Keep a missing meter history from blocking Peblar setup ([@frenck] - [#184824]) ([peblar docs])
- Fix `KeyError` in the Airly integration when the API payload contain no sensor data ([@bieniu] - [#184828]) ([airly docs])
- Restore unverified TLS for stream sources and add a verify_ssl option ([@RaHehl] - [#184877]) ([stream docs])
- Fix FRITZ!SmartHome SSDP discovery with hostname presentation URL ([@mib1185] - [#184896]) ([fritzbox docs])
- Only create Bosch SHC child lock switch when ChildProtection exists ([@mosandlt] - [#184908]) ([bosch_shc docs])
- Skip TLS verification for UniFi Protect RTSPS streams ([@RaHehl] - [#184930]) ([unifiprotect docs])
- Return same images as you see on the immich server, even the edited ones ([@mib1185] - [#184955]) ([immich docs])
- Don't report 0 for missing FRITZ!SmartHome powermeter values ([@mib1185] - [#184968]) ([fritzbox docs])
- Reload Immich integration when the server version changes ([@mib1185] - [#184978]) ([immich docs])
- Set state to unknown in Husqvarna Automower error sensor, when error is unknown ([@Thomas55555] - [#185087]) ([husqvarna_automower docs])
- Seed deCONZ group color modes from unreachable lights too ([@marcus13371337] - [#185117]) ([deconz docs])
- Bump ZHA to 2.3.1 ([@TheJulianJES] - [#185156]) ([zha docs]) (dependency)
- Fix storing traces for automations without an ID ([@Kevin-Tamayose] - [#185161]) ([automation docs]) ([trace docs])
- Tag TTS audio carrying an empty ID3 tag ([@tronikos] - [#185193]) ([tts docs])
- Fix Tradfri color bulbs losing HS color mode ([@frenck] - [#185197]) ([tradfri docs])
- Fix false shell template repair for static command_line commands ([@frenck] - [#185203]) ([command_line docs])
- Constrain graphql-core below 3.3 ([@frenck] - [#185206]) (dependency)
- Do not link a trace that is not stored as a child ([@Xyolyp] - [#185207]) ([trace docs])
- Fix Hue light crash when the bridge reports no color temperature ([@frenck] - [#185218]) ([hue docs])
- Fix generic thermostat rechecking too late after a minimum cycle or cooldown ([@frenck] - [#185221]) ([generic_thermostat docs])
- Fix Signal Messenger notify failing to load when the REST API is down at startup ([@frenck] - [#185225]) ([signal_messenger docs])
- Don't create Nibe number entities for date coils ([@frenck] - [#185229]) ([nibe_heatpump docs])
- Round LG Infrared target temperature instead of truncating it ([@frenck] - [#185231]) ([lg_infrared docs])
- Log in to OmniLogic again after a failed update ([@frenck] - [#185250]) ([omnilogic docs])
- Remember silent SolarEdge Modbus blocks across setups ([@tronikos] - [#185255]) ([solaredge_modbus docs])
- Update frontend to 20260930.3 ([@bramkragten] - [#185285]) ([frontend docs]) (dependency)
- Bump wled to 1.1.1 ([@frenck] - [#185344]) ([wled docs]) (dependency)
- Keep deprecated device config entry attributes working in templates ([@frenck] - [#185361])
- Bump modbus-connection to 4.12.4 ([@balloob] - [#185419]) ([modbus docs]) (dependency)
- Fix WLED adding Wi-Fi sensors to wired devices ([@frenck] - [#185425]) ([wled docs])
- Add new error codes to Husqvarna Automower ([@Thomas55555] - [#185477]) ([husqvarna_automower docs])
- Fix Arve availability on failed updates ([@erwindouna] - [#185494]) ([arve docs])
- Fix EZVIZ availability on failed updates ([@erwindouna] - [#185497]) ([ezviz docs])
- Fix 17TRACK availability on failed updates ([@erwindouna] - [#185501]) ([seventeentrack docs])
- Fix Starlink availability on failed updates ([@erwindouna] - [#185502]) ([starlink docs])
- Fix Subaru availability on failed updates ([@erwindouna] - [#185503]) ([subaru docs])
- Fix SUPLA availability on failed updates ([@erwindouna] - [#185504]) ([supla docs])
- Fix TOLO availability on failed updates ([@erwindouna] - [#185505]) ([tolo docs])
- Fix Xbox availability on failed updates ([@erwindouna] - [#185506]) ([xbox docs])
- Fix Yardian availability on failed updates ([@erwindouna] - [#185507]) ([yardian docs])
- Give SolarEdge Modbus reads a 30 s timeout ([@tronikos] - [#185518]) ([solaredge_modbus docs])
- Fix typo in Husqvarna Automower ([@Thomas55555] - [#185532]) ([husqvarna_automower docs])
- Revert "Resolve integration brand images before brand images" ([@joostlek] - [#185535]) ([brands docs])
- Allow dynamic ports for registered loopback OAuth redirects ([@balloobbot] - [#185544]) ([auth docs])
- Fix Matter get_lock_users stopping on a null nextUserIndex ([@raman325] - [#182808]) ([matter docs])
- Bump pyElectra to 1.2.5 in electrasmart ([@noamokman] - [#184187]) ([electrasmart docs]) (dependency)
- Bump python-kasa to 0.11.0.1 ([@rytilahti] - [#184235]) ([tplink docs]) (dependency)
- Remove user-configurable polling interval from `omnilogic` ([@tr4nt0r] - [#184380]) ([omnilogic docs]) (breaking-change)
- Fix Spotify coordinator crash when playing without an item ([@kleinc80] - [#184723]) ([spotify docs])
- Bump aioautomower to 3.1.0 ([@Thomas55555] - [#184970]) ([husqvarna_automower docs]) (dependency)
- Don't toggle the OpenEVSE manual override when it is already in the requested state ([@frenck] - [#185257]) ([openevse docs])
- Retry ViCare setup on transient API errors ([@lackas] - [#185534]) ([vicare docs])
- Show app name in MCP discovery flow title ([@balloob] - [#185541]) ([mcp docs])
- Ensure IMAP actions always close TCP stream ([@robin-thoni] - [#185547]) ([imap docs])
- Bump tplink-omada-client to 1.5.13 ([@rubempoli] - [#185585]) ([tplink_omada docs]) (dependency)
- Report an uncalibrated Shelly RPC cover by its last direction ([@thecode] - [#185624]) ([shelly docs])
- Bump reolink_aio to 0.21.18 ([@starkillerOG] - [#185631]) ([reolink docs]) (dependency)
- Preserve fractional transition times for TRÅDFRI lights ([@addibbi] - [#185633]) ([tradfri docs])
- Bump tailscale to 1.0.0 ([@frenck] - [#185639]) ([tailscale docs]) (dependency)
- Patch the PyViCare client instead of integration setup in ViCare tests ([@lackas] - [#184730]) ([vicare docs])

[#180517]: https://github.com/home-assistant/core/pull/180517
[#182808]: https://github.com/home-assistant/core/pull/182808
[#184187]: https://github.com/home-assistant/core/pull/184187
[#184235]: https://github.com/home-assistant/core/pull/184235
[#184380]: https://github.com/home-assistant/core/pull/184380
[#184663]: https://github.com/home-assistant/core/pull/184663
[#184707]: https://github.com/home-assistant/core/pull/184707
[#184723]: https://github.com/home-assistant/core/pull/184723
[#184728]: https://github.com/home-assistant/core/pull/184728
[#184730]: https://github.com/home-assistant/core/pull/184730
[#184731]: https://github.com/home-assistant/core/pull/184731
[#184778]: https://github.com/home-assistant/core/pull/184778
[#184784]: https://github.com/home-assistant/core/pull/184784
[#184797]: https://github.com/home-assistant/core/pull/184797
[#184812]: https://github.com/home-assistant/core/pull/184812
[#184821]: https://github.com/home-assistant/core/pull/184821
[#184824]: https://github.com/home-assistant/core/pull/184824
[#184828]: https://github.com/home-assistant/core/pull/184828
[#184877]: https://github.com/home-assistant/core/pull/184877
[#184896]: https://github.com/home-assistant/core/pull/184896
[#184908]: https://github.com/home-assistant/core/pull/184908
[#184930]: https://github.com/home-assistant/core/pull/184930
[#184955]: https://github.com/home-assistant/core/pull/184955
[#184968]: https://github.com/home-assistant/core/pull/184968
[#184970]: https://github.com/home-assistant/core/pull/184970
[#184978]: https://github.com/home-assistant/core/pull/184978
[#185087]: https://github.com/home-assistant/core/pull/185087
[#185117]: https://github.com/home-assistant/core/pull/185117
[#185156]: https://github.com/home-assistant/core/pull/185156
[#185161]: https://github.com/home-assistant/core/pull/185161
[#185193]: https://github.com/home-assistant/core/pull/185193
[#185197]: https://github.com/home-assistant/core/pull/185197
[#185203]: https://github.com/home-assistant/core/pull/185203
[#185206]: https://github.com/home-assistant/core/pull/185206
[#185207]: https://github.com/home-assistant/core/pull/185207
[#185218]: https://github.com/home-assistant/core/pull/185218
[#185221]: https://github.com/home-assistant/core/pull/185221
[#185225]: https://github.com/home-assistant/core/pull/185225
[#185229]: https://github.com/home-assistant/core/pull/185229
[#185231]: https://github.com/home-assistant/core/pull/185231
[#185250]: https://github.com/home-assistant/core/pull/185250
[#185255]: https://github.com/home-assistant/core/pull/185255
[#185257]: https://github.com/home-assistant/core/pull/185257
[#185285]: https://github.com/home-assistant/core/pull/185285
[#185344]: https://github.com/home-assistant/core/pull/185344
[#185361]: https://github.com/home-assistant/core/pull/185361
[#185419]: https://github.com/home-assistant/core/pull/185419
[#185425]: https://github.com/home-assistant/core/pull/185425
[#185477]: https://github.com/home-assistant/core/pull/185477
[#185494]: https://github.com/home-assistant/core/pull/185494
[#185497]: https://github.com/home-assistant/core/pull/185497
[#185501]: https://github.com/home-assistant/core/pull/185501
[#185502]: https://github.com/home-assistant/core/pull/185502
[#185503]: https://github.com/home-assistant/core/pull/185503
[#185504]: https://github.com/home-assistant/core/pull/185504
[#185505]: https://github.com/home-assistant/core/pull/185505
[#185506]: https://github.com/home-assistant/core/pull/185506
[#185507]: https://github.com/home-assistant/core/pull/185507
[#185518]: https://github.com/home-assistant/core/pull/185518
[#185532]: https://github.com/home-assistant/core/pull/185532
[#185534]: https://github.com/home-assistant/core/pull/185534
[#185535]: https://github.com/home-assistant/core/pull/185535
[#185541]: https://github.com/home-assistant/core/pull/185541
[#185544]: https://github.com/home-assistant/core/pull/185544
[#185547]: https://github.com/home-assistant/core/pull/185547
[#185585]: https://github.com/home-assistant/core/pull/185585
[#185624]: https://github.com/home-assistant/core/pull/185624
[#185631]: https://github.com/home-assistant/core/pull/185631
[#185633]: https://github.com/home-assistant/core/pull/185633
[#185639]: https://github.com/home-assistant/core/pull/185639
[@FezVrasta]: https://github.com/FezVrasta
[@Kevin-Tamayose]: https://github.com/Kevin-Tamayose
[@RaHehl]: https://github.com/RaHehl
[@TheJulianJES]: https://github.com/TheJulianJES
[@Thomas55555]: https://github.com/Thomas55555
[@Xyolyp]: https://github.com/Xyolyp
[@addibbi]: https://github.com/addibbi
[@balloob]: https://github.com/balloob
[@balloobbot]: https://github.com/balloobbot
[@bieniu]: https://github.com/bieniu
[@bramkragten]: https://github.com/bramkragten
[@chemelli74]: https://github.com/chemelli74
[@eifinger]: https://github.com/eifinger
[@erwindouna]: https://github.com/erwindouna
[@frenck]: https://github.com/frenck
[@joostlek]: https://github.com/joostlek
[@kleinc80]: https://github.com/kleinc80
[@lackas]: https://github.com/lackas
[@lboue]: https://github.com/lboue
[@marcus13371337]: https://github.com/marcus13371337
[@mib1185]: https://github.com/mib1185
[@mosandlt]: https://github.com/mosandlt
[@noamokman]: https://github.com/noamokman
[@raman325]: https://github.com/raman325
[@robin-thoni]: https://github.com/robin-thoni
[@rubempoli]: https://github.com/rubempoli
[@rytilahti]: https://github.com/rytilahti
[@starkillerOG]: https://github.com/starkillerOG
[@tengfeili-qingping]: https://github.com/tengfeili-qingping
[@thecode]: https://github.com/thecode
[@tr4nt0r]: https://github.com/tr4nt0r
[@tronikos]: https://github.com/tronikos
[airly docs]: https://www.home-assistant.io/integrations/airly/
[analytics_insights docs]: https://www.home-assistant.io/integrations/analytics_insights/
[arve docs]: https://www.home-assistant.io/integrations/arve/
[auth docs]: https://www.home-assistant.io/integrations/auth/
[automation docs]: https://www.home-assistant.io/integrations/automation/
[bosch_shc docs]: https://www.home-assistant.io/integrations/bosch_shc/
[brands docs]: https://www.home-assistant.io/integrations/brands/
[command_line docs]: https://www.home-assistant.io/integrations/command_line/
[deconz docs]: https://www.home-assistant.io/integrations/deconz/
[dwd_weather_warnings docs]: https://www.home-assistant.io/integrations/dwd_weather_warnings/
[electrasmart docs]: https://www.home-assistant.io/integrations/electrasmart/
[ezviz docs]: https://www.home-assistant.io/integrations/ezviz/
[fritzbox docs]: https://www.home-assistant.io/integrations/fritzbox/
[frontend docs]: https://www.home-assistant.io/integrations/frontend/
[generic_thermostat docs]: https://www.home-assistant.io/integrations/generic_thermostat/
[hue docs]: https://www.home-assistant.io/integrations/hue/
[husqvarna_automower docs]: https://www.home-assistant.io/integrations/husqvarna_automower/
[icloud docs]: https://www.home-assistant.io/integrations/icloud/
[imap docs]: https://www.home-assistant.io/integrations/imap/
[immich docs]: https://www.home-assistant.io/integrations/immich/
[lg_infrared docs]: https://www.home-assistant.io/integrations/lg_infrared/
[matter docs]: https://www.home-assistant.io/integrations/matter/
[mcp docs]: https://www.home-assistant.io/integrations/mcp/
[modbus docs]: https://www.home-assistant.io/integrations/modbus/
[nibe_heatpump docs]: https://www.home-assistant.io/integrations/nibe_heatpump/
[omnilogic docs]: https://www.home-assistant.io/integrations/omnilogic/
[openevse docs]: https://www.home-assistant.io/integrations/openevse/
[peblar docs]: https://www.home-assistant.io/integrations/peblar/
[qingping docs]: https://www.home-assistant.io/integrations/qingping/
[reolink docs]: https://www.home-assistant.io/integrations/reolink/
[seventeentrack docs]: https://www.home-assistant.io/integrations/seventeentrack/
[shelly docs]: https://www.home-assistant.io/integrations/shelly/
[signal_messenger docs]: https://www.home-assistant.io/integrations/signal_messenger/
[solaredge docs]: https://www.home-assistant.io/integrations/solaredge/
[solaredge_modbus docs]: https://www.home-assistant.io/integrations/solaredge_modbus/
[spotify docs]: https://www.home-assistant.io/integrations/spotify/
[starlink docs]: https://www.home-assistant.io/integrations/starlink/
[stream docs]: https://www.home-assistant.io/integrations/stream/
[subaru docs]: https://www.home-assistant.io/integrations/subaru/
[supla docs]: https://www.home-assistant.io/integrations/supla/
[tailscale docs]: https://www.home-assistant.io/integrations/tailscale/
[tolo docs]: https://www.home-assistant.io/integrations/tolo/
[tplink docs]: https://www.home-assistant.io/integrations/tplink/
[tplink_omada docs]: https://www.home-assistant.io/integrations/tplink_omada/
[trace docs]: https://www.home-assistant.io/integrations/trace/
[tradfri docs]: https://www.home-assistant.io/integrations/tradfri/
[tts docs]: https://www.home-assistant.io/integrations/tts/
[unifiprotect docs]: https://www.home-assistant.io/integrations/unifiprotect/
[vicare docs]: https://www.home-assistant.io/integrations/vicare/
[waze_travel_time docs]: https://www.home-assistant.io/integrations/waze_travel_time/
[wled docs]: https://www.home-assistant.io/integrations/wled/
[xbox docs]: https://www.home-assistant.io/integrations/xbox/
[yardian docs]: https://www.home-assistant.io/integrations/yardian/
[zha docs]: https://www.home-assistant.io/integrations/zha/

### 2026.10.0 - 2026-10-07
Source: https://github.com/home-assistant/core/releases/tag/2026.10.0

https://www.home-assistant.io/blog/2026/10/07/release-202610/

## https://www.home-assistant.io/blog/categories/release-notes/

Source: https://www.home-assistant.io/blog/categories/release-notes/

Category: Release-Notes - Home Assistant

    -

-

    -
    -
    -
    -
    -
    -
    -
    -
    -

    -

    -
    -
    -

### 2026

          2026.12: Under cover 🪟

            Dec 02

          2026.11: A lot in store!

            Nov 04

          2026.10: You are here 📍

            Oct 07

          2026.9: There's room on this bus

            Sep 02

          2026.8: Approachable by design

            Aug 05

          2026.7: Automations that speak your language

            Jul 01

          2026.6: Pick a card, any card

            Jun 03

          2026.5: We're on the same frequency now 📡

            May 06

          2026.4: Infrared never left the chat

            Apr 01

          2026.3: A clean sweep

            Mar 04

          2026.2: Home, sweet overview

            Feb 04

          2026.1: Home is where the dashboard is 🥂

            Jan 07

### 2025

          2025.12: Triggering the holidays 🎄

            Dec 03

          2025.11: Pick, automate, and a slice of pie 🥧

            Nov 05

          2025.10: Undo, redo, and draw me too

            Oct 01

          2025.9: Features for tiles and automations for miles

            Sep 03

          2025.8: The summer of AI ☀️

            Aug 06

          2025.7: That's the question

            Jul 02

          2025.6: Getting picky about Bluetooth

            Jun 11

          2025.5: Two Million Strong and Getting Better

            May 07

          2025.4 Time to continue the dashboards!

            Apr 02

          2025.3: View those headers!

            Mar 05

          2025.2: Iterating on backups

            Feb 05

          2025.1: Backing Up into 2025!

            Jan 03

### 2024

          2024.12: Scene you in 2025! 🎄

            Dec 04

          2024.11: Slick dashboards and speedy cameras

            Nov 06

          2024.10: Heading in the right direction

            Oct 02

          Companion App for iOS 2024.9: Getting ready for iOS 18

            Sep 16

          2024.9: Sections go BIG

            Sep 04

          2024.8: Beautiful badges!

            Aug 07

          2024.7: Time to resize your cards!

            Jul 03

          2024.6: Dipping our toes in the world of AI using LLMs 🤖

            Jun 05

          Companion app for iOS 2024.5: Let me Assist you 🍎

            May 22

          2024.5: Just a little bit smaller

            May 01

          2024.4: Organize all the things!

            Apr 03

          2024.3: Drag 'n Drop it like it's hot! 🎉

            Mar 06

          2024.2: More voice, more icons, more integrations, more... everything!

            Feb 07

          Companion app for iOS 2024.1: CarPlay is here!

            Jan 29

          2024.1: Happy automating!

            Jan 03

### 2023

          Companion app for iOS 2023.12: Let’s go!

            Dec 27

          2023.12: Welcome home!

            Dec 06

          2023.11 To-do: Add release title

            Nov 01

          2023.10: New looks and more tile card features!

            Oct 04

          2023.9: New climate entity dialogs, lots of tile features, and template sensors from the UI!

            Sep 06

          2023.8: Translated services, events, and wildcards!

            Aug 02

          2023.7: Responding services

            Jul 05

          2023.6: Network storage, favorite light colors, new integrations dashboard

            Jun 07

          2023.5: Let's talk!

            May 03

          2023.4: Custom template macros, and many more new entity dialogs!

            Apr 05

          Android 2023.3: Multiple servers & Windows 11 app

            Mar 30

          2023.3: Dialogs!

            Mar 01

          2023.2: How can I Assist?

            Feb 01

          Home Assistant coming for your car!

            Jan 20

          2023.1: Happy New Year of the voice!

            Jan 04

### 2022

          2022.12: It does matter!

            Dec 07

          2022.11: A heck of a release!

            Nov 02

          2022.10: All over the place

            Oct 05

          2022.9: Home Assistant Birthday Release!

            Sep 07

          2022.8: You can fix it!

            Aug 03

          2022.7: A stunning performance

            Jul 06

          2022.6: Gaining new insights!

            Jun 01

          Home Assistant OS Release 8

            May 16

          2022.5.3: Ukraine Alarm integration, get alerted for attacks by air or artillery

            May 08

          2022.5: Streamlining settings

            May 04

          2022.4: Groups! Groups! Groups!

            Apr 06

          2022.3: Select and play media

            Mar 02

          Android Companion 2022.2: Local Push Notifications!

            Feb 11

          2022.2: Let's start streamlining!

            Feb 02

          Oculus Quest Meet the Smart Home!

            Jan 07

### 2021

          Android 2021.12: Wear OS Beta!

            Dec 20

          Multi-server support in iOS 2021.12

            Dec 18

          2021.12: New configuration menu, the button entity, and gorgeous area cards!

            Dec 11

          New NetDaemon Release: Use C# to automate Home Assistant

            Nov 27

          2021.11: Icon picker, device links and entity categories

            Nov 03

          2021.10.0: Z-Wave S2 support, Tuya, secure ESPHome and 400 new icons

            Oct 06

          2021.9.0: More energy, USB discovery, template ❤️

            Sep 01

          2021.8.0: Feel the energy ⚡️

            Aug 04

          2021.7: A new entity, trigger IDs and script debugging

            Jul 07

          Home Assistant OS Release 6

            Jun 11

          2021.6: A little bit of everything

            Jun 02

          Easier notifications in iOS 2021.5

            May 10

          2021.5: Stability, performance, triggers, color modes!

            May 05

          Home Assistant Companion Android App April 2021 Release

            Apr 08

          2021.4: For our advanced users ❤️

            Apr 07

          Home Assistant Companion Android App 2021 Q1 Releases

            Mar 04

          2021.3: My Oh My

            Mar 03

          2021.2: Z-Wave... JS!

            Feb 03

          2021.1: Happy New Year!

            Jan 06

### 2020

          2020.12: Automate with Blueprints!

            Dec 13

          Home Assistant OS Release 5

            Dec 13

          0.118: Grid and logbook cards, quick navigation, native template types

            Nov 18

          Home Assistant Companion Android App Release 3.0.0

            Nov 06

          0.117: Quick Bar, compact header, a YAML editor, XBox and Template types

            Oct 28

          Supervisor 249: Resolution center, Stability & Private container registries

            Oct 21

          0.116: Entities card row editor, restore snapshots and performance metrics

            Oct 07

          0.115: B-Day release! Media browser, tags, automations & WTH

            Sep 17

          Home Assistant Companion Android App Release 2.4.0

            Sep 12

          Home Assistant Companion Android App: New Features

            Aug 28

          0.114: Dark mode, Open Z-Wave progress and more automation & scripts

            Aug 12

          Home Assistant Companion Apps: New and Upcoming Features

            Aug 05

          0.113: Automations & Scripts, and even more performance!

            Jul 22

          0.112: Making things faster; Logbook & History

            Jul 01

          0.111: Frontend loaded sooner, Elexa Guardian, Unify Circuit, Acmeda

            Jun 10

          0.110: Speed! OpenZWave beta, HomeKit Cameras, ONVIF, Calendars

            May 20

          0.109: New integrations page and weather card, frontend lost weight.

            Apr 29

          0.108: Logos, Area Pages, Lovelace Entity Card, Lovelace Map History

            Apr 08

          0.107: Multiple Lovelace Dashboards, adds helpers, new media player card

            Mar 18

          0.106.3: Coronavirus integration (COVID-19), track the outbreak

            Mar 02

          0.106: Light brightness stepping, better Safe Mode and person dialog

            Feb 26

          Home Assistant Companion for Android 1.6 and 1.7

            Feb 11

          0.105: Safe mode, Headers & Footers, New Zones Editor, Garmin, Sighthound

            Feb 05

          Home Assistant Companion for Android 1.5.0

            Jan 28

          0.104: Sentry, Signal Messenger, IntesisHome, Sure Petcare, KEF

            Jan 15

### 2019

          0.103: Happy Holidays, Service calls, StarLine, GeoNet NZ and Proxmox

            Dec 11

          0.102: Official Android App, Almond, Scene editor

            Nov 20

          0.101: Airly, Apprise, Sinch, Solar-Log, Microsoft Teams

            Oct 30

          0.100: Better Plex, Bye JSON, HERE Travel time.

            Oct 10

          0.99: Withings, Device Automations, launch Home Assistant Cast from Python.

            Sep 18

          0.98: Improved entity management, options and Home Assistant Alerts

            Aug 28

          0.97: Apache Kafka, Fortigate, Twente Milieu

            Aug 07

          0.96: Notion, updated sidebar, advanced mode

            Jul 17

          0.95: AdGuard, Life360, Plaato Airlock

            Jun 26

          0.94: SmartHab, Watson TTS, Azure Event Hub

            Jun 05

          0.93: Essent, AmbiClimate, VS Code debugging

            May 16

          0.92: HEOS, Somfy MyLink, Genius Hub

            Apr 24

          0.91: More streaming, better Zigbee, cameras with ESPHome

            Apr 03

          0.90: Remote UI, Streams, User Groups

            Mar 20

          0.89: Nissan Leaf, PlayStation 4, Point alarm control, Owlet baby monitor

            Mar 06

          0.88: Persons, Command line auth and event subscriptions

            Feb 20

          0.87: SmartThings, Areas and Entity Registry UI.

            Feb 06

          0.86: New Lovelace UI and Zigbee Management Panel!

            Jan 23

          Lovelace UI released!

            Jan 23

          0.85: ESPHome, Plum Lightpad, OpenSenseMap

            Jan 09

### 2018

          0.84: Webhooks, Wunderlist and USGS Earth Quakes

            Dec 12

          0.83: Fibaro Home Center Hubs, locks via voice, Traccar

            Nov 29

          0.82: TensorFlow, Lovelace UI edit, Z-Wave Barrier Class

            Nov 09

          0.81: new Lovelace cards, LG soundbars, Dyson fans, Elk-M1

            Oct 26

          0.80: Lovelace updates, webhooks, TRÅDFRI switches

            Oct 12

          0.79: Device Registry, Logi Circle, Huawei LTE routers, GeoJSON

            Sep 28

          0.78: More auth, Switchmate, Yale Smart Alarm, OpenTherm

            Sep 17

          0.77: Authentication system 👮‍♂️ + Hangouts bot 🤖

            Aug 29

          0.76: Auth almost done, FleetGo, PJLink, RMV public transport

            Aug 17

          0.75: Spider, Tuya, Brunt, Magicseaweed API

            Aug 03

          0.74: Tuya, Cloudflare DNS, Push Camera and Users UI

            Jul 20

          0.73.2 - Security Incident

            Jul 16

          0.73: Preview version new user system, Rachio cloud push and Lovelace goes wild

            Jul 06

          0.72: Lovelace UI, KIWI Doorlocks, Wireless Tags, Insteon X10.

            Jun 22

          0.71: Lagute LW-12, Iperf3, Hydrawise, Ryobi Garage Doors

            Jun 08

          0.70: Facebox, SpaceAPI, Konnected Alarm System

            May 27

          0.69: Matrix Chatbot, PostNL, Social Blade, Xiaomi Mijia sensors

            May 11

          0.68: HomeKit control, Eufy, FritzBox, SigFox sensors

            Apr 27

          0.67: Mastodon, Tahoma switches, Nanoleaf Aurora Light Panels

            Apr 13

          0.66: VeSync switches, HomematicIP, and a group cover.

            Mar 30

          0.65: Rename entities, new filter sensor, UpCloud and Channels

            Mar 09

          0.64: Over 1000 integrations! New: HomeKit, BMW, August.

            Feb 26

          0.63: Entity Registry, SQL Sensor, Mercedes cars

            Feb 10

          0.62: MyChevy, Iota and Venstar Thermostat

            Jan 27

          0.61: Coinbase, Discogs, iGlo, Sochain

            Jan 14

### 2017

          0.60: Beckhoff/TwinCAT, WebDav, Gearbest, iAlarm

            Dec 17

          0.59: Order pizza, Entity Picker, Color Wheel

            Dec 03

          0.58: More translations, faster frontend, system log

            Nov 18

          0.57: Translations, Hacktoberfest, Timers

            Nov 04

          0.56: Skybell, Google Assistant, Travis CI and Toon

            Oct 21

          0.55: Tibber, DuckDNS, The Things Network, Owntrack

            Oct 07

          0.54: Todoist, DoorBird, Abode cameras

            Sep 23

          0.53: Tesla, Customize editor, and super fast KNX rewrite

            Sep 09

          0.52: Scripts editor, Nello.io locks, HipChat and Abode Home Security

            Aug 26

          0.51: Massive history speed up, finished automation editor and official vacuum cleaner support

            Aug 12

          0.50: Voice control, History improvements, and Xiaomi

            Jul 29

          0.49: Themes 🎨, kiosk mode and Prometheus.io

            Jul 15

          0.48: Snips.ai, Shiftr.io and a massive History query speed up

            Jul 02

          0.47: Python Scripts, Sesame Smart Lock, Gitter, Onvif cameras

            Jun 17

          0.46: Rachio sprinklers, Netgear Arlo cameras and Z-Wave fans

            Jun 04

          Home Assistant 0.45: Automation editor, Z-Wave panel, OCR

            May 20

          Home Assistant 0.44: Zigbee, OpenCV and DLib

            May 06

          Home Assistant 0.43: IKEA Trådfri, Spotify and our iOS app is live

            Apr 22

          Home Assistant 0.42: Eddystone Beacons, Lockitron locks and Total Connect alarm systems

            Apr 08

          Home Assistant 0.41: Tado, Volumio, Workday, improved Plex

            Mar 25

          0.40.2 and broken dependencies

            Mar 22

          Home Assistant 0.40: Turn any Android phone into an IP Webcam

            Mar 11

          0.39: Configuration panel, state restoration and improved docs

            Feb 25

          0.38: Alert, AppleTV, MQTT discovery, and Yeelight

            Feb 11

          0.37: Face detection, Coffee, Wink

            Jan 28

          0.36: ISS, USPS, Image processing, Insteon

            Jan 14

### 2016

          0.35: Text-to-speech, VLC, Flic, netdata

            Dec 17

          0.34: New Remote component, Websockets, Sonarr, GPSLogger

            Dec 03

          0.33: New Calendar component, Wink thermostats and Cisco IOS

            Nov 20

          0.32: Hacktoberfest, InfluxDB sensor, Error reporting, and Weather

            Nov 05

          0.31: Reading you the news, some serious business, spooky hackery and a breaking Z-Wave change

            Oct 22

          0.30: More Async, HASSbian, Digital Ocean, statistics, REST

            Oct 08

          0.29: 🎈 Async, SleepIQ, OpenALPR, EmonCMS, stocks, and plants

            Sep 29

          0.28: Reload automation and groups, API documentation, car tracking, Pi-Hole stats

            Sep 10

          0.27 is here to break eggs and take names: notifications, Hue fakery, safety and unification come to Home Assistant

            Aug 28

          0.26: Foursquare, Fast.com, FFMPEG and GPSD

            Aug 13

          0.25: Custom frontend panels, Jupyter notebooks, DirecTV.

            Jul 30

          0.24: SQLAlchemy, KNX, Join by Joaoapps, and SimpliSafe.

            Jul 16

          0.23: Envisalink, Homematic, HDMI-CEC and Sony Bravia TV

            Jul 01

          0.22: Pandora, BT Home Hub 5 and local file camera.

            Jun 18

          0.21: Improved Web and support for EnOcean, LIRC and Osram Lightify

            Jun 08

          0.20: Roku, Last.fm, AWS, Twilio

            May 21

          0.19: Empowering scripts and Alexa

            May 07

          0.18: Bluetooth, LG WebOS TVs and Roombas.

            Apr 20

          0.17: Onkyo, Panasonic, GTFS and config validation

            Apr 09

          0.16: Embedded MQTT broker, Uber, Yamaha receivers and Growl

            Mar 26

          0.15: Unforked Open Z-Wave, templated service calls, extended scene support and PEP257 compliance.

            Mar 12

          0.14: Steam, D-Link smart plugs and Neurio Energy Sensors

            Feb 27

          0.13: Speedtest.net, Bloomsky, Splunk and Garage Doors

            Feb 13

          0.12: Insteon, LIFX, Twitter and Zigbee

            Jan 30

          0.11: Extended support for DIY solutions

            Jan 17

### 2015

          0.10: Amazon Echo, iCloud, Dweet.io, Twitch and templating support!

            Dec 22

          0.9: Rollershutters, locks, binary sensors and InfluxDB

            Dec 06

          0.8: Honeywell Thermostats, Orvibo switches and Z-Wave switches and lights

            Nov 16

          0.7.6: Amazon FireTV, Radiotherm thermostats

            Oct 26

          0.7.5: Blinkstick, SNMP, Telegram

            Oct 11

          Home Assistant goes geo with OwnTracks

            Oct 05

          Alarms, Sonos and iTunes now supported

            Sep 19

          Home Assistant meets IFTTT

            Sep 13

          0.7: Better UI and improved distribution

            Aug 31

          Verisure devices and modern TP-Link routers now supported

            Aug 17

          MQTT, Rasperry Pi, Logitech Squeezebox and ASUSWRT routers now supported

            Aug 09

          IP Cameras, Arduinos, Kodi and Efergy Energy Monitors now supported

            Jul 11

          Release notes for June 10, 2015

            Jun 10

          Release notes for May 14, 2015

            May 14

          UTC & Time zone awareness

            May 09

          Release notes for April 25, 2015

            Apr 25

          Release notes for March 22, 2015

            Mar 22

          Release notes for March 11, 2015

            Mar 11

          Home Assistant moving to YAML

            Mar 01

          Streaming updates

            Feb 24

          Looking at the past

            Feb 08

          Release notes for January 24, 2015

            Jan 24

          Nest in the house!

            Jan 13

          Bootstrapping your setup with Discovery

            Jan 11

          Hello PushBullet, nice talking to you

            Jan 04

###  Categories

        - AI 1

        - Android 1

        - Announcements 109

        - Assist 19

        - Assistant 1

        - Cloud 1

        - Community 52

        - Dashboard 4

        - Device Tracking 1

        - ESP8266 4

        - HAOS 2

        - Hardware 8

        - Home 1

        - How To 31

        - Internet of Things 5

        - IoT Data 3

        - Link 1

        - MQTT 4

        - Matter 4

        - Media 10

        - Merchandise 1

        - Micropython 3

        - Organization 6

        - OwnTracks 2

        - Presence Detection 1

        - Public Service Announcement 22

        - Release Notes 234

        - Roadmap 4

        - State of the Open Home 4

        - Supervisor 1

        - Survey 1

        - Talks 1

        - Technology 12

        - User Stories 2

        - Video 11

        - Website 2

        - Works with Home Assistant 36

        - Z Wave 4

        - Zigbee 1

        - iBeacons 2

        - iOS 5