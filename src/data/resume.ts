const asu = 'Arizona State University';
const iiit = 'IIIT Delhi';

export const experience = [
  {
    role: 'Cybersecurity Analyst',
    org: asu,
    dates: 'Jul 2026 – Present',
    detail: 'I built a federated security information and event management (SIEM) prototype that supports computations on encrypted logs.',
  },
  {
    role: 'Graduate Student Research Assistant',
    org: asu,
    dates: 'Jan 2025 – Jun 2026',
    detail: 'I built 20+ Android apps for our comparison with OpenHarmony. I also developed a tool that uses AI agents to analyze SIEM data.',
  },
  {
    role: 'Cybersecurity Consultant',
    org: 'Adden AI',
    dates: 'Jun – Aug 2024',
    detail: 'I reviewed 50,000+ lines of Python and recommended fixes for three authentication flaws and two business logic flaws.',
  },
  {
    role: 'Undergraduate Researcher',
    org: iiit,
    dates: 'Dec 2021 – Apr 2024',
    detail: 'I built a testbed of 10+ physical Android devices and studied how 20+ malware samples concealed their behavior.',
    extra: 'I trained a machine learning model to detect previously unseen Android malware.',
  },
];

export const education = [
  {
    degree: 'Master’s in Computer Science',
    focus: 'Cybersecurity',
    org: asu,
    date: 'May 2026',
    gpa: '3.97/4.00',
  },
  {
    degree: 'Bachelor’s in Electronics and Communication Engineering',
    org: 'Indraprastha Institute of Information Technology, Delhi (IIIT Delhi)',
    date: 'Jul 2024',
    gpa: '8.45/10.00',
  },
];

export const teaching = [
  {
    role: 'CSE 543 · Information and Assurance Systems',
    org: asu,
    dates: 'Oct – Dec 2026',
    detail: 'I supported 49 students with assignments in binary and web security, computer forensics, and cryptography.',
  },
  {
    role: 'CSE 545 · Network and Systems Security',
    org: iiit,
    dates: 'Aug – Dec 2023',
    detail: 'I helped 12 students develop Linux kernel modules and configure the PF firewall on FreeBSD.',
  },
];

export const skills = [
  ['Programming', 'Python, C, C++, Bash, Java, JavaScript, x86 and ARM assembly'],
  ['Analysis', 'Ghidra, GDB, WinDbg, JADX, apktool, Wireshark, Burp Suite'],
  ['Systems', 'Linux, FreeBSD, Windows, macOS, TCP/IP, IDS/IPS, DPDK'],
  ['Infrastructure', 'AWS, Azure, Docker, Git'],
];

export const awards = [
  ['Recognition', 'I earned CompTIA Security+ and reached the Pro Hacker rank on Hack The Box.'],
  ['Capture the flag', 'In 2022, I placed first at Aurora CTF, second in India at Wreck CTF, and fourth in India at CSAW CTF.'],
];

export const service = [
  {
    role: 'Founder and Chapter Leader',
    org: 'OWASP IIIT Delhi Student Chapter',
    dates: 'Apr 2022 – Jan 2024',
    detail: 'I founded the chapter and led about 50 members. We organized conferences with DEF CON Delhi and other local security communities.',
  },
  {
    role: 'Club Coordinator',
    org: 'D4rkc0de, IIIT Delhi',
    dates: 'Oct 2021 – Oct 2023',
    detail: 'I led a team of 20 in organizing cybersecurity awareness events and capture-the-flag competitions.',
  },
];
