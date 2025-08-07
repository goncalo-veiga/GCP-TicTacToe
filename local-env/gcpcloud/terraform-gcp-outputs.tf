# Terraform GCP
# To output variables, follow pattern:
# value = TYPE.NAME.ATTR

output "balancer" {
    value = join(" ", google_compute_instance.balancer.*.network_interface.0.access_config.0.nat_ip)
}

output "balancer_ssh" {
 value = google_compute_instance.balancer.self_link
}

# example for a set of identical instances created with "count"
output "web_IPs"  {
  value = formatlist("%s = %s", google_compute_instance.web[*].name, google_compute_instance.web[*].network_interface.0.access_config.0.nat_ip)
}

output "sv_IPs"  {
  value = formatlist("%s = %s", google_compute_instance.sv[*].name, google_compute_instance.sv[*].network_interface.0.access_config.0.nat_ip)
}

output "db_IPs"  {
  value = formatlist("%s = %s", google_compute_instance.db[*].name, google_compute_instance.db[*].network_interface.0.access_config.0.nat_ip)
}

