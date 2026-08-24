# 🔐 Diffie-Hellman Key Exchange Simulator

An interactive web-based simulator that visually demonstrates how two parties can establish a shared secret key over an insecure channel without directly transmitting the secret.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)
![Cryptography](https://img.shields.io/badge/Topic-Cryptography-0284c7?style=for-the-badge)
![Educational Project](https://img.shields.io/badge/Type-Educational%20Project-10b981?style=for-the-badge)

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [What is Diffie-Hellman?](#-what-is-diffie-hellman)
- [Why is it Needed?](#-why-is-it-needed)
- [How the Simulator Works](#️-how-the-simulator-works)
- [Example Used in the Website](#-example-used-in-the-website)
- [How to Use the Website](#️-how-to-use-the-website)
- [What the User Can Learn From This Website](#-what-the-user-can-learn-from-this-website)
- [Mathematical Formulas](#-mathematical-formulas)
- [Important Security Concept](#-important-security-concept)
- [Key Features](#-key-features)
- [Technologies Used](#️-technologies-used)
- [Project Structure](#-project-structure)
- [Running the Project Locally](#-running-the-project-locally)
- [GitHub Pages Deployment](#-github-pages-deployment)
- [Learning Outcome](#-learning-outcome)
- [Limitations](#️-limitations)
- [Author](#-author)

---

## 🧠 About the Project

Welcome to the **Diffie-Hellman Key Exchange Simulator**!

When two people want to send private messages to each other over the internet, they need to encrypt their messages using a secret key. But how can they agree on a secret key if anyone listening to their connection can see everything they send?

This website was created to answer that exact question. It is an **interactive educational simulator** designed to help students, beginners, and cybersecurity enthusiasts visually explore the **Diffie-Hellman Key Exchange algorithm** step-by-step.

Instead of reading abstract mathematical formulas or looking at static charts, users can enter their own numbers, watch the values travel across an insecure channel, and see the mathematics calculate the shared secret in real-time.

---

## 🔐 What is Diffie-Hellman?

The **Diffie-Hellman Key Exchange** (published in 1976 by Whitfield Diffie and Martin Hellman) is a fundamental cryptographic protocol. It allows two people—traditionally named **Alice** and **Bob**—to establish a shared secret key over a public network, even if an eavesdropper is watching every message they send.

### 🎨 A Simple Analogy: Mixing Paint Colors

Imagine Alice and Bob want to agree on a secret color:
1. **Public Base Color:** Alice and Bob agree openly on a public color (e.g., *Yellow*). Everyone knows this color.
2. **Secret Private Colors:** Alice secretly chooses *Orange*, and Bob secretly chooses *Teal*. Neither tells anyone their secret color.
3. **Public Mix:** Alice mixes Yellow + Orange and sends the mixture to Bob. Bob mixes Yellow + Teal and sends the mixture to Alice. Anyone watching can see the mixtures, but it is extremely difficult to unmix them to find the original secret colors.
4. **Final Shared Secret:** 
   - Alice adds her secret *Orange* to Bob's mixture.
   - Bob adds his secret *Teal* to Alice's mixture.
   - Both arrive at the **exact same final secret color**, which an eavesdropper cannot recreate without knowing the secret colors!

In mathematics, instead of mixing paint, Diffie-Hellman uses **modular arithmetic** (clock math) and powers.

### 📊 Visual Protocol Diagram

```text
       ALICE                                                    BOB
  [Private Key a] 🔒                                      [Private Key b] 🔒
         │                                                       │
         │ (1. Agree on Public Parameters: p, g)                 │
         │<=====================================================>│
         │                                                       │
         │ (2. Compute Public Key: A = g^a mod p)                │
         │ (2. Compute Public Key: B = g^b mod p)                │
         │                                                       │
         │ ─── Transmit Public Key A ──────────────────────────> │
         │ <── Transmit Public Key B ─────────────────────────── │
         │                                                       │
         │ (3. Compute Secret: K = B^a mod p)                    │
         │ (3. Compute Secret: K = A^b mod p)                    │
         ▼                                                       ▼
  [Shared Secret K] 🔑                                    [Shared Secret K] 🔑
         │                                                       │
         └─────────────────── Both Secrets Match! ───────────────┘
```

### Core Concepts

- **Public Parameters ($p, g$):** A prime number ($p$) and a generator base ($g$) that everyone knows.
- **Private Keys ($a, b$):** Secret integers picked by Alice and Bob that never leave their devices.
- **Public Keys ($A, B$):** Values computed mathematically and sent across the open network.
- **Shared Secret ($K$):** The resulting secret key that both parties compute independently.

---

## ❓ Why is it Needed?

Before the invention of public-key cryptography, if Alice wanted to talk securely with Bob, they had to meet physically in person beforehand to agree on a secret password or key. 

If Alice simply sent a message over the internet saying:
```text
"Hey Bob, let's use the secret key 12345 to encrypt our messages."
```
An attacker listening to the network would intercept `12345` and could easily read all future encrypted communications.

**Diffie-Hellman solves this problem completely:**
- Alice and Bob never send the secret key across the network.
- They only send mathematically scrambled public values.
- **Private keys are never transmitted.**

---

## ⚙️ How the Simulator Works

The simulator guides the user through three simple, logical steps:

```text
01 — Public Parameters  ──>  02 — Private Keys & Exchange  ──>  03 — Shared Secret
```

### Step 1 — Public Parameters
Users select or customize the public parameters:
- **Prime Number ($p$):** The mathematical modulus (Default: `23`). The simulator includes a built-in primality test.
- **Generator Base ($g$):** The base value for exponentiation (Default: `5`).
- *These numbers are completely public and known to everyone.*

### Step 2 — Private Keys & Public Key Generation
- Alice enters her secret private key ($a = 6$).
- Bob enters his secret private key ($b = 15$).
- Clicking **"Generate Public Keys"** computes:
  - Alice's Public Key: $A = g^a \bmod p = 5^6 \bmod 23 = 8$
  - Bob's Public Key: $B = g^b \bmod p = 5^{15} \bmod 23 = 19$
- An animated communication bridge shows public keys $A$ and $B$ traveling across the network while private keys $a$ and $b$ stay safely inside the local vaults.

### Step 3 — Shared Secret Establishment
- Alice takes Bob's public key ($B = 19$) and raises it to her private key ($a = 6$) modulo $p$.
- Bob takes Alice's public key ($A = 8$) and raises it to his private key ($b = 15$) modulo $p$.
- Clicking **"Generate Shared Secret"** produces the final secret:
  - Alice calculates: $K = 19^6 \bmod 23 = 2$
  - Bob calculates: $K = 8^{15} \bmod 23 = 2$
- The simulator verifies that both secrets match and displays a glowing success card.

---

## 🧮 Example Used in the Website

Here is the exact default example step-by-step:

### 1. Public Parameters
- **Prime Modulus ($p$):** `23`
- **Generator Base ($g$):** `5`

### 2. Alice's Calculations
- **Private Key ($a$):** `6` *(kept secret)*
- **Public Key Calculation ($A$):**
  $$A = g^a \bmod p$$
  $$A = 5^6 \bmod 23$$
  $$A = 15625 \bmod 23 = \mathbf{8}$$

### 3. Bob's Calculations
- **Private Key ($b$):** `15` *(kept secret)*
- **Public Key Calculation ($B$):**
  $$B = g^b \bmod p$$
  $$B = 5^{15} \bmod 23$$
  $$B = 30517578125 \bmod 23 = \mathbf{19}$$

### 4. Key Exchange over the Network
- Alice sends $A = 8$ to Bob.
- Bob sends $B = 19$ to Alice.
- *Anyone listening on the network only knows $p=23$, $g=5$, $A=8$, and $B=19$.*

### 5. Calculating the Shared Secret
- **Alice calculates:**
  $$K_{\text{Alice}} = B^a \bmod p = 19^6 \bmod 23 = 47045881 \bmod 23 = \mathbf{2}$$
- **Bob calculates:**
  $$K_{\text{Bob}} = A^b \bmod p = 8^{15} \bmod 23 = 35184372088832 \bmod 23 = \mathbf{2}$$

### 6. Final Result
$$\text{Alice's Secret} = 2 \quad \text{and} \quad \text{Bob's Secret} = 2$$
$$\mathbf{\checkmark \text{ Shared Secret Established } (K = 2)}$$

### 💡 Why do they match?
Because of the laws of exponents in modular arithmetic:
$$K = (g^b)^a \equiv (g^a)^b \equiv g^{ab} \pmod p$$
Both parties end up computing $5^{6 \times 15} \bmod 23 = 5^{90} \bmod 23 = 2$, without ever telling each other their private numbers!

---

## 🖥️ How to Use the Website

Follow these steps to run a demonstration:

1. **Open the Simulator:** Double-click `index.html` in any web browser.
2. **Review Step 1 (Public Parameters):** Notice the default prime $p = 23$ and generator $g = 5$. Click **"Continue to Step 02"**.
3. **Set Private Keys (Step 2):** Notice Alice's private key ($a = 6$) and Bob's private key ($b = 15$).
4. **Generate Public Keys:** Click **"Generate Public Keys"**. The simulator calculates $A = 8$ and $B = 19$.
5. **Observe the Key Exchange:** Look at the Alice ↔ Bob communication diagram showing the public keys traveling across the public channel.
6. **Proceed to Step 3:** Click **"Proceed to Step 03: Shared Secret"**.
7. **Generate the Shared Secret:** Click **"Generate Shared Secret"**.
8. **Check the Match:** The simulator displays the **"✓ SHARED SECRET ESTABLISHED"** banner with $K = 2$.
9. **Experiment:** Try changing the numbers or use the **"Try Another Example"** dropdown to test larger primes!

---

## 🎯 What the User Can Learn From This Website

By interacting with this simulator, users can intuitively understand:
- The fundamental difference between **public parameters**, **private keys**, and **public keys**.
- How modular exponentiation enables secure key exchange.
- Why an eavesdropper cannot easily deduce the shared secret even if they see all public transmissions.
- How mathematics allows two computers to communicate securely without pre-shared passwords.

---

## 🧮 Mathematical Formulas

| Purpose | Mathematical Formula | Meaning / Explanation |
| :--- | :--- | :--- |
| **Alice Public Key** | $A = g^a \bmod p$ | Alice raises base $g$ to her secret power $a$ modulo $p$. |
| **Bob Public Key** | $B = g^b \bmod p$ | Bob raises base $g$ to his secret power $b$ modulo $p$. |
| **Alice Shared Secret** | $K = B^a \bmod p$ | Alice raises Bob's public key $B$ to her secret power $a$. |
| **Bob Shared Secret** | $K = A^b \bmod p$ | Bob raises Alice's public key $A$ to his secret power $b$. |
| **Mathematical Identity** | $(g^b)^a \equiv (g^a)^b \equiv g^{ab} \pmod p$ | Commutative property ensuring both secrets are identical. |

---

## 🔒 Important Security Concept

### 🌐 What is Public? (Visible to everyone)
- Prime number modulus ($p$)
- Generator base ($g$)
- Alice's public key ($A$)
- Bob's public key ($B$)

### 🔐 What is Private? (Never shared)
- Alice's private key ($a$)
- Bob's private key ($b$)
- The final shared secret ($K$)

> 💡 **Key Takeaway:** An attacker observing the channel knows $p, g, A,$ and $B$. To find the secret, the attacker would need to calculate $a$ from $A = g^a \bmod p$. In mathematics, this is known as the **Discrete Logarithm Problem**, which is computationally infeasible to solve when $p$ is a large prime (e.g., 2048 bits long).

---

## ✨ Key Features

- 🔐 **Interactive Simulation:** Fully interactive 3-step visualization.
- 👩‍💻 **Alice & Bob Communication Diagram:** Clear visual breakdown of local vaults vs. transmitted public packets.
- 🧮 **Real-Time Modular Math:** Fast binary modular exponentiation with arbitrary precision using JavaScript `BigInt`.
- 3️⃣ **3-Line Step-by-Step Cards:** Clear formula, substitution, and result lines for easy educational understanding.
- 📊 **Visual Flowchart Tracker:** Live protocol progress indicators.
- 🎓 **Presentation Mode:** Convenient demo reference bar with a "Load Demo Values" button for live presentations.
- 🎲 **Random Safe Parameter Generator:** Automatically generates valid primes, generators, and private keys.
- ⚠️ **Zero-Alert Inline Error Handling:** Friendly inline messages for non-primes, empty fields, negative numbers, or invalid inputs.
- 🔄 **Reset Functionality:** Restores default demo parameters with one click.
- 📱 **Fully Responsive:** Beautiful glassmorphic design on desktop, tablet, and mobile devices.
- 🚀 **100% Offline Compatible:** Pure static website with zero external dependencies.

---

## 🛠️ Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic structure, input controls, and accessible layout |
| **CSS3** | Modern dark glassmorphic cybersecurity styling, animations, and responsive flex/grid layouts |
| **Vanilla JavaScript** | Binary modular exponentiation logic, primality checking, DOM updates, and reactive flow |
| **GitHub Pages** | Free static web hosting with zero build steps |

*Note: No frameworks, external libraries, npm packages, or backends were used.*

---

## 📁 Project Structure

```text
Diffie-Hellman-Simulator/
│
├── index.html        # Semantic HTML5 layout with flowchart, cards & diagram
├── style.css         # Modern dark theme, glassmorphism & responsive CSS3 styling
├── script.js         # Modular exponentiation, validation & simulation logic
└── README.md         # Comprehensive project documentation
```

---

## 🚀 Running the Project Locally

No installation, build tools, or servers are needed.

### Quick Start
1. Download or clone this repository:
   ```bash
   git clone https://github.com/aryarewatkar2405-crypto/diffie-hellman-key-exchange-simulator.git
   ```
2. Open the project folder:
   ```bash
   cd diffie-hellman-key-exchange-simulator
   ```
3. Open `index.html` in any modern web browser (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari).

---

## 🌐 GitHub Pages Deployment

To host this project for free on GitHub Pages:

1. Create a new public repository on GitHub.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository.
3. In your GitHub repository, click on **Settings**.
4. In the left sidebar, navigate to **Pages**.
5. Under **Build and deployment** > **Branch**, select `main` (or `master`) and the `/ (root)` folder.
6. Click **Save**.
7. GitHub will deploy the site and provide a live URL within a few minutes.

---

## 📚 Learning Outcome

This project serves as a practical academic demonstration of:
- **Foundational Cryptography:** Symmetric key establishment over asymmetric public channels.
- **Number Theory in Computing:** Practical applications of prime numbers, primitive roots, and modular arithmetic.
- **Frontend Web Development:** State management, DOM manipulation, responsive UI/UX design, and accessible styling using vanilla web technologies.
- **Algorithm Visualization:** Transforming mathematical concepts into engaging, intuitive user interfaces.

---

## ⚠️ Limitations

> [!NOTE]
> This project is strictly an **educational simulator** designed for learning and demonstration. It uses small numbers (e.g., $p = 23$) so users can easily follow the calculations by hand.
>
> In real-world cryptographic applications (such as TLS/HTTPS and SSH), prime numbers must be at least **2048 to 4096 bits long** to prevent modern computers from calculating the private keys.

---

## 👩‍💻 Author

### **Arya Rewatkar**
*Created as an educational Cryptography project.*
