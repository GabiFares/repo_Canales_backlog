FROM node:22-bookworm-slim AS teams-bot

WORKDIR /app
COPY teams-bot/package.json teams-bot/package-lock.json ./
RUN npm ci
COPY teams-bot/ .
RUN npm run build
ENV PORT=3978
ENV DANGEROUSLY_ALLOW_UNAUTHENTICATED_REQUESTS=true
EXPOSE 3978
CMD ["npm", "start"]

FROM node:22-bookworm-slim AS playground

RUN npm install -g @microsoft/m365agentsplayground@0.2.30
ENV TEAMSAPPTESTER_BROWSER=none
EXPOSE 56150
CMD ["agentsplayground", "--host", "0.0.0.0", "--port", "56150", "--disable-telemetry"]

FROM node:22-bookworm-slim AS dashboard

WORKDIR /app
COPY dashboard-frontend/package.json dashboard-frontend/package-lock.json ./
RUN npm ci
COPY dashboard-frontend/ .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
