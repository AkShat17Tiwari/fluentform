# Terraform configuration to provision a DigitalOcean Managed Kubernetes Cluster
# This provides the infrastructure to deploy the FluentForm microservices.

terraform {
  required_providers {
    digitalocean = {
      source  = "digitalocean/digitalocean"
      version = "~> 2.0"
    }
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "~> 2.0"
    }
  }
}

variable "do_token" {
  description = "DigitalOcean API Token"
  type        = string
  sensitive   = true
}

provider "digitalocean" {
  token = var.do_token
}

# 1. Create a VPC
resource "digitalocean_vpc" "fluentform_vpc" {
  name     = "fluentform-vpc"
  region   = "nyc3"
  ip_range = "10.10.10.0/24"
}

# 2. Create the Kubernetes Cluster
resource "digitalocean_kubernetes_cluster" "fluentform_k8s" {
  name    = "fluentform-cluster"
  region  = "nyc3"
  version = "1.28.2-do.0"
  vpc_uuid = digitalocean_vpc.fluentform_vpc.id

  node_pool {
    name       = "worker-pool"
    size       = "s-4vcpu-8gb" # Sufficient for AI inference + microservices
    node_count = 3
    auto_scale = true
    min_nodes  = 2
    max_nodes  = 5
  }
}

# 3. Output the kubeconfig so we can deploy our manifests
output "kubeconfig" {
  value     = digitalocean_kubernetes_cluster.fluentform_k8s.kube_config[0].raw_config
  sensitive = true
}

# 4. Create a Postgres Database Cluster (Managed DB)
resource "digitalocean_database_cluster" "fluentform_pg" {
  name       = "fluentform-postgres"
  engine     = "pg"
  version    = "15"
  size       = "db-s-2vcpu-4gb"
  region     = "nyc3"
  node_count = 1
}

# 5. Create a Redis Cluster
resource "digitalocean_database_cluster" "fluentform_redis" {
  name       = "fluentform-redis"
  engine     = "redis"
  version    = "7"
  size       = "db-s-1vcpu-2gb"
  region     = "nyc3"
  node_count = 1
}
