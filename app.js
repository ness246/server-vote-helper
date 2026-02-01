/* =======================
   SERVER CONFIG
======================= */
const servers = {
	dogecraft: {
		name: "Dogecraft",
		cooldown: "12 hours",
		sites: [
			"https://hytale.game/en/servers/?sid=dogecraft",
			"https://hyservers.gg/servers/dogecraft-hytale-server/vote",
			"https://joinhytaleservers.com/servers/dogecraft/vote",
			"https://hytale-universe.com/",
			"https://hytale-servers.com/server/dogecraft/vote",
			"https://hytalecharts.com/vote/dogecraft",
			"https://hytale.one/server/dogecraft",
			"https://www.hytalelobby.com/server/dogecraft/vote"
		]
	}
};

/* =======================
   DOM ELEMENTS
======================= */
const nicknameInput = document.getElementById("nickname");
const serverSelect = document.getElementById("serverSelect");
const startVoteBtn = document.getElementById("startVote");
const voteList = document.getElementById("voteList");
const toast = document.getElementById("toast");

/* =======================
   INIT SERVERS
======================= */
Object.keys(servers).forEach(key => {
	const opt = document.createElement("option");
	opt.value = key;
	opt.textContent = servers[key].name;
	serverSelect.appendChild(opt);
});

/* =======================
   START VOTING (AUTO OPEN)
======================= */
startVoteBtn.addEventListener("click", async () => {
	const nickname = nicknameInput.value.trim();
	if (!nickname) {
		alert("Please enter your nickname");
		return;
	}

	/* Clipboard copy (user gesture içinde → güvenli) */
	try {
		await navigator.clipboard.writeText(nickname);
		showToast("📋 Nickname copied");
	} catch {
		showToast("⚠️ Copy failed – copy manually");
	}

	const server = servers[serverSelect.value];

	/* Listeyi sadece bilgilendirme için göster */
	voteList.innerHTML = "";
	voteList.classList.remove("hidden");

	server.sites.forEach((url, index) => {
		/* Siteyi otomatik aç */
		window.open(url, "_blank");

		/* UI info */
		const item = document.createElement("div");
		item.className = "vote-item";
		item.innerHTML = `
			<div>
				<strong>Vote site ${index + 1}</strong><br>
				<small>Cooldown: ${server.cooldown}</small>
			</div>
			<small>Opened</small>
		`;
		voteList.appendChild(item);
	});
});

/* =======================
   TOAST (FIXED)
======================= */
function showToast(message) {
	toast.textContent = message;
	toast.classList.remove("hidden");

	clearTimeout(toast._timeout);
	toast._timeout = setTimeout(() => {
		toast.classList.add("hidden");
	}, 1600);
}

/* =======================
   WHY MODAL
======================= */
const whyModal = document.getElementById("whyModal");
const whyBtn = document.getElementById("whyBtn");
const closeWhy = document.getElementById("closeWhy");
const whyText = document.getElementById("whyText");

whyText.textContent = `
Most vote websites intentionally block automated input
to prevent botting and fake votes.

Auto-filling nicknames can lead to:
• Vote rejection
• Account flags
• Server-side penalties

Vote Helper stays fully compliant by keeping
all actions manual and user-controlled.
`;

whyBtn.addEventListener("click", () => {
	whyModal.classList.remove("hidden");
});

closeWhy.addEventListener("click", () => {
	whyModal.classList.add("hidden");
});
