
:root {
  font-family: Arial, Helvetica, sans-serif;
  color: #ededed;
  background: #111;
  color-scheme: dark;
  font-synthesis: none;

  --background: #111;
  --card: #1b1b1b;
  --hover: #262626;
  --text: #ededed;
  --muted: #999;
  --border: #444;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  background: var(--background);
}

button,
input {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: default;
}

button:focus-visible,
input:focus-visible,
a:focus-visible,
.rank-card:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 4px;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

h1 {
  font-size: clamp(36px, 6vw, 62px);
  letter-spacing: -2.5px;
  line-height: 1.05;
  margin-bottom: 16px;
}

h2 {
  font-size: 28px;
  letter-spacing: -1px;
  margin-bottom: 12px;
}

h3 {
  font-size: 20px;
  margin-bottom: 10px;
}

p {
  line-height: 1.6;
}

.site {
  max-width: 1160px;
  min-height: 100dvh;
  margin: auto;
  padding: 0 35px;
  display: flex;
  flex-direction: column;
}

.header {
  min-height: 74px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
  gap: 20px;
}

.logo {
  background: none;
  border: none;
  padding: 0;
  font-size: 32px;
  font-weight: 900;
  letter-spacing: -2px;
}

.logo span {
  color: #999;
}

nav {
  display: flex;
  align-items: center;
  gap: 25px;
}

.text-button,
.back {
  background: none;
  border: none;
  padding: 8px 0;
  font-size: 13px;
}

.text-button:hover,
.back:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.languages {
  display: flex;
  border: 1px solid var(--border);
}

.languages button {
  background: transparent;
  border: none;
  padding: 8px 12px;
  font-size: 12px;
  font-weight: bold;
}

.languages button.selected {
  background: #eee;
  color: #111;
}

main {
  flex: 1;
}

.eyebrow {
  display: block;
  font-family: monospace;
  font-size: 11px;
  letter-spacing: 1px;
  font-weight: bold;
  color: var(--muted);
  margin-bottom: 13px;
}

.primary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  width: 100%;
  border: 1px solid #eee;
  border-radius: 0;
  background: #eee;
  color: #111;
  padding: 16px 19px;
  font-size: 14px;
  font-weight: bold;
  margin-top: 22px;
  transition: background 120ms, transform 120ms;
}

.primary:hover {
  background: #ccc;
  border-color: #ccc;
}

.primary:active {
  transform: translateY(2px);
}

.primary:disabled {
  opacity: 0.4;
}

.primary span {
  font-size: 21px;
}

.muted,
.hint {
  font-size: 13px;
  color: var(--muted);
}

.enter {
  animation: appear 180ms ease-out;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.welcome {
  display: grid;
  grid-template-columns: 300px 1fr;
  align-items: center;
  gap: 55px;
  max-width: 800px;
  margin: 70px auto;
}

.welcome-art {
  border: 1px solid var(--border);
  overflow: hidden;
}

.welcome-content p {
  color: var(--muted);
}

.welcome label {
  display: block;
  font-size: 14px;
  font-weight: bold;
  margin: 25px 0 10px;
}

.welcome input {
  width: 100%;
  background: var(--card);
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: 0;
  font-size: 17px;
}

.welcome input::placeholder {
  color: #888;
}

.home {
  max-width: 980px;
  margin: 40px auto 55px;
}

.home-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
}

.home-heading h1 {
  font-size: clamp(36px, 5vw, 53px);
  letter-spacing: -2px;
  overflow-wrap: anywhere;
}

.home-heading .eyebrow {
  display: none;
}

.home-heading p {
  font-size: 15px;
  color: var(--muted);
  margin-bottom: 20px;
}

.home-heading .text-button {
  flex-shrink: 0;
  color: var(--muted);
}

.home-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  padding: 16px 0;
  margin-bottom: 25px;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.home-stats > div {
  display: flex;
  align-items: baseline;
  gap: 9px;
}

.home-stats strong {
  font-size: 23px;
  letter-spacing: -0.7px;
  font-variant-numeric: tabular-nums;
}

