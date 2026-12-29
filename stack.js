// Made by tools/site-data.mjs in the app. Do not edit by hand.
export const stack = [
 {
  "id": "nginx",
  "room": "control",
  "name": "nginx",
  "does": "One address that lists all your apps",
  "learn": "https://nginx.org/en/docs/beginners_guide.html",
  "facts": [
   {
    "what": "Downloads",
    "text": "nginx:stable-alpine"
   },
   {
    "what": "Opens",
    "text": "Port 80, for anyone on your home network"
   },
   {
    "what": "Can read",
    "text": "/home/you/Homebody/front-door/conf"
   },
   {
    "what": "Can read",
    "text": "/home/you/Homebody/front-door/page"
   }
  ],
  "yaml": "services:\n  nginx:\n    image: \"nginx:stable-alpine\"\n    container_name: \"homebody-nginx\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    ports:\n      - \"0.0.0.0:80:80\"\n    labels:\n      homebody.files: \"34bd1069b8461202\"\n    extra_hosts:\n      - \"host.docker.internal:host-gateway\"\n    volumes:\n      - type: \"bind\"\n        source: \"/home/you/Homebody/front-door/conf\"\n        target: \"/etc/nginx/conf.d\"\n        read_only: true\n      - type: \"bind\"\n        source: \"/home/you/Homebody/front-door/page\"\n        target: \"/usr/share/nginx/html\"\n        read_only: true",
  "memoryMB": 20
 },
 {
  "id": "tailscale",
  "room": "control",
  "name": "Tailscale",
  "does": "A private way in from your own devices",
  "learn": "https://tailscale.com/kb/1282/docker",
  "facts": [
   {
    "what": "Downloads",
    "text": "tailscale/tailscale:stable"
   },
   {
    "what": "Opens",
    "text": "No port. It makes an outgoing connection, so your router needs no changes"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_tailscale-config"
   }
  ],
  "yaml": "services:\n  tailscale:\n    image: \"tailscale/tailscale:stable\"\n    container_name: \"homebody-tailscale\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n      TS_HOSTNAME: \"homebody\"\n      TS_STATE_DIR: \"/var/lib/tailscale\"\n      TS_SOCKET: \"/var/run/tailscale/tailscaled.sock\"\n      TS_USERSPACE: \"true\"\n      TS_AUTH_ONCE: \"true\"\n      TS_BOOT_TIMEOUT: \"24h\"\n    network_mode: \"service:nginx\"\n    volumes:\n      - type: \"volume\"\n        source: \"tailscale-config\"\n        target: \"/var/lib/tailscale\"\nvolumes:\n  tailscale-config: {}",
  "memoryMB": 60
 },
 {
  "id": "uptime-kuma",
  "room": "control",
  "name": "Uptime Kuma",
  "does": "Alerts you when something stops",
  "learn": "https://github.com/louislam/uptime-kuma/wiki",
  "facts": [
   {
    "what": "Downloads",
    "text": "louislam/uptime-kuma:2"
   },
   {
    "what": "Opens",
    "text": "Port 3001, for anyone on your home network"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_uptime-kuma-config"
   }
  ],
  "yaml": "services:\n  uptime-kuma:\n    image: \"louislam/uptime-kuma:2\"\n    container_name: \"homebody-uptime-kuma\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    ports:\n      - \"0.0.0.0:3001:3001\"\n    volumes:\n      - type: \"volume\"\n        source: \"uptime-kuma-config\"\n        target: \"/app/data\"\nvolumes:\n  uptime-kuma-config: {}",
  "memoryMB": 150
 },
 {
  "id": "dozzle",
  "room": "control",
  "name": "Dozzle",
  "does": "Shows what each app is logging",
  "learn": "https://dozzle.dev/guide/getting-started",
  "facts": [
   {
    "what": "Downloads",
    "text": "amir20/dozzle:latest"
   },
   {
    "what": "Opens",
    "text": "Port 8081, only on this computer"
   },
   {
    "what": "Special access",
    "text": "It can see every container on this computer, because reading their logs needs that."
   },
   {
    "what": "Good to know",
    "text": "It has no password, so we never offer it to your network."
   }
  ],
  "yaml": "services:\n  dozzle:\n    image: \"amir20/dozzle:latest\"\n    container_name: \"homebody-dozzle\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    ports:\n      - \"127.0.0.1:8081:8080\"\n    volumes:\n      - type: \"bind\"\n        source: \"/var/run/docker.sock\"\n        target: \"/var/run/docker.sock\"\n        read_only: true",
  "memoryMB": 50
 },
 {
  "id": "jellyfin",
  "room": "cinema",
  "name": "Jellyfin",
  "does": "Plays your films and TV on any screen",
  "learn": "https://jellyfin.org/docs/general/installation/container/",
  "facts": [
   {
    "what": "Downloads",
    "text": "jellyfin/jellyfin:latest"
   },
   {
    "what": "Opens",
    "text": "Port 8096, for anyone on your home network"
   },
   {
    "what": "Can read",
    "text": "/home/you/media"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_jellyfin-config"
   }
  ],
  "yaml": "services:\n  jellyfin:\n    image: \"jellyfin/jellyfin:latest\"\n    container_name: \"homebody-jellyfin\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    ports:\n      - \"0.0.0.0:8096:8096\"\n    volumes:\n      - type: \"volume\"\n        source: \"jellyfin-config\"\n        target: \"/config\"\n      - type: \"bind\"\n        source: \"/home/you/media\"\n        target: \"/data\"\n        read_only: true\nvolumes:\n  jellyfin-config: {}",
  "memoryMB": 800
 },
 {
  "id": "plex",
  "room": "cinema",
  "name": "Plex",
  "does": "Polished film and TV player, needs an account",
  "learn": "https://github.com/plexinc/pms-docker",
  "facts": [
   {
    "what": "Downloads",
    "text": "plexinc/pms-docker:latest"
   },
   {
    "what": "Opens",
    "text": "Port 32400, for anyone on your home network"
   },
   {
    "what": "Can read",
    "text": "/home/you/media"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_plex-config"
   }
  ],
  "yaml": "services:\n  plex:\n    image: \"plexinc/pms-docker:latest\"\n    container_name: \"homebody-plex\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    ports:\n      - \"0.0.0.0:32400:32400\"\n    volumes:\n      - type: \"volume\"\n        source: \"plex-config\"\n        target: \"/config\"\n      - type: \"bind\"\n        source: \"/home/you/media\"\n        target: \"/data\"\n        read_only: true\nvolumes:\n  plex-config: {}",
  "memoryMB": 700
 },
 {
  "id": "emby",
  "room": "cinema",
  "name": "Emby",
  "does": "Film and TV player, many parts are paid",
  "learn": "https://emby.media/docker-server.html",
  "facts": [
   {
    "what": "Downloads",
    "text": "emby/embyserver:latest"
   },
   {
    "what": "Opens",
    "text": "Port 8097, for anyone on your home network"
   },
   {
    "what": "Can read",
    "text": "/home/you/media"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_emby-config"
   }
  ],
  "yaml": "services:\n  emby:\n    image: \"emby/embyserver:latest\"\n    container_name: \"homebody-emby\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    ports:\n      - \"0.0.0.0:8097:8096\"\n    volumes:\n      - type: \"volume\"\n        source: \"emby-config\"\n        target: \"/config\"\n      - type: \"bind\"\n        source: \"/home/you/media\"\n        target: \"/data\"\n        read_only: true\nvolumes:\n  emby-config: {}",
  "memoryMB": 600
 },
 {
  "id": "seerr",
  "room": "cinema",
  "name": "Seerr",
  "does": "Lets family request films and shows",
  "learn": "https://github.com/seerr-team/seerr",
  "facts": [
   {
    "what": "Downloads",
    "text": "ghcr.io/seerr-team/seerr:latest"
   },
   {
    "what": "Opens",
    "text": "Port 5055, for anyone on your home network"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_seerr-config"
   }
  ],
  "yaml": "services:\n  seerr:\n    image: \"ghcr.io/seerr-team/seerr:latest\"\n    container_name: \"homebody-seerr\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    ports:\n      - \"0.0.0.0:5055:5055\"\n    volumes:\n      - type: \"volume\"\n        source: \"seerr-config\"\n        target: \"/app/config\"\n    init: true\nvolumes:\n  seerr-config: {}",
  "memoryMB": 300
 },
 {
  "id": "immich",
  "room": "gallery",
  "name": "Immich",
  "does": "Backs up and sorts your phone photos",
  "learn": "https://docs.immich.app/install/docker-compose",
  "facts": [
   {
    "what": "Downloads",
    "text": "ghcr.io/immich-app/immich-server:release"
   },
   {
    "what": "Downloads",
    "text": "ghcr.io/immich-app/immich-machine-learning:release"
   },
   {
    "what": "Downloads",
    "text": "docker.io/valkey/valkey:9"
   },
   {
    "what": "Downloads",
    "text": "ghcr.io/immich-app/postgres:19-vectorchord1.5.0"
   },
   {
    "what": "Opens",
    "text": "Port 2283, for anyone on your home network"
   },
   {
    "what": "Can read and change",
    "text": "/home/you/media/photos"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_immich-files"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_immich-machine-learning-config"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_immich-database-config"
   }
  ],
  "yaml": "services:\n  immich:\n    image: \"ghcr.io/immich-app/immich-server:release\"\n    container_name: \"homebody-immich\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n      DB_HOSTNAME: \"immich-database\"\n      DB_USERNAME: \"postgres\"\n      DB_DATABASE_NAME: \"immich\"\n      REDIS_HOSTNAME: \"immich-redis\"\n      DB_PASSWORD: \"made when you install\"\n    ports:\n      - \"0.0.0.0:2283:2283\"\n    depends_on:\n      - \"immich-machine-learning\"\n      - \"immich-redis\"\n      - \"immich-database\"\n    volumes:\n      - type: \"volume\"\n        source: \"immich-files\"\n        target: \"/cache\"\n      - type: \"bind\"\n        source: \"/home/you/media/photos\"\n        target: \"/data\"\n  immich-machine-learning:\n    image: \"ghcr.io/immich-app/immich-machine-learning:release\"\n    container_name: \"homebody-immich-machine-learning\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    volumes:\n      - type: \"volume\"\n        source: \"immich-machine-learning-config\"\n        target: \"/cache\"\n  immich-redis:\n    image: \"docker.io/valkey/valkey:9\"\n    container_name: \"homebody-immich-redis\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n  immich-database:\n    image: \"ghcr.io/immich-app/postgres:19-vectorchord1.5.0\"\n    container_name: \"homebody-immich-database\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n      POSTGRES_USER: \"postgres\"\n      POSTGRES_DB: \"immich\"\n      POSTGRES_INITDB_ARGS: \"--data-checksums\"\n      POSTGRES_PASSWORD: \"made when you install\"\n    volumes:\n      - type: \"volume\"\n        source: \"immich-database-config\"\n        target: \"/var/lib/postgresql/data\"\n    shm_size: \"128mb\"\nvolumes:\n  immich-files: {}\n  immich-machine-learning-config: {}\n  immich-database-config: {}",
  "memoryMB": 2950
 },
 {
  "id": "navidrome",
  "room": "music",
  "name": "Navidrome",
  "does": "Your own music streaming service",
  "learn": "https://www.navidrome.org/docs/installation/docker/",
  "facts": [
   {
    "what": "Downloads",
    "text": "deluan/navidrome:latest"
   },
   {
    "what": "Opens",
    "text": "Port 4533, for anyone on your home network"
   },
   {
    "what": "Can read",
    "text": "/home/you/media/music"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_navidrome-config"
   }
  ],
  "yaml": "services:\n  navidrome:\n    image: \"deluan/navidrome:latest\"\n    container_name: \"homebody-navidrome\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    ports:\n      - \"0.0.0.0:4533:4533\"\n    volumes:\n      - type: \"volume\"\n        source: \"navidrome-config\"\n        target: \"/data\"\n      - type: \"bind\"\n        source: \"/home/you/media/music\"\n        target: \"/music\"\n        read_only: true\nvolumes:\n  navidrome-config: {}",
  "memoryMB": 100
 },
 {
  "id": "open-webui",
  "room": "study",
  "name": "Open WebUI",
  "does": "Chat with AI models on your own machine",
  "learn": "https://docs.openwebui.com/getting-started/quick-start/",
  "facts": [
   {
    "what": "Downloads",
    "text": "ghcr.io/open-webui/open-webui:main"
   },
   {
    "what": "Downloads",
    "text": "ollama/ollama:latest"
   },
   {
    "what": "Opens",
    "text": "Port 3000, for anyone on your home network"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_open-webui-config"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_ollama-config"
   }
  ],
  "yaml": "services:\n  open-webui:\n    image: \"ghcr.io/open-webui/open-webui:main\"\n    container_name: \"homebody-open-webui\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n      OLLAMA_BASE_URL: \"http://ollama:11434\"\n    ports:\n      - \"0.0.0.0:3000:8080\"\n    depends_on:\n      - \"ollama\"\n    volumes:\n      - type: \"volume\"\n        source: \"open-webui-config\"\n        target: \"/app/backend/data\"\n  ollama:\n    image: \"ollama/ollama:latest\"\n    container_name: \"homebody-ollama\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    volumes:\n      - type: \"volume\"\n        source: \"ollama-config\"\n        target: \"/root/.ollama\"\nvolumes:\n  open-webui-config: {}\n  ollama-config: {}",
  "memoryMB": 5000
 },
 {
  "id": "homeassistant",
  "room": "hall",
  "name": "Home Assistant",
  "does": "Controls lights, cameras and sensors",
  "learn": "https://www.home-assistant.io/installation/linux#docker-compose",
  "facts": [
   {
    "what": "Downloads",
    "text": "ghcr.io/home-assistant/home-assistant:stable"
   },
   {
    "what": "Opens",
    "text": "Port 8123, for anyone on your home network"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_homeassistant-config"
   }
  ],
  "yaml": "services:\n  homeassistant:\n    image: \"ghcr.io/home-assistant/home-assistant:stable\"\n    container_name: \"homebody-homeassistant\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    ports:\n      - \"0.0.0.0:8123:8123\"\n    volumes:\n      - type: \"volume\"\n        source: \"homeassistant-config\"\n        target: \"/config\"\nvolumes:\n  homeassistant-config: {}",
  "memoryMB": 500
 },
 {
  "id": "esphome",
  "room": "hall",
  "name": "ESPHome",
  "does": "Programs ESP32 smart devices",
  "learn": "https://esphome.io/guides/getting_started_command_line",
  "facts": [
   {
    "what": "Downloads",
    "text": "ghcr.io/esphome/esphome:stable"
   },
   {
    "what": "Opens",
    "text": "Port 6052, only on this computer"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_esphome-config"
   },
   {
    "what": "Good to know",
    "text": "It has no password, so we never offer it to your network."
   }
  ],
  "yaml": "services:\n  esphome:\n    image: \"ghcr.io/esphome/esphome:stable\"\n    container_name: \"homebody-esphome\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n    ports:\n      - \"127.0.0.1:6052:6052\"\n    volumes:\n      - type: \"volume\"\n        source: \"esphome-config\"\n        target: \"/config\"\nvolumes:\n  esphome-config: {}",
  "memoryMB": 300
 },
 {
  "id": "radarr",
  "room": "workshop",
  "name": "Radarr",
  "does": "Organises films",
  "learn": "https://docs.linuxserver.io/images/docker-radarr/",
  "facts": [
   {
    "what": "Downloads",
    "text": "lscr.io/linuxserver/radarr:latest"
   },
   {
    "what": "Opens",
    "text": "Port 7878, for anyone on your home network"
   },
   {
    "what": "Can read and change",
    "text": "/home/you/media"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_radarr-config"
   }
  ],
  "yaml": "services:\n  radarr:\n    image: \"lscr.io/linuxserver/radarr:latest\"\n    container_name: \"homebody-radarr\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n      PUID: \"1000\"\n      PGID: \"1000\"\n    ports:\n      - \"0.0.0.0:7878:7878\"\n    volumes:\n      - type: \"volume\"\n        source: \"radarr-config\"\n        target: \"/config\"\n      - type: \"bind\"\n        source: \"/home/you/media\"\n        target: \"/data\"\nvolumes:\n  radarr-config: {}",
  "memoryMB": 250
 },
 {
  "id": "sonarr",
  "room": "workshop",
  "name": "Sonarr",
  "does": "Organises TV shows",
  "learn": "https://docs.linuxserver.io/images/docker-sonarr/",
  "facts": [
   {
    "what": "Downloads",
    "text": "lscr.io/linuxserver/sonarr:latest"
   },
   {
    "what": "Opens",
    "text": "Port 8989, for anyone on your home network"
   },
   {
    "what": "Can read and change",
    "text": "/home/you/media"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_sonarr-config"
   }
  ],
  "yaml": "services:\n  sonarr:\n    image: \"lscr.io/linuxserver/sonarr:latest\"\n    container_name: \"homebody-sonarr\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n      PUID: \"1000\"\n      PGID: \"1000\"\n    ports:\n      - \"0.0.0.0:8989:8989\"\n    volumes:\n      - type: \"volume\"\n        source: \"sonarr-config\"\n        target: \"/config\"\n      - type: \"bind\"\n        source: \"/home/you/media\"\n        target: \"/data\"\nvolumes:\n  sonarr-config: {}",
  "memoryMB": 250
 },
 {
  "id": "lidarr",
  "room": "workshop",
  "name": "Lidarr",
  "does": "Organises music",
  "learn": "https://docs.linuxserver.io/images/docker-lidarr/",
  "facts": [
   {
    "what": "Downloads",
    "text": "lscr.io/linuxserver/lidarr:latest"
   },
   {
    "what": "Opens",
    "text": "Port 8686, for anyone on your home network"
   },
   {
    "what": "Can read and change",
    "text": "/home/you/media"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_lidarr-config"
   }
  ],
  "yaml": "services:\n  lidarr:\n    image: \"lscr.io/linuxserver/lidarr:latest\"\n    container_name: \"homebody-lidarr\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n      PUID: \"1000\"\n      PGID: \"1000\"\n    ports:\n      - \"0.0.0.0:8686:8686\"\n    volumes:\n      - type: \"volume\"\n        source: \"lidarr-config\"\n        target: \"/config\"\n      - type: \"bind\"\n        source: \"/home/you/media\"\n        target: \"/data\"\nvolumes:\n  lidarr-config: {}",
  "memoryMB": 250
 },
 {
  "id": "bazarr",
  "room": "workshop",
  "name": "Bazarr",
  "does": "Finds subtitles",
  "learn": "https://docs.linuxserver.io/images/docker-bazarr/",
  "facts": [
   {
    "what": "Downloads",
    "text": "lscr.io/linuxserver/bazarr:latest"
   },
   {
    "what": "Opens",
    "text": "Port 6767, for anyone on your home network"
   },
   {
    "what": "Can read and change",
    "text": "/home/you/media"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_bazarr-config"
   }
  ],
  "yaml": "services:\n  bazarr:\n    image: \"lscr.io/linuxserver/bazarr:latest\"\n    container_name: \"homebody-bazarr\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n      PUID: \"1000\"\n      PGID: \"1000\"\n    ports:\n      - \"0.0.0.0:6767:6767\"\n    volumes:\n      - type: \"volume\"\n        source: \"bazarr-config\"\n        target: \"/config\"\n      - type: \"bind\"\n        source: \"/home/you/media\"\n        target: \"/data\"\nvolumes:\n  bazarr-config: {}",
  "memoryMB": 200
 },
 {
  "id": "prowlarr",
  "room": "workshop",
  "name": "Prowlarr",
  "does": "Manages search sources",
  "learn": "https://docs.linuxserver.io/images/docker-prowlarr/",
  "facts": [
   {
    "what": "Downloads",
    "text": "lscr.io/linuxserver/prowlarr:latest"
   },
   {
    "what": "Opens",
    "text": "Port 9696, for anyone on your home network"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_prowlarr-config"
   }
  ],
  "yaml": "services:\n  prowlarr:\n    image: \"lscr.io/linuxserver/prowlarr:latest\"\n    container_name: \"homebody-prowlarr\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n      PUID: \"1000\"\n      PGID: \"1000\"\n    ports:\n      - \"0.0.0.0:9696:9696\"\n    volumes:\n      - type: \"volume\"\n        source: \"prowlarr-config\"\n        target: \"/config\"\nvolumes:\n  prowlarr-config: {}",
  "memoryMB": 200
 },
 {
  "id": "qbittorrent",
  "room": "workshop",
  "name": "qBittorrent",
  "does": "Downloads torrents",
  "learn": "https://docs.linuxserver.io/images/docker-qbittorrent/",
  "facts": [
   {
    "what": "Downloads",
    "text": "lscr.io/linuxserver/qbittorrent:latest"
   },
   {
    "what": "Opens",
    "text": "Port 8082, for anyone on your home network"
   },
   {
    "what": "Can read and change",
    "text": "/home/you/media"
   },
   {
    "what": "Keeps its data in",
    "text": "Docker volume homebody_qbittorrent-config"
   }
  ],
  "yaml": "services:\n  qbittorrent:\n    image: \"lscr.io/linuxserver/qbittorrent:latest\"\n    container_name: \"homebody-qbittorrent\"\n    restart: \"unless-stopped\"\n    environment:\n      TZ: \"Europe/London\"\n      PUID: \"1000\"\n      PGID: \"1000\"\n      WEBUI_PORT: \"8082\"\n    ports:\n      - \"0.0.0.0:8082:8082\"\n    volumes:\n      - type: \"volume\"\n        source: \"qbittorrent-config\"\n        target: \"/config\"\n      - type: \"bind\"\n        source: \"/home/you/media\"\n        target: \"/data\"\nvolumes:\n  qbittorrent-config: {}",
  "memoryMB": 300
 }
];
