const RAW_QUESTION_BANK = `
Which layer of the OSI model is responsible for logical addressing and routing?
A. Data Link Layer
B. Network Layer
C. Transport Layer
D. Session Layer
ANSWER: B
EXPLANATION: Routers operate at Layer 3 (Network Layer) and use IP addresses for logical addressing.
TAXONOMY: 1

What is the default subnet mask for a Class C IPv4 address?
A. 255.0.0.0
B. 255.255.0.0
C. 255.255.255.0
D. 255.255.255.255
ANSWER: C
EXPLANATION: A standard Class C address uses the first 24 bits (3 octets) for the network portion.
TAXONOMY: 1

Which protocol automatically assigns IP addresses, subnet masks, and default gateways to client devices on a network?
A. DHCP
B. ICMP
C. ARP
D. SNMP
ANSWER: A
EXPLANATION: Dynamic Host Configuration Protocol (DHCP) automates IP configuration for hosts joining a network.
TAXONOMY: 1

What is the standard TCP port number used by HTTPS for encrypted web traffic?
A. 22
B. 53
C. 80
D. 443
ANSWER: D
EXPLANATION: HTTPS uses TCP port 443 with TLS/SSL encryption, whereas unencrypted HTTP uses port 80.
TAXONOMY: 1

Which network device operates primarily at Layer 2 (Data Link Layer) and forwards frames using MAC addresses?
A. Repeater
B. Switch
C. Router
D. Hub
ANSWER: B
EXPLANATION: A Layer 2 switch builds a MAC address table to forward Ethernet frames only to the destination port.
TAXONOMY: 1

In the CIA triad of information security, what does "Integrity" ensure?
A. Systems remain accessible to authorized users at all times
B. Only authorized users can view sensitive files
C. Data remains accurate and unaltered by unauthorized parties
D. User identities are verified with biometric scans
ANSWER: C
EXPLANATION: Integrity guarantees that data is trustworthy, complete, and has not been tampered with in transit or at rest.
TAXONOMY: 1

Given a network address of 192.168.1.0 with a subnet mask of 255.255.255.192, evaluate how many usable host IP addresses are available per subnet.
A. 30 hosts
B. 62 hosts
C. 126 hosts
D. 254 hosts
ANSWER: B
EXPLANATION: A /26 mask leaves 6 host bits (2^6 - 2 = 62 usable hosts).
TAXONOMY: 2

Which firewall architecture places a bastion host between two firewalls, creating a secured perimeter network?
A. Single-homed firewall
B. Screened subnet (DMZ) architecture
C. Stateless packet filtering
D. Network Address Translation only
ANSWER: B
EXPLANATION: A screened subnet (DMZ) uses two routers or firewalls to isolate public-facing servers from the internal network.
TAXONOMY: 2

A workstation has an IP address of 169.254.45.12 and cannot reach the internet. What is the most likely cause?
A. The client failed to reach a DHCP server and self-assigned an APIPA address
B. The workstation has been assigned a public IPv4 address by the ISP
C. The DNS cache on the router is full
D. The subnet mask is configured as a Class A network
ANSWER: A
EXPLANATION: Addresses in the 169.254.0.0/16 range are APIPA (Automatic Private IP Addressing) addresses used when DHCP fails.
TAXONOMY: 2

Why do network administrators configure VLANs (Virtual Local Area Networks) on enterprise switches?
A. To double the physical bandwidth of each Ethernet cable
B. To replace the need for IP addressing on local networks
C. To segment broadcast domains and isolate traffic logically without separate physical switches
D. To encrypt all wireless traffic automatically
ANSWER: C
EXPLANATION: VLANs logically partition a physical switch into multiple isolated broadcast domains, improving security and efficiency.
TAXONOMY: 2

Which DNS record type maps a human-readable domain name directly to an IPv4 address?
A. MX record
B. A record
C. CNAME record
D. PTR record
ANSWER: B
EXPLANATION: An A (Address) record resolves a hostname to a 32-bit IPv4 address, while AAAA resolves to IPv6.
TAXONOMY: 2

A technician runs "ping 127.0.0.1" and receives replies, but cannot ping the default gateway. What does this confirm?
A. The ISP router is offline
B. DNS resolution is broken
C. The firewall is blocking all outbound HTTPS traffic
D. The local TCP/IP stack is functioning properly, pointing to a physical link or local network issue
ANSWER: D
EXPLANATION: 127.0.0.1 is the loopback address; a successful reply proves the local NIC driver and TCP/IP stack are working.
TAXONOMY: 2

Evaluate the security risk of configuring an inbound firewall rule allowing all traffic on TCP port 23 (Telnet) from any external IP address.
A. Low risk; Telnet is an encrypted protocol suitable for remote administration.
B. High risk; Telnet transmits all data including passwords in cleartext, vulnerable to eavesdropping.
C. No risk if SSH is also enabled on the same machine.
D. Moderate risk only if the router uses WPA3.
ANSWER: B
EXPLANATION: Telnet sends data in plaintext, making credentials trivial to sniff on public networks.
TAXONOMY: 3

During a security audit, you discover multiple administrators sharing a single root account on a core router. What is the primary security risk?
A. The router will run out of RAM faster
B. Routing tables will fail to converge
C. Loss of accountability and non-repudiation in audit logs when tracing configuration changes
D. ARP poisoning becomes impossible to detect
ANSWER: C
EXPLANATION: Shared accounts prevent tracking which individual performed a specific action, violating accountability principles.
TAXONOMY: 3

A company allows employees to access internal servers from home over public Wi-Fi. Which solution best protects data confidentiality and authentication?
A. Deploying an IPsec or SSL VPN with Multi-Factor Authentication (MFA)
B. Switching the internal servers from static IPs to DHCP
C. Hiding the office Wi-Fi SSID
D. Enabling Telnet with a complex password
ANSWER: A
EXPLANATION: A VPN creates an encrypted tunnel over untrusted public networks, while MFA verifies user identity beyond just a password.
TAXONOMY: 3

An IDS detects an ongoing SQL injection attack against a web server, yet the attack still succeeds. Why did this happen, and what should supplement it?
A. The IDS used the wrong subnet mask; replace it with a Layer 2 switch
B. An IDS is passive and only alerts; an inline IPS or WAF is needed to actively block malicious traffic
C. The IDS ran out of MAC addresses; enable NAT
D. SQL injection only works over UDP; block all TCP ports
ANSWER: B
EXPLANATION: Intrusion Detection Systems (IDS) monitor copies of traffic and generate alerts, whereas IPS and Web Application Firewalls (WAF) sit inline to drop attacks.
TAXONOMY: 3

Two switches are accidentally connected in a redundant loop without Spanning Tree Protocol (STP) enabled. Evaluate the immediate operational impact on the LAN.
A. Traffic automatically load-balances at double speed
B. All IP addresses convert to IPv6
C. Only external internet traffic is delayed
D. A broadcast storm occurs, consuming bandwidth and causing switch CPU exhaustion
ANSWER: D
EXPLANATION: Without STP blocking redundant paths, Layer 2 broadcast frames loop endlessly, saturating links and crashing switches.
TAXONOMY: 3

A network 10.10.0.0/24 must be divided into 4 equal subnets for different departments. Which subnet mask meets this requirement while maximizing usable hosts per subnet?
A. 255.255.255.128 (/25)
B. 255.255.255.192 (/26)
C. 255.255.255.224 (/27)
D. 255.255.255.240 (/28)
ANSWER: B
EXPLANATION: Borrowing 2 host bits creates 2^2 = 4 subnets (/26), leaving 6 host bits (62 usable hosts each), the maximum possible for 4 equal subnets.
TAXONOMY: 3
`;