.home-stats small {
  font-size: 14px;
  font-weight: normal;
  color: var(--muted);
}

.home-stats span {
  font-size: 12px;
  color: var(--muted);
}

.endless-card {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  overflow: hidden;
  gap: 20px;
  padding: 30px 35px;
  background: var(--card);
  border: 1px solid var(--border);
}

.endless-card > div:first-child {
  z-index: 1;
}

.endless-card h2 {
  font-size: clamp(42px, 6vw, 62px);
  letter-spacing: -3px;
  line-height: 1;
  margin-bottom: 15px;
}

.endless-card p {
  font-size: 14px;
  color: var(--muted);
  max-width: 420px;
}

.endless-card .primary {
  width: 205px;
}

.infinity {
  font-family: Georgia, serif;
  font-size: clamp(130px, 20vw, 230px);
  font-weight: normal;
  line-height: 0.9;
  color: #eee;
  padding: 0 25px;
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin: 35px 0 18px;
}

.section-heading h1,
.section-heading h2 {
  margin-bottom: 0;
}

.section-heading h2 {
  font-size: 25px;
}

.section-heading > span {
  display: none;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.category-card {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-width: 0;
  min-height: 220px;
  text-align: left;
  background: var(--card);
  padding: 22px;
  border: 1px solid #555;
  border-radius: 0;
  box-shadow: 0 4px 0 #080808;
  transition: transform 140ms, background 140ms;
}

.category-card:hover {
  background: var(--hover);
  border-color: #aaa;
  transform: translateY(-3px);
}

.category-card:active {
  transform: translateY(2px);
}

.category-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 17px;
  font-family: monospace;
  font-size: 12px;
  color: var(--muted);
}

.category-symbol {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  font-size: 29px;
  line-height: 1;
  font-weight: bold;
  color: #eee;
  border: 1px solid var(--border);
}

.category-card h3 {
  font-size: 23px;
  letter-spacing: -0.8px;
  margin-bottom: 8px;
}

.category-card p {
  font-size: 13px;
  color: var(--muted);
  margin-bottom: 22px;
  flex: 1;
}

.mini-progress,
.rocket-progress {
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: 3px;
}

.mini-progress span {
  height: 6px;
  background: #383838;
}

.mini-progress span.filled {
  background: #eee;
}

.category-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 13px;
  font-family: monospace;
  font-size: 12px;
}

.category-bottom span:last-child {
  font-size: 21px;
}

.online {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 25px;
  padding-top: 23px;
  margin-top: 37px;
  border-top: 1px solid var(--border);
}

.online h3 {
  font-size: 16px;
  margin-bottom: 5px;
}

.online p {
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 0;
}

.online a {
  font-size: 13px;
  color: var(--text);
  text-underline-offset: 4px;
  overflow-wrap: anywhere;
}

.levels {
  max-width: 940px;
  margin: 30px auto 60px;
}

.levels .section-heading {
  margin: 23px 0 28px;
}

.levels h1 {
  font-size: clamp(35px, 5vw, 53px);
}

.mission-layout {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 25px;
  align-items: start;
}

.level-panel {
  background: var(--card);
  border: 1px solid var(--border);
  padding: 25px;
}

.level-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 9px;
  margin: 25px 0;
}

.level-button {
  aspect-ratio: 0.85;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  padding: 8px 3px;
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: 0;
  transition: transform 120ms;
}

.level-button strong {
  font-size: 25px;
  letter-spacing: -1px;
}

.level-button span {
  font-size: 18px;
}

.level-button small {
  font-size: 10px;
}

.level-button.current {
  background: #eee;
  color: #111;
  border-color: #eee;
}

.level-button.done {
  background: #333;
  color: #eee;
  border-color: #888;
}

.level-button:disabled {
  opacity: 0.3;
}

.level-button:not(:disabled):hover {
  transform: translateY(-3px);
}

.rocket-panel {
  background: var(--card);
  padding: 20px;
  border: 1px solid var(--border);
}

.rocket-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-family: monospace;
  font-size: 11px;
  letter-spacing: 1px;
  margin-bottom: 12px;
}

.rocket-heading strong {
  font-size: 23px;
  letter-spacing: -1px;
}

