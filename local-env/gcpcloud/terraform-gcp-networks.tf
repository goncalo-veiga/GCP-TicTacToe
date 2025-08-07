
# Elemets of the cloud such as virtual servers,
# networks, firewall rules are created as resources
# syntax is: resource RESOURCE_TYPE RESOURCE_NAME
# https://www.terraform.io/docs/configuration/resources.html

resource "google_compute_firewall" "clients_rules" {
  name    = "clients"
  network = "default"

  allow {
    protocol = "tcp"
    ports = ["80", "443"]
  }

  source_ranges = ["0.0.0.0/0"]
  target_tags = ["web"]
}

resource "google_compute_firewall" "balancer_rules" {
  name    = "balancer"
  network = "default"

  allow {
    protocol = "tcp"
    ports = ["80", "443"]
  }

  source_ranges = ["0.0.0.0/0"]
  target_tags = ["balancer"]
}

resource "google_compute_firewall" "database_rules" {
  name    = "database"
  network = "default"

  allow {
    protocol = "tcp"
    ports = ["80", "443","3306"]
  }

  source_ranges = ["0.0.0.0/0"]
  target_tags = ["db"]
}

resource "google_compute_firewall" "server_rules" {
  name    = "server"
  network = "default"

  allow {
    protocol = "tcp"
    ports = ["80", "443","3306","5000","8080","8081","4000","9100","9090","6379","3000"]
  }

  source_ranges = ["0.0.0.0/0"]
  target_tags = ["sv"]
}