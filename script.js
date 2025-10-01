// ===== PRELOADER =====
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    preloader.classList.add("hidden");
    setTimeout(() => preloader.style.display = "none", 600);
});

// ===== MODO CLARO/ESCURO =====
const toggleThemeBtn = document.getElementById("toggleTheme");
const body = document.body;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) body.classList.toggle("dark", savedTheme === "dark");
toggleThemeBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
});

// ===== MÚSICA DE FUNDO =====
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play().catch(()=>console.log("Autoplay bloqueado"));
        musicBtn.innerText="🔊 Música: ON";
    } else {
        bgMusic.pause();
        musicBtn.innerText="🔇 Música: OFF";
    }
});

// Variável da imagem do favicon
const faviconImg = "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/a10ef893-7041-47dd-8c46-b6ffa59c109b/d6j2n6m-55d42b2b-9f83-4646-b518-31774dde3d25.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9hMTBlZjg5My03MDQxLTQ3ZGQtOGM0Ni1iNmZmYTU5YzEwOWIvZDZqMm42bS01NWQ0MmIyYi05ZjgzLTQ2NDYtYjUxOC0zMTc3NGRkZTNkMjUuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.cDYYmp758GoyVhNIQ6Snj2IccsxSPo2PH3N5pZyA9zE";

// Aplicando no HTML
document.getElementById("favicon").href = faviconImg;

// ===== MENU MOBILE =====
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", ()=> navMenu.classList.toggle("open"));

// ===== DADOS DOS JOGOS =====
const DATA = {
    GAMES: [
        {
            id: 1,
            title: "Assassin's Creed",
            year: 2007,
            description: "Ambientado na Terceira Cruzada, você controla Altaïr e descobre a irmandade dos Assassinos.",
            img: "https://images3.alphacoders.com/396/thumb-1920-39629.jpg",
            characters: [{name: "Altaïr Ibn-La'Ahad", description: "Assassino lendário da Ordem dos Assassinos."}],
            villains: [{name: "Robert de Sablé", description: "Líder dos Templários durante a Terceira Cruzada."}],
            maps: [{name: "Acre", description: "Cidade central da narrativa."}],
            easterEggs: [{title: "Referência a Ezio", description: "Menção a futuros assassinos na linha do tempo."}]
        },
        {
            id: 2,
            title: "Assassin's Creed II",
            year: 2009,
            description: "Acompanhe Ezio Auditore na Itália renascentista em busca de vingança e justiça.",
            img: "https://images8.alphacoders.com/423/thumb-1920-423585.jpg",
            characters: [{name: "Ezio Auditore", description: "Assassino italiano da Renascença."}],
            villains: [{name: "Rodrigo Borgia", description: "Papa e líder dos Templários."}],
            maps: [{name: "Florença", description: "Cidade central do jogo."}],
            easterEggs: [{title: "Da Vinci", description: "Enigmas e invenções de Leonardo da Vinci."}]
        },
        {
            id: 7,
            title: "Assassin's Creed Rogue",
            year: 2014,
            description: "Shay Patrick Cormac abandona os Assassinos e se torna Templário durante o período das guerras coloniais.",
            img: "https://images7.alphacoders.com/104/thumb-1920-1045076.jpg",
            characters: [{name:"Shay Patrick Cormac", description:"Ex-assassino que se torna templário."}],
            villains:[{name:"Haytham Kenway", description:"Líder templário e mentor de Shay."}],
            maps:[{name:"Nova York", description:"Principais missões da campanha."}],
            easterEggs:[{title:"Referência a Black Flag", description:"Algumas missões conectam-se a AC IV."}]
        },
        {
            id: 12,
            title: "Assassin's Creed Valhalla",
            year: 2020,
            description: "Aventure-se como Eivor, um viking na Inglaterra e Noruega, expandindo a irmandade.",
            img: "https://images5.alphacoders.com/107/thumbbig-1077867.webp",
            characters:[{name:"Eivor", description:"Protagonista viking do jogo."}],
            villains:[{name:"Bishop Oswald", description:"Principal antagonista da história."}],
            maps:[{name:"Inglaterra", description:"Território principal da campanha."}],
            easterEggs:[{title:"Referência a Odyssey", description:"Elementos conectando com jogos anteriores."}]
        },
        {
            id: 13,
            title: "Assassin's Creed Mirage",
            year: 2023,
            description: "Retorno às raízes stealth, ambientado na Bagdá do século IX com Basim Ibn Ishaq.",
            img: "https://images7.alphacoders.com/140/thumbbig-1400166.webp",
            characters:[{name:"Basim Ibn Ishaq", description:"Protagonista mestre do stealth."}],
            villains:[{name:"Al-Mualim", description:"Mentor com intenções duvidosas."}],
            maps:[{name:"Bagdá", description:"Cidade principal da narrativa."}],
            easterEggs:[{title:"Referência a Valhalla", description:"Personagens e eventos conectados."}]
        },
        {
            id: 14,
            title: "Assassin's Creed Shadows",
            year: 2025,
            description: "Ambientado no Japão feudal, o jogo expande o estilo stealth com novas mecânicas.",
            img: "https://images7.alphacoders.com/136/thumb-1920-1363103.png",
            characters:[{name:"Shinobi Protagonista", description:"Personagem principal do Japão feudal."}],
            villains:[{name:"Senhor da Guerra", description:"Líder antagonista local."}],
            maps:[{name:"Japão Feudal", description:"Território central do jogo."}],
            easterEggs:[{title:"Claws of Awaji", description:"Expansão adicionando mais conteúdo."}]
        }
    ]
};