.rocket-panel p {
  text-align: center;
  font-size: 13px;
  color: var(--muted);
  margin: 14px 0 0;
}

.rocket-scene {
  position: relative;
  background: #181818;
  overflow: hidden;
}

.rocket-scene svg {
  display: block;
  width: 100%;
  max-height: 400px;
  filter: grayscale(100%);
}

.rocket-progress {
  padding: 14px 20px 20px;
  gap: 5px;
}

.rocket-progress span {
  height: 6px;
  background: #444;
}

.rocket-progress span.filled {
  background: #eee;
}

.astronaut {
  transform-box: fill-box;
  transform-origin: center bottom;
  animation: astronaut 4s ease-in-out infinite;
}

@keyframes astronaut {
  0%, 60%, 100% {
    transform: translateY(0);
  }

  72% {
    transform: translateY(-12px) rotate(4deg);
  }

  85% {
    transform: translateY(0);
  }

  92% {
    transform: translateY(-4px);
  }
}

.star {
  animation: twinkle 4s ease-in-out infinite;
}

@keyframes twinkle {
  0%, 100% {
    opacity: 0.4;
  }

  50% {
    opacity: 1;
  }
}

.new-part {
  animation: install 700ms ease-out both;
}

@keyframes install {
  from {
    opacity: 0;
    transform: translateY(-40px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.launching .rocket-body {
  animation: lift-off 4s ease-in forwards;
}

@keyframes lift-off {
  0% {
    transform: translateY(0);
  }

  5% {
    transform: translate(2px, -1px);
  }

  10% {
    transform: translate(-2px, -2px);
  }

  15% {
    transform: translateY(-5px);
  }

  100% {
    transform: translateY(-480px);
  }
}

.flame {
  transform-origin: 160px 324px;
  animation: flame 100ms linear infinite alternate;
}

@keyframes flame {
  from {
    transform: scaleY(0.8);
  }

  to {
    transform: scaleY(1.15);
  }
}

.smoke {
  transform-box: fill-box;
  transform-origin: center;
  animation: smoke 2.5s ease-out both;
}

@keyframes smoke {
  0% {
    opacity: 0;
    transform: scale(0.2);
  }

  20% {
    opacity: 0.75;
  }

  100% {
    opacity: 0;
    transform: translateY(30px) scale(3);
  }
}

.game,
.result {
  width: 100%;
  max-width: 600px;
  margin: 30px auto 55px;
}

.game-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 18px;
}

.game-top > span {
  font-size: 12px;
  color: var(--muted);
  text-align: right;
}

.game-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 15px 0;
}

.game-stats > div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 0 18px;
}

.game-stats > div:first-child {
  padding-left: 0;
}

.game-stats > div:last-child {
  padding-right: 0;
}

.game-stats > div + div {
  border-left: 1px solid var(--border);
}

.game-stats span {
  font-size: 10px;
  letter-spacing: 0.5px;
  color: var(--muted);
}

.game-stats strong {
  font-size: 24px;
  font-variant-numeric: tabular-nums;
}

.game-stats small {
  font-size: 12px;
  color: var(--muted);
}

.phase {
  font-family: monospace;
  font-size: 12px;
  color: var(--muted);
  margin: 12px 0;
}

.timer {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 24px 0;
}

.timer strong {
  font-family: monospace;
  font-size: 21px;
  min-width: 43px;
}

.timer-track {
  flex: 1;
  height: 6px;
  background: #333;
}

.timer-track > div {
  height: 100%;
  background: #eee;
  transition: width 180ms linear;
}

.timer.urgent strong {
  animation: blink 500ms alternate infinite;
}

@keyframes blink {
  from {
    opacity: 0.4;
  }

  to {
    opacity: 1;
  }
}

.question-title {
  font-size: clamp(28px, 5vw, 42px);
  letter-spacing: -1.5px;
  line-height: 1.12;
  margin: 28px 0 12px;
}

.direction {
  font-size: 13px;
  color: var(--muted);
  margin-bottom: 22px;
}

