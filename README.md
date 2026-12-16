<p align="center"> <img src="static/logo.webp" width="128" height="128" alt="Aryan Brite website logo">
</p>
<h1 align="center">piko.im</h1>

<p align="center"> We’re building a game-like way to learn DSA. You solve problems, earn XP, level up, particiapte in contests, join teams, meet with Piko community and unlock new topics as you go.


---


<p align="center">
  <img src="https://img.shields.io/badge/Version-bita-orange?style=for-the-badge&labelColor=222222" alt="Version">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge&labelColor=222222" alt="License">
  <img src="https://img.shields.io/badge/Open%20Source-Yes-blue?style=for-the-badge&labelColor=222222" alt="Open Source">
  <img src="https://img.shields.io/badge/Built%20With-Flask-ffd519?style=for-the-badge&labelColor=222222" alt="Built With Flask">
  <img src="https://img.shields.io/badge/Hack%20Club-❤-ec3750?style=for-the-badge&labelColor=222222" alt="Hack Club">
  <img src="https://img.shields.io/badge/Made%20with-❤-red?style=for-the-badge&labelColor=222222" alt="Made with Love">
</p>


</p>
<p align="center">
  <img src="https://user-cdn.hackclub-assets.com/01a27e98-ac99-796a-8c41-ea7d1c324f03/pixel-all-six.png" width="100%" />
</p>

## Screenshot
![piko-ss-collage](https://user-cdn.hackclub-assets.com/01a12e21-ae54-7ec2-a671-c44b5fc3a63b/1-piko-all-five-readme-collage.png)

## Why we made this project

there are already a lot of DSA platform but we computer science students still learn DSA the ols bookish way. We gave a reason to the potential developers to enjoy this amazing process of learning DSA.

This project also helped us understand how good python is for making backend and complex systems. for ex we implemented our own server side python interpretor :3

## Tech Stack
- Flask
- Jinja
- HTMX
- AOS
- NeonDB
- Hack Club, Google, Github and Discord OAuth
- Resend Emails
- Razorpay Payment gateway
- Openai v2 LLM compatable API (<a target="_blank" href="https://ai.hackclub.com">Hack Club AI</a>)
- AWS EC2
- Vanilla CSS and JS

## Notes of this week
- Worked on the payments page. Added Data-AOS to the payments page with a very cool animation.
- Added a new page called " tell your boss about piko.im " in the payments page.
- added a email copy paste system and a direct gmail redirect
- worked on the landing page a bit.
- fixed landing page delays. add/removed/changed the animartions of elements
- added a new css terminal on the last of the landing page

## About Piko API and Piko OAuth
Along with Piko we are side developing the Piko CLI, a minimal version of Piko in your computer terminal, you can do most of the things on Piko CLI that you do on Piko but with less constraints and less graphics in the terminal. You can checkout Piko CLI and CLI docs <a href="https://github.com/Atom-thirdspace/piko.im/tree/main/cli">here</a>.


## Running Locally

1) Clone the repository:

```sh
 git clone https://github.com/Atom-thirdspace/piko.im 
```

2) Set the environment variables according to .env.example

3) 
```sh
pip install -r requirements.txt
python app.py or Flask run #depends on your OS
```
4) Once the server is up, go tp 127.0.0.1:5000


## For Razorpay Setup
<p>Payments use Razorpay Standard Checkout. Put your dashboard keys in `.env` as `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` (test keys start with `rzp_test_`). Orders are created server-side and a payment only grants Pro after its signature is verified server-side.</p>

---

Made with love, bad decisions, and way too much free time.

© 2026 [Business Source License 1.1](LICENSE) - Aryan Brite & Pranjal
