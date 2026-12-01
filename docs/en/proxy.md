# Coexistence with Proxy Software

[← Back to documentation index](../index.md)

Proxy software generally falls into two categories.

## Proxy apps

Examples: [NekoBox](https://github.com/MatsuriDayo/NekoBoxForAndroid), [FlClash](https://github.com/chen08209/FlClash). These apps have a graphical interface, which makes proxy rules easy to configure and manage.

You can configure DNS manually in these apps: set the domain name server to `127.0.0.1:5591` to use the local AdGuardHome as the DNS server.

The per-app proxy / access control feature is very useful. Setting domestic apps to bypass mode reduces the traffic that goes through the proxy, while those apps still get ad blocking.

## Proxy modules

Examples: [box_for_magisk](https://github.com/taamarin/box_for_magisk), [akashaProxy](https://github.com/akashaProxy/akashaProxy). These modules run at the system level and suit scenarios that need higher privileges or deeper integration.

When using a proxy module, we strongly recommend disabling the module's iptables redirect rules (set `enable_iptables` to `false` in `settings.conf`). The module then only runs AdGuardHome. Next, point the proxy module's upstream DNS server to `127.0.0.1:5591` so that every DNS query made by the proxy goes through AdGuardHome for ad blocking.

```yaml
dns:
  # ...
  default-nameserver:
    - 223.5.5.5
  nameserver:
    - 127.0.0.1:5591
  # ...
```

## Related

- DNS queries already point at AdGuardHome but ads are still not blocked: see the [FAQ](faq.md)
- Some sites are unreachable after enabling FlClash: see the [FAQ](faq.md)

## Hotspot / USB / Bluetooth tethering

Hotspot clients use the phone as their DNS server by default: the system `dnsmasq` runs as `dns_tether` (UID `1052`) and forwards queries upstream. The module's iptables rules redirect those upstream queries too, so tether traffic is filtered by AdGuardHome by default.

Known issue: with `block_ipv6_dns=true` (the default), the IPv6 upstream queries from `dnsmasq` are rejected, which can look like "connected to the hotspot but no internet" on some devices (car head units in particular). Switching to `block_ipv6_dns=false` redirects IPv6 to `::1:5591`, but AdGuardHome currently only listens on `127.0.0.1`, so that fails as well.

Workarounds (module web UI -> basic settings):

- **Allow Tethering DNS (IPv6)**: `bypass_tether_dns=true` in `settings.conf` lets `dnsmasq` reach IPv6 DNS directly. Hotspot IPv6 queries are no longer filtered; IPv4 is still filtered.
- **Bypass UIDs**: put `1052` in `ignore_uid_list` to bypass both IPv4 and IPv6 (hotspot clients are then fully unfiltered).
- If the device does not need IPv6 DNS, keep the default `block_ipv6_dns=true`; hotspot clients usually fall back to IPv4.