.rank-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.rank-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 73px;
  width: 100%;
  padding: 15px;
  border: 1px solid #555;
  border-radius: 0;
  background: var(--card);
  user-select: none;
  touch-action: none;
  cursor: grab;
}

.rank-card:hover {
  background: var(--hover);
  border-color: #999;
}

.rank-card.dragging {
  z-index: 20;
  background: #363636;
  border-color: #eee;
  box-shadow: 4px 5px 0 #080808;
  cursor: grabbing;
}

.rank-card strong {
  flex: 1;
  font-size: 16px;
  line-height: 1.4;
}

.position {
  font-family: monospace;
  font-size: 12px;
  color: var(--muted);
  min-width: 24px;
}

.grip {
  font-size: 24px;
  color: #888;
}

.rank-card img {
  width: 62px;
  height: 42px;
  object-fit: cover;
  border: 1px solid var(--border);
  pointer-events: none;
}

.submit {
  margin-top: 24px;
}

.hint {
  text-align: center;
  margin-top: 15px;
  font-size: 12px;
}

.feedback {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  border-top: 1px solid currentColor;
  border-bottom: 1px solid currentColor;
  padding: 17px 0;
  margin: 24px 0;
}

.feedback h2 {
  font-size: 28px;
  margin: 0 0 5px;
}

.feedback span {
  font-size: 13px;
}

.feedback > strong {
  font-family: monospace;
  font-size: 48px;
  letter-spacing: -3px;
}

.right {
  color: #fff;
}

.wrong {
  color: #999;
}

.answer > h3 {
  margin: 23px 0 15px;
}

.rank-card.solution {
  min-height: 90px;
  cursor: default;
  touch-action: auto;
  user-select: text;
}

.rank-card.solution:hover {
  background: var(--card);
  border-color: #555;
}

.solution-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  gap: 5px;
}

.solution-content span {
  font-size: 14px;
  color: #bbb;
}

.solution-content strong {
  font-family: monospace;
  font-size: clamp(23px, 4vw, 31px);
  letter-spacing: -1px;
  overflow-wrap: anywhere;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 15px;
  padding: 12px 0;
  font-size: 14px;
  border-bottom: 1px solid var(--border);
}

.detail-row b {
  font-family: monospace;
  font-size: 15px;
  text-align: right;
}

.your-order,
.point-details,
.comparison {
  margin-top: 25px;
}

.your-order h3,
.comparison h3 {
  font-size: 17px;
}

.result h1 {
  font-size: clamp(38px, 6vw, 58px);
}

.result > p {
  color: var(--muted);
}

.result-score {
  display: flex;
  align-items: baseline;
  gap: 15px;
  padding: 20px 0;
  border-bottom: 1px solid var(--border);
}

.result-score strong {
  font-size: clamp(70px, 12vw, 110px);
  line-height: 1;
  letter-spacing: -6px;
  overflow-wrap: anywhere;
}

.result-score span {
  font-size: 18px;
  color: var(--muted);
}

.result-rocket {
  max-width: 310px;
  margin: 25px auto;
  border: 1px solid var(--border);
  overflow: hidden;
}

.comparison {
  border-top: 1px solid var(--border);
  padding-top: 18px;
}

.centered {
  display: block;
  margin: 20px auto;
}

.launch-page {
  max-width: 500px;
  margin: 35px auto 50px;
  text-align: center;
}

.launch-page h1 {
  font-size: clamp(48px, 8vw, 78px);
}

.launch-page .rocket-scene {
  max-width: 360px;
  margin: 0 auto 25px;
  border: 1px solid var(--border);
}

.launch-page p {
  color: var(--muted);
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: #000c;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.rules-panel {
  width: 100%;
  max-width: 550px;
  max-height: 90dvh;
  overflow-y: auto;
  background: var(--card);
  border: 1px solid #666;
  padding: 28px;
}

.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding-bottom: 15px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--border);
}

.panel-heading h2 {
  font-size: 25px;
  margin: 0;
}

.panel-heading button {
  border: none;
  background: none;
  font-size: 30px;
}

.rules-panel p {
  font-size: 14px;
  color: var(--muted);
}