// ===== RENDERIZAÇÃO DE CARDS =====
const gamesContainer = document.getElementById("gamesContainer");
const modal = document.getElementById("gameModal");
const modalTitle = modal.querySelector('.modal-title');
const modalDesc = modal.querySelector('.modal-description');
const modalImg = modal.querySelector('.modal-image');
const modalCharacters = modal.querySelector('.modal-characters');
const modalVillains = modal.querySelector('.modal-villains');
const modalMaps = modal.querySelector('.modal-maps');
const modalEaster = modal.querySelector('.modal-eastereggs');
const closeModalBtn = document.getElementById("closeModal");

function renderGames(){
    gamesContainer.innerHTML = "";
    DATA.GAMES.forEach(game => {
        const card = document.createElement("div");
        card.className="game-card fade-in";
        card.innerHTML=`
            <img src="${game.img}" alt="${game.title}">
            <h3>${game.title} (${game.year})</h3>
            <p>${game.description.slice(0,120)}...</p>
        `;
        card.addEventListener("click", ()=>openModal(game.id));
        gamesContainer.appendChild(card);
    });
}

function openModal(gameId){
    const game = DATA.GAMES.find(g => g.id === gameId);
    if(!game) return;
    modalTitle.textContent = game.title;
    modalDesc.textContent = game.description;
    modalImg.src = game.img;
    modalImg.alt = game.title;

    modalCharacters.innerHTML = game.characters.length
        ? game.characters.map(c=>`<li><strong>${c.name}:</strong> ${c.description}</li>`).join("")
        : "<li>Não disponível</li>";

    modalVillains.innerHTML = game.villains.length
        ? game.villains.map(v=>`<li><strong>${v.name}:</strong> ${v.description}</li>`).join("")
        : "<li>Não disponível</li>";

    modalMaps.innerHTML = game.maps.length
        ? game.maps.map(m=>`<li><strong>${m.name}:</strong> ${m.description}</li>`).join("")
        : "<li>Não disponível</li>";

    modalEaster.innerHTML = game.easterEggs.length
        ? game.easterEggs.map(e=>`<li><strong>${e.title}:</strong> ${e.description}</li>`).join("")
        : "<li>Não disponível</li>";

    modal.classList.add("show");
    setTimeout(()=> modal.classList.add("visible"), 10);
}

// ===== FECHAR MODAL =====
closeModalBtn.addEventListener("click", ()=> {
    modal.classList.remove("visible");
    setTimeout(()=> modal.classList.remove("show"), 300);
});
window.addEventListener("click", (e)=> {
    if(e.target === modal){
        modal.classList.remove("visible");
        setTimeout(()=> modal.classList.remove("show"), 300);
    }
});

// ===== INICIAR =====
renderGames();
