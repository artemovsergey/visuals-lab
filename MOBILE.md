# Мобильный вариант: Expo на VPS + физический телефон

## 1. Быстрый путь: Expo Go + Metro tunnel

На VPS:

```bash
npm install -g expo-cli   # или npx create-expo-app
cd app
npx expo start --tunnel
```

Expo CLI поднимает Metro и туннель (ngrok). На телефоне открывается Expo Go,
сканируется QR — приложение загружает JS-бандл с VPS. USB не нужен.

Подходит, если приложение использует только Expo SDK и JS. Нативный код и
нестандартные модули в Expo Go не попадут.

## 2. Development build

```bash
npx expo install expo-dev-client
npx expo start --dev-client --tunnel
```

Сборка:

- облако: `eas build -p android --profile development`;
- локально на Linux-VPS: `eas build -p android --profile development --local`
  (нужны JDK, Android SDK, Gradle; 4 ГБ RAM может не хватить);
- iOS: только macOS или EAS cloud.

APK/development build ставится на телефон, затем подключается к Metro через
тот же туннель.

## 3. Скриншоты с физического телефона

Expo не предоставляет API «сделай скриншот». Варианты:

1. **Локальный device-runner** (рекомендуется): телефон подключён USB к
   компьютеру с `adb`; VPS запускает сценарий по SSH.
   ```bash
   adb devices
   adb exec-out screencap -p > shot.png
   ```
2. **Wireless ADB**: телефон и VPS в одном Tailscale/сети.
   ```bash
   adb connect <phone-ip>:5555
   adb exec-out screencap -p > shot.png
   ```
   Включить «Отладка по Wi-Fi», хранить только в закрытой сети.
3. **scrcpy** — живой просмотр и запись экрана:
   ```bash
   scrcpy --record phone.mp4
   ```
4. **Maestro/Detox** — сценарии нажатий и проверок, затем `adb screencap`.

`react-native-view-shot` умеет снимать сам экран приложения, но это уже
изменение приложения, а не внешний инструмент.

## 4. Ограничение VPS

VPS не видит USB. Если телефон подключён к домашнему компьютеру, нужен
device-runner на этом компьютере. Если телефон доступен по сети — wireless ADB.
Android-эмулятор на 4 ГБ не рекомендуется.