.rules-panel h3 {
  margin-top: 22px;
}

.rules-panel .muted {
  font-size: 12px;
  margin-top: 20px;
}

footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  border-top: 1px solid var(--border);
  padding: 20px 0;
  font-size: 12px;
  color: var(--muted);
}

footer strong {
  color: var(--text);
}

::selection {
  background: #eee;
  color: #111;
}

@media (max-width: 850px) {
  .site {
    padding: 0 25px;
  }

  .category-grid {
    gap: 12px;
  }

  .category-card {
    padding: 17px;
  }

  .category-card h3 {
    font-size: 19px;
  }

  .mission-layout {
    gap: 18px;
  }

  .level-panel {
    padding: 18px;
  }

  .level-grid {
    gap: 6px;
  }

  .level-button strong {
    font-size: 21px;
  }
}

@media (max-width: 650px) {
  .site {
    padding: 0 18px;
  }

  .header {
    min-height: 63px;
    gap: 10px;
  }

  .logo {
    font-size: 26px;
  }

  nav {
    gap: 12px;
  }

  .text-button {
    font-size: 11px;
  }

  .languages button {
    padding: 7px 9px;
    font-size: 11px;
  }

  .welcome {
    grid-template-columns: 1fr;
    gap: 25px;
    margin: 30px auto;
  }

  .welcome-art {
    width: 180px;
    margin: auto;
  }

  .welcome-content {
    text-align: center;
  }

  .welcome-content form {
    text-align: left;
  }

  .home {
    margin: 30px auto 45px;
  }

  .home-heading {
    display: block;
  }

  .home-heading h1 {
    font-size: 40px;
  }

  .home-heading p {
    margin-bottom: 7px;
  }

  .home-stats {
    gap: 18px;
    padding: 15px 0;
  }

  .home-stats > div {
    flex-direction: column;
    gap: 4px;
  }

  .home-stats strong {
    font-size: 21px;
  }

  .home-stats span {
    font-size: 10px;
  }

  .endless-card {
    padding: 23px;
  }

  .endless-card h2 {
    font-size: 42px;
    letter-spacing: -2px;
  }

  .endless-card p {
    max-width: 250px;
  }

  .endless-card .primary {
    width: 175px;
  }

  .infinity {
    position: absolute;
    top: 20px;
    right: -15px;
    font-size: 135px;
    padding: 0;
    opacity: 0.18;
  }

  .section-heading {
    margin-top: 30px;
  }

  .section-heading h2 {
    font-size: 24px;
  }

  .category-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .category-card {
    min-height: 180px;
    padding: 18px;
  }

  .category-card h3 {
    font-size: 22px;
  }

  .category-card p {
    margin-bottom: 16px;
  }

  .category-top {
    margin-bottom: 8px;
  }

  .category-symbol {
    width: 35px;
    height: 35px;
    font-size: 23px;
  }

  .online {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .mission-layout {
    display: flex;
    flex-direction: column-reverse;
    gap: 20px;
  }

  .rocket-panel,
  .level-panel {
    width: 100%;
  }

  .rocket-panel .rocket-scene svg {
    max-height: 250px;
  }

  .level-grid {
    gap: 7px;
  }

  .level-button {
    min-height: 72px;
  }

  .game,
  .result {
    margin-top: 20px;
  }

  .game-stats > div {
    padding: 0 8px;
    gap: 5px;
  }

  .game-stats span {
    font-size: 9px;
    letter-spacing: 0;
  }

  .game-stats strong {
    font-size: 19px;
  }

  .rank-card {
    min-height: 66px;
    padding: 12px;
    gap: 10px;
  }

  .rank-card strong {
    font-size: 14px;
  }

  .rank-card img {
    width: 43px;
    height: 32px;
  }

  .position {
    min-width: 18px;
  }

  .rank-card.solution {
    min-height: 82px;
  }

  .solution-content strong {
    font-size: 24px;
  }

  .feedback h2 {
    font-size: 23px;
  }

  .feedback > strong {
    font-size: 39px;
  }

  .rules-panel {
    padding: 20px;
  }

  .panel-heading h2 {
    font-size: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
