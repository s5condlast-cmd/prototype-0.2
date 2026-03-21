/* ══════════════════════════════════════
   Shared Data — data.js
══════════════════════════════════════ */
const subjects = [
  {
    id:   'web',
    cls:  'black',
    tag:  'IT601M · WS',
    name: 'Web Systems\nand Technologies',
    desc: 'Focuses on the development, design, and maintenance of websites and web applications using tools, frameworks, and programming languages to create functional and user-friendly online systems.',
    questions: [
      {
        q: "What does HTML stand for?",
        options: ["HyperText Markup Language", "HighText Machine Language", "HyperTabular Markup Language", "None of the above"],
        correct: 0,
        desc: "HTML uses tags to structure web content like headings, paragraphs, and links."
      },
      {
        q: "Which CSS property is used to change the background color?",
        options: ["color", "bg-color", "background-color", "bgcolor"],
        correct: 2,
        desc: "The background-color property sets the background color of an element."
      },
      {
        q: "What is the default port for HTTP?",
        options: ["443", "80", "21", "22"],
        correct: 1,
        desc: "Port 80 is the standard port for unencrypted HTTP traffic."
      },
      {
        q: "Which JavaScript method is used to select an element by ID?",
        options: ["querySelector", "getElementByClass", "getElementById", "selectById"],
        correct: 2,
        desc: "getElementById() returns the element with the specified ID."
      },
      {
        q: "What does DNS stand for?",
        options: ["Data Network Service", "Digital Name System", "Domain Name System", "Distributed Node System"],
        correct: 2,
        desc: "DNS translates domain names into IP addresses for browsers."
      }
    ]
  },
  {
    id:   'ia',
    cls:  'gray',
    tag:  'IT601M · IA',
    name: 'Information\nAssurance & Security',
    desc: 'Deals with protecting information and systems from threats by ensuring data confidentiality, integrity, and availability through security practices, policies, and technologies.',
    questions: [
      {
        q: "It is the process of recovering passwords from the data transmitted by a computer system or from the data stored in it. It may be used to help a user recover a forgotten password, as a preventive measure, or by an attacker to gain unauthorized system access.",
        options: ["Password Complexity", "Password Cracking", "Brute Force", "Dictionary Attack"],
        correct: 1
      },
      {
        q: "It plays a key role in improving security against attacks. It is the most important element that users should ensure while creating a password — it must be complex, long, and difficult to remember.",
        options: ["Password Guessing", "Wire Sniffing", "Password Complexity", "Hybrid Attack"],
        correct: 2
      },
      {
        q: "For most cases, this is the attacker's first attempt at gaining target system passwords. It does not require any technical knowledge and includes techniques such as shoulder surfing, social engineering, and dumpster diving.",
        options: ["Passive Online Attacks", "Active Online Attacks", "Non-Electronic Attacks", "Offline Attacks"],
        correct: 2
      },
      {
        q: "This is one of the easiest ways to gain unauthorized administrator-level system access. The attacker communicates with the target machine using techniques like password guessing, hash injection, Trojans/keyloggers, and Kerberos password cracking.",
        options: ["Offline Attacks", "Passive Online Attacks", "Active Online Attacks", "Dictionary Attack"],
        correct: 2
      },
      {
        q: "This type of attack does not lead to any changes in the system. The attacker passively monitors or records the data passing over the communication channel using techniques like wire sniffing, man-in-the-middle attacks, and replay attacks.",
        options: ["Passive Online Attacks", "Active Online Attacks", "Non-Electronic Attacks", "Offline Attacks"],
        correct: 0
      },
      {
        q: "These attacks refer to password attacks where an attacker tries to recover cleartext passwords from a password hash dump. They are often time-consuming but have a high success rate due to small keyspace and short length.",
        options: ["Dictionary Attack", "Hybrid Attack", "Active Online Attacks", "Offline Attacks"],
        correct: 3
      },
      {
        q: "In this type of attack, a text file containing several commonly used passwords is loaded into a cracking application that runs against user accounts. It is more useful than brute-force but cannot be used against systems with passphrases.",
        options: ["Rule-based Attack", "Dictionary Attack", "Syllable Attack", "Hybrid Attack"],
        correct: 1
      },
      {
        q: "In this attack, every combination of characters is tried until the password is broken. RSA defines it as 'exhaustive key-search — the basic technique for trying every possible key in turn until the correct key is identified.'",
        options: ["Cryptanalysis", "Rule-based Attack", "Brute Force", "Dictionary Attack"],
        correct: 2
      },
      {
        q: "This is a brute-force attack on encryption that employs a search of the keyspace, testing all possible keys to recover the plaintext used to produce a particular ciphertext.",
        options: ["Rule-based Attack", "Hybrid Attack", "Brute Force", "Cryptanalysis"],
        correct: 3
      },
      {
        q: "Attackers use this type of attack when they obtain some information about the password. It is more powerful than dictionary and brute-force attacks because the cracker already knows the password type.",
        options: ["Hybrid Attack", "Rule-based Attack", "Syllable Attack", "Offline Attacks"],
        correct: 1
      },
      {
        q: "This type of attack depends on the dictionary attack. The program adds numbers and symbols to dictionary words to crack the password — for example, changing 'system' to 'system1' or 'system2.'",
        options: ["Syllable Attack", "Rule-based Attack", "Hybrid Attack", "Brute Force"],
        correct: 2
      },
      {
        q: "Hackers use this cracking technique when passwords are not known words. Attackers use the dictionary and other methods to crack them, as well as all possible combinations of them.",
        options: ["Hybrid Attack", "Syllable Attack", "Dictionary Attack", "Rule-based Attack"],
        correct: 1
      },
      {
        q: "This is a form of wiretapping in which hackers sniff credentials during transit by capturing Internet packets. The victim remains unaware as the attacker captures data from FTP, email, websites, SMB, rlogin, or SQL sessions.",
        options: ["Password Guessing", "Wire Sniffing", "Passive Online Attack", "Dictionary Attack"],
        correct: 1
      },
      {
        q: "This password-cracking technique involves attempting to log on to the target system with different passwords manually. The attacker creates a list of all possible passwords from information collected through social engineering.",
        options: ["Wire Sniffing", "Dictionary Attack", "Password Guessing", "Hybrid Attack"],
        correct: 2
      },
      {
        q: "This tool is designed to audit passwords and recover applications. It recovers lost Microsoft Windows passwords with the help of dictionary, hybrid, rainbow table, and brute-force attacks, and also checks the strength of the password.",
        options: ["ophcrack", "RainbowCrack", "L0phtCrack", "Cryptanalysis Tool"],
        correct: 2
      },
      {
        q: "This is a Windows password-cracking tool that uses rainbow tables for cracking passwords. It comes with a graphical user interface (GUI) and runs on different OSs such as Windows, Linux/UNIX, etc.",
        options: ["L0phtCrack", "RainbowCrack", "ophcrack", "Wire Sniffer"],
        correct: 2
      },
      {
        q: "This tool cracks hashes using a time–memory trade-off algorithm. It pre-computes all possible plaintext hash pairs in the selected hash algorithm, charset, and plaintext length, storing them in a special file for quick password cracking.",
        options: ["ophcrack", "L0phtCrack", "RainbowCrack", "Dictionary Cracker"],
        correct: 2
      },
      {
        q: "It is the potential occurrence of an undesirable event that can eventually damage and disrupt the operational and functional activities of an organization. It can be any entity or action performed on physical or intangible assets that can disrupt security. Its existence may be accidental, intentional, or due to the impact of another action.",
        options: ["Vulnerability", "Malware", "Threat", "Exploit"],
        correct: 2
      },
      {
        q: "Attackers use these to infiltrate and steal data such as personal information, financial information, and login credentials. They can also use a compromised system to perform malicious activities and launch further attacks.",
        options: ["Natural Threats", "Cyber Threats", "Unintentional Threats", "Internal Threats"],
        correct: 1
      },
      {
        q: "These are threats where natural factors such as fires, floods, power failures, lightning, meteors, and earthquakes may cause severe physical damage to computer systems.",
        options: ["Unintentional Threats", "Intentional Threats", "Natural Threats", "External Threats"],
        correct: 2
      },
      {
        q: "These are threats that exist due to the potential for unintentional errors occurring within the organization. Examples include insider-originating security breaches, negligence, operator errors, unskilled administrators, lazy or untrained employees, and accidents.",
        options: ["Natural Threats", "External Threats", "Structured External Threats", "Unintentional Threats"],
        correct: 3
      },
      {
        q: "Threats can be broadly classified into three sources: natural threats, unintentional threats, and intentional threats. What is the term for the category that describes the various origins from which threats originate?",
        options: ["Threat Vectors", "Threat Sources", "Threat Actors", "Threat Profiles"],
        correct: 1
      },
      {
        q: "Most computer and Internet-related crimes fall under this category of intentional threats. These are performed by insiders such as disgruntled or negligent employees and are considered more dangerous than external attacks because the perpetrators are familiar with the network architecture and security policies.",
        options: ["External Threats", "Structured External Threats", "Internal Threats", "Unstructured External Threats"],
        correct: 2
      },
      {
        q: "These attacks are performed by exploiting vulnerabilities that already exist in a network, without the assistance of insider employees. The potential to perform this type of attack depends on the severity of the identified network weaknesses. Attackers may do this for financial gain, to damage reputation, or simply out of curiosity.",
        options: ["Internal Threats", "Unintentional Threats", "Natural Threats", "External Threats"],
        correct: 3
      },
      {
        q: "These are implemented by technically skilled attackers using various tools to gain access to a network to disrupt services. The motivation behind them includes criminal bribes, racism, politics, and terrorism. Examples include distributed ICMP floods, spoofing, and simultaneously executing attacks from multiple sources.",
        options: ["Unstructured External Threats", "Internal Threats", "Structured External Threats", "Passive Online Attacks"],
        correct: 2
      },
      {
        q: "These are implemented by unskilled attackers, typically script kiddies who may be aspiring hackers. Most of these attacks are performed primarily out of curiosity rather than criminal intentions, and they can be prevented by adopting security solutions such as port-scanning and address-sweeping tools.",
        options: ["Structured External Threats", "Unstructured External Threats", "Internal Threats", "Unintentional Threats"],
        correct: 1
      },
      {
        q: "It is a piece of malicious software designed to perform activities as intended by the attacker, without user consent. It may be in the form of executable code, active content, scripts, or other kinds of software.",
        options: ["Rootkit", "Spyware", "Malware", "Botnet"],
        correct: 2
      },
      {
        q: "This is a program in which malicious or harmful code is contained inside a harmless program or data, which can later gain control and cause damage such as ruining the file allocation table on a hard disk. Types include Remote Access, Backdoor, Botnet, Rootkit, and Defacement varieties.",
        options: ["Virus", "Worm", "Trojan", "Ransomware"],
        correct: 2
      },
      {
        q: "This is a self-replicating program that produces its code by attaching copies of itself to other executable code and operates without the knowledge or consent of the user. Like its biological counterpart, it is contagious and can contaminate other files. Types include System or Boot Sector, File, Multipartite, Macro, Cluster, and Stealth varieties.",
        options: ["Worm", "Trojan", "Botnet", "Virus"],
        correct: 3
      },
      {
        q: "These are standalone malicious programs that replicate, execute, and spread across network connections independently without human intervention. Unlike viruses, they do not require a host to replicate. They consume available computing resources and can cause network servers and systems to become overloaded and stop responding.",
        options: ["Trojans", "Computer Worms", "Ransomware", "Rootkits"],
        correct: 1
      },
      {
        q: "This type of malware restricts access to the infected computer system or critical files and documents, then demands an online ransom payment to remove user restrictions. It may encrypt files on the hard disk or simply lock the system. Examples include Dharma, SamSam, Ryuk, GandCrab, and WannaCry.",
        options: ["Spyware", "Rootkit", "Fileless Malware", "Ransomware"],
        correct: 3
      },
      {
        q: "These are software programs designed to gain access to a computer without being detected. They help attackers gain unauthorized access to a remote system and perform malicious activities. The goal is to gain root privileges on a system by exploiting vulnerabilities in the OS and its applications. They are used to hide viruses, worms, bots, etc., and are difficult to remove.",
        options: ["Spyware", "Ransomware", "Rootkit", "Keylogger"],
        correct: 2
      },
      {
        q: "This is a stealthy computer monitoring software that allows secret recording of all user activities on a target computer. It automatically delivers logs to the remote attacker via the Internet. It also takes screenshots at set intervals and monitors emails sent, websites visited, every keystroke, and online chat conversations.",
        options: ["Keylogger", "Rootkit", "Spyware", "Botnet"],
        correct: 2
      },
      {
        q: "Also known as grayware/junkware, these are potentially harmful applications that may pose severe risks to the security and privacy of data. Most originate from legitimate software packages or malicious applications used for illegal activities. Types include Adware, Torrent, Marketing, Cryptomining, and Dialer.",
        options: ["Botnets", "PUAs or Grayware", "Fileless Malware", "Spyware"],
        correct: 1
      },
      {
        q: "This is a software program or hardware device that records the keys struck on the computer keyboard of an individual computer user or a network of computers. It records almost all keystrokes and saves the recorded information in a text file. As it hides its processes and interface, the target is unaware of the recording.",
        options: ["Spyware", "Rootkit", "Keylogger", "Botnet"],
        correct: 2
      },
      {
        q: "This is a collection of compromised computers connected to the Internet to perform a distributed task. Attackers distribute malicious software that turns a user's computer into a bot to perform repetitive work. Cyber-criminals who control these are called botmasters and may instruct infected systems to transmit viruses, worms, spam, and spyware.",
        options: ["Rootkits", "Botnets", "Worms", "Trojans"],
        correct: 1
      },
      {
        q: "Also called non-malware, this type of malware infects legitimate software, applications, and other protocols existing in the system to perform malicious activities. It generally resides in the system's RAM, injects malicious code into running processes, leaves no traces, and is highly resistant to traditional anti-malware solutions and computer forensics techniques.",
        options: ["Rootkit", "Spyware", "Ransomware", "Fileless Malware"],
        correct: 3
      },
      {
        q: "It refers to a weakness in the design or implementation of a system that can be exploited to compromise the security of the system. It is frequently a security loophole that enables an attacker to enter the system by bypassing user authentication.",
        options: ["Threat", "Vulnerability", "Exploit", "Malware"],
        correct: 1
      },
      {
        q: "These are usually user-friendly configurations set when a device is used for the first time, where the primary concern is usability rather than security. Failing to change these settings while deploying software or hardware allows the attacker to guess the settings to break into the system.",
        options: ["Buffer Overflows", "Unpatched Servers", "Default Installations", "Design Flaws"],
        correct: 2
      },
      {
        q: "These are common software vulnerabilities that happen due to coding errors that allow attackers to gain access to the target system. Attackers undermine the functioning of programs and try to take control of the system by writing content beyond the allocated size of the buffer. Insufficient bounds checking in the program is the root cause.",
        options: ["Default Installations", "Design Flaws", "Buffer Overflows", "Open Services"],
        correct: 2
      },
      {
        q: "These are an essential component of the infrastructure of any organization. When organizations run misconfigured versions of these, hackers look for vulnerabilities and exploit them as an entry point into the network. This can lead to exposure of private data, financial loss, and discontinuation of operations.",
        options: ["Default Installations", "Unpatched Servers", "Application Flaws", "Operating System Flaws"],
        correct: 1
      },
      {
        q: "These vulnerabilities are universal to all operating devices and systems. Examples include incorrect encryption or poor validation of data, which are logical flaws in the functionality of the system that attackers exploit to bypass the detection mechanism and acquire access to a secure system.",
        options: ["Operating System Flaws", "Buffer Overflows", "Application Flaws", "Design Flaws"],
        correct: 3
      },
      {
        q: "Due to vulnerabilities in the operating systems, applications such as Trojans, worms, and viruses pose threats through malicious code, scripts, or unwanted software, resulting in the loss of sensitive information and control of computer operations. Timely patching and installing minimal software applications are essential steps to protect against these.",
        options: ["Design Flaws", "Operating System Flaws", "Application Flaws", "Default Installations"],
        correct: 1
      },
      {
        q: "These are vulnerabilities in applications that attackers exploit. Flawed applications have security threats such as data tampering and unauthorized access to configuration stores. If not secured, sensitive information may be lost or corrupted. Developers must understand the anatomy of common security vulnerabilities to prevent these.",
        options: ["Default Passwords", "Operating System Flaws", "Application Flaws", "Open Services"],
        correct: 2
      },
      {
        q: "Open ports and services may lead to the loss of data or DoS attacks and allow attackers to perform further attacks on other connected devices. Administrators must continuously check for unnecessary or insecure ports and services to reduce risk to the network. What vulnerability type does this describe?",
        options: ["Default Passwords", "Open Services", "Application Flaws", "Design Flaws"],
        correct: 1
      },
      {
        q: "Manufacturers provide users with these to access the device during its initial setup, which users must change for future use. When users forget to update them, devices and systems become vulnerable to attacks such as brute force and dictionary attacks.",
        options: ["Default Installations", "Open Services", "Default Passwords", "Legacy Platform Vulnerabilities"],
        correct: 2
      },
      {
        q: "These are unknown vulnerabilities in software or hardware that are exposed but not yet patched. Attackers exploit them before being acknowledged and patched by software developers or security analysts. They are one of the major cyber threats that continuously expose vulnerable systems until they are repaired.",
        options: ["Legacy Platform Vulnerabilities", "Default Installations", "Zero-Day Vulnerabilities", "Application Flaws"],
        correct: 2
      },
      {
        q: "These are vulnerabilities exposed from old or familiar code. However, they could cause costly data breaches for organizations. Using these outdated codes, attackers can easily discover zero-day vulnerabilities in systems or software that are not yet patched.",
        options: ["Zero-Day Vulnerabilities", "Legacy Platform Vulnerabilities", "Design Flaws", "Unpatched Servers"],
        correct: 1
      },
      {
        q: "This plays a major role in providing security to any organization's resources and infrastructure from various internal and external threats. It is an in-depth examination of the ability of a system or application to withstand exploitation. It scans networks for known security weaknesses and identifies, quantifies, and ranks possible vulnerabilities to threats in a system.",
        options: ["Penetration Testing", "Threat Analysis", "Vulnerability Assessment", "Security Audit"],
        correct: 2
      },
      {
        q: "The attacker interacts directly with the target network to find vulnerabilities. It helps in simulating an attack on the target network to uncover vulnerabilities that the attacker can exploit. For example, an attacker sends probes and specially crafted requests to the target host in the network to identify vulnerabilities.",
        options: ["Passive Scanning", "Internal Assessment", "Active Scanning", "Network-based Assessment"],
        correct: 2
      },
      {
        q: "The attacker tries to find vulnerabilities without directly interacting with the target network. The attacker identifies vulnerabilities via information exposed by systems during normal communications. It identifies the active operating systems, applications, and ports throughout the target network, monitoring activity to determine its vulnerabilities. However, it does not provide a path for directly combating attacks.",
        options: ["Active Scanning", "Passive Scanning", "External Assessment", "Non-credentialed Assessment"],
        correct: 1
      },
      {
        q: "This type of vulnerability assessment uses network scanners to identify the hosts, services, and vulnerabilities present in a network. Active network scanners can reduce the intrusiveness of the checks they perform.",
        options: ["Passive Assessment", "Internal Assessment", "Host-based Assessment", "Active Assessment"],
        correct: 3
      },
      {
        q: "This type of assessment sniffs the traffic present on the network to identify the active systems, network services, applications, and vulnerabilities. It also provides a list of users who are currently accessing the network.",
        options: ["Active Assessment", "Passive Assessment", "External Assessment", "Database Assessment"],
        correct: 1
      },
      {
        q: "This type of assessment examines the network from a hacker's point of view to identify exploits and vulnerabilities accessible to the outside world. It uses external devices such as firewalls, routers, and servers, and determines the level of security of the external network and firewall.",
        options: ["Internal Assessment", "Active Assessment", "External Assessment", "Host-based Assessment"],
        correct: 2
      },
      {
        q: "This type of assessment involves scrutinizing the internal network to find exploits and vulnerabilities.",
        options: ["External Assessment", "Passive Assessment", "Network-based Assessment", "Internal Assessment"],
        correct: 3
      },
      {
        q: "This type of security check involves conducting a configuration-level check to identify system configurations, user directories, file systems, registry settings, and other parameters to evaluate the possibility of compromise. It checks the security of a particular network or server and uses many commercial and open-source scanning tools.",
        options: ["Network-based Assessment", "Application Assessment", "Host-based Assessment", "Database Assessment"],
        correct: 2
      },
      {
        q: "This type of assessment determines the possible network security attacks that may occur on an organization's system. It discovers network resources and maps the ports and services running to various areas of the network. It evaluates the system for vulnerabilities such as missing patches, unnecessary services, weak authentication, and weak encryption. Professionals use firewalls and network scanners such as Nessus.",
        options: ["Application Assessment", "Host-based Assessment", "Database Assessment", "Network-based Assessment"],
        correct: 3
      },
      {
        q: "This type of assessment focuses on transactional web applications, traditional client-server applications, and hybrid systems. It analyzes all elements of an application infrastructure, including deployment and communication with the client and server. It tests the web server infrastructure for any misconfiguration, outdated content, or known vulnerabilities.",
        options: ["Database Assessment", "Application Assessment", "Network-based Assessment", "Distributed Assessment"],
        correct: 1
      },
      {
        q: "This type of assessment is focused on testing databases for the presence of any misconfiguration or known vulnerabilities. It mainly concentrates on testing various database technologies like MySQL, MSSQL, Oracle, and PostgreSQL to identify data exposure or injection-type vulnerabilities.",
        options: ["Application Assessment", "Host-based Assessment", "Database Assessment", "Credentialed Assessment"],
        correct: 2
      },
      {
        q: "This type of assessment is employed by organizations that possess assets like servers and clients at different locations. It involves simultaneously assessing distributed organization assets, such as client and server applications, using appropriate synchronization techniques. By synchronizing the test runs together, all separate assets situated at multiple locations can be tested at the same time.",
        options: ["Automated Assessment", "Credentialed Assessment", "Distributed Assessment", "Manual Assessment"],
        correct: 2
      },
      {
        q: "Also called an authenticated assessment, this is a type of assessment wherein the security professional possesses the credentials of all machines present in the assessed network. The chances of finding vulnerabilities related to operating systems and applications are higher in this type of assessment than in non-credentialed assessment.",
        options: ["Manual Assessment", "Passive Assessment", "Non-credentialed Assessment", "Credentialed Assessment"],
        correct: 3
      },
      {
        q: "Also called an unauthenticated assessment, this provides a quick overview of weaknesses by analyzing the network services that the host exposes. A security professional does not require any credentials for the assets to perform these assessments. However, it is not reliable because it does not provide deeper insight into the OS and application vulnerabilities. It is also prone to false-positive outputs.",
        options: ["Credentialed Assessment", "Non-credentialed Assessment", "Manual Assessment", "Distributed Assessment"],
        correct: 1
      },
      {
        q: "After performing footprinting and network scanning and obtaining crucial information, if the security professional performs research for exploring vulnerabilities or weaknesses, they manually rank and score them by referring to vulnerability scoring standards like CVSS and vulnerability databases like CVE and CWE. Such assessments fall under this category.",
        options: ["Automated Assessment", "Credentialed Assessment", "Distributed Assessment", "Manual Assessment"],
        correct: 3
      },
      {
        q: "This is an assessment where a security professional uses vulnerability assessment tools such as Nessus, Qualys, or GFI LanGuard. Unlike manual assessments, the security professional does not perform footprinting and network scanning. It employs computerized tools that can perform all such activities and are also capable of identifying weaknesses and CVSS scores, acquiring critical CVE/CWE information related to the vulnerability, and suggesting remediation strategies.",
        options: ["Manual Assessment", "Non-credentialed Assessment", "Automated Assessment", "Distributed Assessment"],
        correct: 2
      },
      {
        q: "This is an important process that helps identify and remediate security weaknesses before they can be exploited. Its implementation helps gain a strategic perspective regarding possible cybersecurity threats and renders insecure computing environments more resilient to attacks.",
        options: ["Risk Assessment", "Vulnerability-Management Cycle", "Vulnerability Assessment", "Remediation"],
        correct: 1
      },
      {
        q: "This phase of the vulnerability management cycle identifies critical assets and prioritizes them to define the risk based on the criticality and value of each system. It creates a good baseline for vulnerability management and involves the gathering of information about the identified assets.",
        options: ["Vulnerability Scan", "Risk Assessment", "Identify Assets and Create a Baseline", "Verification"],
        correct: 2
      },
      {
        q: "This phase of the vulnerability management cycle is very crucial. In this step, the security analyst performs a scan on the network to identify the known vulnerabilities in the organization's infrastructure. This can also be performed on applicable compliance templates to assess the organization's infrastructure weaknesses against the respective compliance guidelines.",
        options: ["Risk Assessment", "Remediation", "Verification", "Vulnerability Scan"],
        correct: 3
      },
      {
        q: "In this phase of the vulnerability management cycle, all serious uncertainties associated with the system are assessed and prioritized, and remediation is planned to permanently eliminate system flaws. It summarizes the vulnerability and risk level identified for each selected asset and determines whether the risk level for a particular asset is high, moderate, or low.",
        options: ["Vulnerability Scan", "Risk Assessment", "Verification", "Monitor"],
        correct: 1
      },
      {
        q: "This is the process of applying fixes to vulnerable systems in order to reduce the impact and severity of vulnerabilities. This phase is initiated after the successful implementation of the baseline and assessment steps.",
        options: ["Verification", "Monitor", "Risk Assessment", "Remediation"],
        correct: 3
      },
      {
        q: "In this phase of the vulnerability management cycle, the security team performs a re-scan of systems to assess if the required remediation is complete and whether the individual fixes have been applied to the impacted assets. It provides clear visibility into the firm and allows the security team to check whether all previous phases have been perfectly employed. It can be performed using ticketing systems, scanners, and reports.",
        options: ["Remediation", "Vulnerability Scan", "Verification", "Monitor"],
        correct: 2
      },
      {
        q: "Organizations need to perform this phase regularly to maintain system security. They use tools such as IDS/IPS and firewalls during this phase. It identifies potential threats and any new vulnerabilities that have evolved. As per security best practices, all phases of vulnerability management must be performed regularly.",
        options: ["Verification", "Remediation", "Risk Assessment", "Monitor"],
        correct: 3
      }
    ]
  },
  {
    id:   'mobile',
    cls:  'white',
    tag:  'IT601M · MS',
    name: 'Mobile Systems\nand Technologies',
    desc: 'Covers the design and development of applications for mobile devices, including smartphones and tablets, using mobile platforms, tools, and technologies to deliver efficient and accessible solutions.',
    questions: [
      {
        q: "A ___ represents a single screen in the app where the user can perform a single focused task.",
        options: ["Service", "Fragment", "Activity", "Intent"],
        correct: 2
      },
      {
        q: "`onCreate()` happens how many times during an activity's lifetime?",
        options: ["Every time it becomes visible", "Only once", "Twice", "Every time the user interacts with it"],
        correct: 1
      },
      {
        q: "`onStart()` is followed by which two possible callbacks?",
        options: ["onCreate() or onDestroy()", "onResume() or onStop()", "onPause() or onDestroy()", "onRestart() or onPause()"],
        correct: 1
      },
      {
        q: "When is `onResume()` invoked?",
        options: ["When the activity is no longer visible", "When the app is launched for the first time", "Before the activity starts interacting with the user", "When another activity is resuming"],
        correct: 2
      },
      {
        q: "`onPause()` is followed by which two possible callbacks?",
        options: ["onCreate() or onStop()", "onResume() or onStop()", "onStart() or onDestroy()", "onRestart() or onDestroy()"],
        correct: 1
      },
      {
        q: "When is `onStop()` invoked?",
        options: ["When the app is first launched", "When the activity starts interacting with the user", "When a configuration change occurs", "When the activity is no longer visible to the user"],
        correct: 3
      },
      {
        q: "Which of the following can trigger `onDestroy()`?",
        options: ["The user scrolls the screen", "The activity becomes visible", "Device rotation or multi-window mode", "The activity starts interacting with the user"],
        correct: 2
      },
      {
        q: "When is `onRestart()` invoked and what does it always follow with?",
        options: ["When the app launches; always followed by onCreate()", "When the activity comes back after being stopped; always followed by onStart()", "When the activity is destroyed; always followed by onStop()", "When the system resumes another activity; always followed by onPause()"],
        correct: 1
      },
      {
        q: "An ___ is an asynchronous message that is used in an activity to request an action from another activity, or from some other app component.",
        options: ["Activity", "Fragment", "Intent", "Service"],
        correct: 2
      },
      {
        q: "The ___ is the activity that will receive the intent.",
        options: ["Main Activity", "Source Activity", "Target Activity", "Host Activity"],
        correct: 2
      },
      {
        q: "___ contains a reference to the data you want the receiving activity to operate on.",
        options: ["Intent flags", "Intent extras", "Intent category", "Intent data/object"],
        correct: 3
      },
      {
        q: "___ carry information the receiving activity requires to accomplish the requested action (optional).",
        options: ["Intent flags", "Intent extras", "Intent data/object", "Target activity"],
        correct: 1
      },
      {
        q: "___ may instruct the Android system how to launch an Activity or how to treat it after it's launched (optional).",
        options: ["Intent extras", "Intent data/object", "Intent flags", "Explicit intent"],
        correct: 2
      },
      {
        q: "___ : The target of the intent (the class name of the activity) is already identified.",
        options: ["Implicit intent", "Intent flag", "Explicit intent", "Intent extra"],
        correct: 2
      },
      {
        q: "___ : The target of the intent is not yet identified but there is a general action to perform. It also includes an action, category, and data type.",
        options: ["Explicit intent", "Intent flag", "Intent extra", "Implicit intent"],
        correct: 3
      },
      {
        q: "The ___ attribute indicates that the main activity is the parent of the second activity. This enables a left-facing arrow that allows the user to navigate from the current activity to its parent activity.",
        options: ["intentFlags", "parentActivityName", "mainActivity", "targetActivity"],
        correct: 1
      },
      {
        q: "The ___ defines the structure for an app's user interface.",
        options: ["Activity", "Intent", "Layout", "Fragment"],
        correct: 2
      },
      {
        q: "___ (widget) draws something the user can see and interact with.",
        options: ["ViewGroup", "Layout", "Fragment", "View"],
        correct: 3
      },
      {
        q: "___ (layout) is an invisible container that defines the layout structure for View and other ViewGroup objects.",
        options: ["View", "Fragment", "ViewGroup", "Activity"],
        correct: 2
      },
      {
        q: "___ : The presentation of the app can be separated from the code that controls its behavior.",
        options: ["Instantiate layout elements at runtime", "Declare UI elements in XML", "Declare UI elements at runtime", "Instantiate layout elements in XML"],
        correct: 1
      },
      {
        q: "___ : The View and ViewGroup objects can be created and their properties can be manipulated programmatically.",
        options: ["Declare UI elements in XML", "Declare UI elements at runtime", "Instantiate layout elements at runtime", "Instantiate layout elements in XML"],
        correct: 2
      },
      {
        q: "___ is an interface to global information about an application environment.",
        options: ["Activity", "Intent", "Layout", "Context"],
        correct: 3
      },
      {
        q: "___ sets the size of the view to the dimensions required by its content.",
        options: ["match_parent", "fill_parent", "wrap_content", "set_content"],
        correct: 2
      },
      {
        q: "___ sets the view to be as big as its parent view group will allow.",
        options: ["wrap_content", "fill_parent", "match_parent", "set_parent"],
        correct: 2
      },
      {
        q: "___ creates large and complex layouts with a flat view hierarchy (no nested view groups).",
        options: ["Linear Layout", "Relative Layout", "Frame Layout", "Constraint Layout"],
        correct: 3
      },
      {
        q: "___ organizes its child view elements into a single horizontal or vertical row.",
        options: ["Constraint Layout", "Linear Layout", "Grid Layout", "Table Layout"],
        correct: 1
      },
      {
        q: "___ is used to specify the location of child objects relative to each other or to the parent.",
        options: ["Linear Layout", "Frame Layout", "Relative Layout", "Grid Layout"],
        correct: 2
      },
      {
        q: "___ is used for displaying web pages.",
        options: ["Frame Layout", "Table Layout", "Grid Layout", "WebView"],
        correct: 3
      },
      {
        q: "___ is designed to block out an area on the screen to display a single item.",
        options: ["Frame Layout", "Table Layout", "Linear Layout", "WebView"],
        correct: 0
      },
      {
        q: "___ arranges its child objects into rows and columns.",
        options: ["Grid Layout", "Frame Layout", "Table Layout", "Relative Layout"],
        correct: 2
      },
      {
        q: "___ arranges its child objects in a rectangular grid that can be scrolled.",
        options: ["Table Layout", "Grid Layout", "Frame Layout", "Linear Layout"],
        correct: 1
      },
      {
        q: "A ___ is a message that Android displays outside the app's UI to provide the user with reminders, communication from other people, or other timely information from the app.",
        options: ["Toast", "Dialog", "Notification", "Snackbar"],
        correct: 2
      },
      {
        q: "The ___ allows to view more details and take actions with the notification.",
        options: ["App bar", "Notification drawer", "Menu", "Dialog"],
        correct: 1
      },
      {
        q: "The ___ provides a visual structure and interactive elements that are familiar to users.",
        options: ["Notification drawer", "Toast", "App bar/action bar", "Snackbar"],
        correct: 2
      },
      {
        q: "A ___ provides simple feedback about an operation in a small popup.",
        options: ["Dialog", "Snackbar", "Notification", "Toast"],
        correct: 3
      },
      {
        q: "A ___ provides a quick pop-up message to the user.",
        options: ["Toast", "Menu", "Snackbar", "Dialog"],
        correct: 2
      },
      {
        q: "A ___ is a small window that prompts the user to make a decision or enter additional information. It is not designed to fill the screen.",
        options: ["Snackbar", "Toast", "Dialog", "Notification"],
        correct: 2
      },
      {
        q: "A ___ is used to present user actions and other options in the app's activities.",
        options: ["Dialog", "Menu", "Toast", "Snackbar"],
        correct: 1
      }
    ]
  }
];
