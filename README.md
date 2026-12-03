# Meridian Travel — End-to-End DevOps Mini Project

An industry-grade static **Travel Web Application** (HTML5, CSS3, Vanilla JS with Unsplash photography) integrated with **Docker**, **GitHub Actions CI/CD** (publishing to GitHub Container Registry), **Kubernetes** (Deployment, NodePort Service, HPA, readiness/liveness probes, Nginx Prometheus Exporter sidecar), and **Prometheus + Grafana Monitoring**.

## Architecture

```
Developer Push ─▶ GitHub Actions CI/CD
                     ├─ Unit & Asset Tests (node --test)
                     ├─ YAML & Grafana Dashboard JSON Validation
                     ├─ Docker Build & HTTP Smoke Test (/healthz, /stub_status)
                     └─ Push Image ─▶ ghcr.io/<owner>/<repo>:latest
                                              │
                                              ▼
                               Killercoda Kubernetes Cluster
                     ┌──────────────────────────────────────────────┐
                     │ Namespace: travel-app                        │
                     │  ├─ Deployment: travel-web (2 replicas)      │
                     │  │    ├─ travel-web (Nginx :8080)            │
                     │  │    └─ nginx-exporter (:9113 /metrics)     │
                     │  ├─ Service: travel-web-svc (NodePort 30080) │
                     │  └─ HPA: travel-web-hpa (2–5 pods @ 70% CPU) │
                     └──────────────────────────────────────────────┘
                                              ▲ scrapes :9113/metrics
                     ┌──────────────────────────────────────────────┐
                     │ Namespace: monitoring                        │
                     │  ├─ Prometheus (NodePort 30090)              │
                     │  └─ Grafana (NodePort 30030, pre-provisioned)│
                     └──────────────────────────────────────────────┘
```

## Project Structure

- `app/` — Frontend travel application (`index.html`, `styles.css`, `app.js`)
- `tests/` — Automated unit & asset tests (`app.test.js`)
- `nginx/nginx.conf` — Production Nginx configuration with `/healthz` and `/stub_status`
- `Dockerfile` & `docker-compose.yml` — Containerization & local multi-container setup
- `.github/workflows/ci-cd.yml` — Automated CI/CD pipeline (Test → Build → Smoke Test → Push to GHCR)
- `k8s/` — Kubernetes manifests (`00-namespace.yaml`, `configmap.yaml`, `deployment.yaml`, `service.yaml`, `hpa.yaml`)
- `monitoring/` — Prometheus & Grafana Kubernetes manifests with pre-configured datasource and dashboard

## Quick Verification

```bash
node --test tests/app.test.js
```
