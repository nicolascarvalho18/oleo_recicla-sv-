// ============================================
// INICIALIZAÇÃO DO MAPA COM LEAFLET
// ============================================
window.addEventListener('load', () => {
    console.log('Página carregada, iniciando mapa...');
    
    // Hamburger Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Coordenadas de São Vicente/SP
    const svCoords = [-23.9642, -46.3854];
    const mapElement = document.getElementById('map');
    const mapFallback = document.getElementById('map-fallback');

    const markersData = [
        {
            name: "Ecoponto Jardim Rio Branco",
            coords: [-23.9865, -46.4632],
            address: "Av. Ulisses Guimarães, 211",
            hours: "Seg-Sex 8h-17h | Sáb 8h-12h",
            type: "Ecoponto"
        },
        {
            name: "Ecoponto Vila Voturuá",
            coords: [-23.9612, -46.3715],
            address: "Av. Juiz de Fora, 48",
            hours: "Seg-Sex 8h-17h | Sáb 8h-12h",
            type: "Ecoponto"
        },
        {
            name: "Ecoponto Cidade Náutica",
            coords: [-23.9550, -46.4020],
            address: "Av. Paulo Hourneaux de Moura, 101",
            hours: "Seg-Sex 8h-17h | Sáb 8h-12h",
            type: "Ecoponto"
        },
        {
            name: "Cooperativa Óleo Vale",
            coords: [-23.9680, -46.3950],
            address: "Rua Tambaú, 524 – Vila Fátima",
            hours: "Coleta no local: (13) 3464-1332",
            type: "Cooperativa"
        }
    ];

    const createMap = () => {
        console.log('Criando mapa...');
        const map = L.map('map').setView(svCoords, 13);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(map);

        map.invalidateSize();

        const ecoIcon = L.divIcon({
            html: `
                <div style="
                    background: linear-gradient(135deg, #27ae60, #229954);
                    color: white;
                    border-radius: 50%;
                    width: 40px;
                    height: 40px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 3px solid white;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                    font-size: 1.5rem;
                ">♻️</div>
            `,
            className: 'custom-eco-icon',
            iconSize: [40, 40],
            iconAnchor: [20, 20],
            popupAnchor: [0, -20]
        });

        markersData.forEach(loc => {
            const marker = L.marker(loc.coords, { icon: ecoIcon })
                .addTo(map)
                .bindPopup(`
                    <div style="font-family: 'Poppins', sans-serif; min-width: 280px;">
                        <h4 style="margin: 0 0 8px; color: #27ae60; font-size: 1.1rem;">
                            ${loc.name}
                        </h4>
                        <p style="margin: 0 0 8px; font-size: 0.9rem;">
                            <strong>📍 Tipo:</strong> ${loc.type}
                        </p>
                        <p style="margin: 0 0 8px; font-size: 0.9rem;">
                            <strong>🏢 Endereço:</strong> ${loc.address}
                        </p>
                        <p style="margin: 0; font-size: 0.85rem; color: #666;">
                            <strong>⏰ Horário:</strong> ${loc.hours}
                        </p>
                    </div>
                `, {
                    maxWidth: 300,
                    className: 'custom-popup'
                });

            marker.on('mouseover', function() {
                this.openPopup();
            });
        });

        return map;
    };

    console.log('Verificando Leaflet:', window.L ? 'Carregado' : 'Não carregado');
    if (mapElement && window.L) {
        try {
            createMap();
            console.log('Mapa criado com sucesso');
            if (mapFallback) {
                mapFallback.style.display = 'none';
            }
            mapElement.style.display = 'block';
            mapElement.style.visibility = 'visible';
        } catch (error) {
            console.error('Erro ao criar mapa:', error);
            if (mapFallback) {
                mapFallback.style.display = 'block';
            }
            if (mapElement) {
                mapElement.style.display = 'none';
            }
        }
    } else {
        console.log('Leaflet não carregado ou elemento mapa não encontrado');
        if (mapFallback) {
            mapFallback.style.display = 'block';
        }
        if (mapElement) {
            mapElement.style.display = 'none';
        }
    }

    // ============================================
    // SMOOTH SCROLL PARA LINKS INTERNOS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // ANIMAÇÃO DE NÚMEROS (CONTADOR)
    // ============================================
    const animateNumbers = () => {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const finalValue = parseInt(stat.textContent.replace(/\D/g, ''));
            const suffix = stat.textContent.replace(/[0-9]/g, '');
            let currentValue = 0;
            const increment = finalValue / 30;

            const counter = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    stat.textContent = finalValue + suffix;
                    clearInterval(counter);
                } else {
                    stat.textContent = Math.floor(currentValue) + suffix;
                }
            }, 30);
        });
    };

    // Ativar animação quando seção fica visível
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.classList.contains('social-proof-section')) {
                animateNumbers();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const socialProofSection = document.querySelector('.social-proof-section');
    if (socialProofSection) {
        observer.observe(socialProofSection);
    }

    // ============================================
    // EFEITO DE SCROLL PARALLAX (HERO)
    // ============================================
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrollPosition = window.scrollY;
            hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
        }
    });

    // ============================================
    // ADICIONAR CLASSE ATIVA AO NAVBAR
    // ============================================
    const navLinkElements = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinkElements.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // ============================================
    // EFEITO DE FADE-IN AO SCROLL
    // ============================================
    const fadeInElements = document.querySelectorAll('.impact-card, .step-card');
    
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    fadeInElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease';
        fadeInObserver.observe(element);
    });

    // ============================================
    // CHATBOT FUNCIONALIDADE
    // ============================================
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotContainer = document.getElementById('chatbot-container');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotButtons = document.getElementById('chatbot-buttons');

    // Respostas do chatbot
    const responses = {
        "O que acontece com o óleo doado?": "O óleo é coletado pelas cooperativas certificadas e transformado em biodiesel, sabão ecológico e outros produtos sustentáveis. Parte é usada para gerar energia limpa.",
        "Posso doar óleo de qualquer tipo?": "Aceitamos óleo de cozinha usado, como soja, girassol, canola, etc. Não aceite óleo de fritura industrial ou misturado com água.",
        "Como doar óleo?": "Reúna o óleo, filtre com pano, armazene em garrafas PET e leve a um Ecoponto. É simples e rápido!",
        "Onde ficam os pontos de coleta?": "Temos 4 pontos em São Vicente: Jd. Rio Branco, Vila Voturuá, Cidade Náutica e Cooperativa Óleo Vale. Use o mapa acima para localizar.",
        "É seguro doar óleo?": "Sim, desde que armazenado corretamente. Evite derramar no ralo para não causar entupimentos e poluição."
    };

    // Função para adicionar mensagem
    const addMessage = (text, sender) => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.textContent = text;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    };

    // Toggle chatbot
    if (chatbotToggle && chatbotContainer) {
        chatbotToggle.addEventListener('click', () => {
            chatbotContainer.classList.toggle('hidden');
        });
    }

    if (chatbotClose && chatbotContainer) {
        chatbotClose.addEventListener('click', () => {
            chatbotContainer.classList.add('hidden');
        });
    }

    // Event listeners para botões
    if (chatbotButtons) {
        chatbotButtons.addEventListener('click', (e) => {
            if (e.target.classList.contains('chat-btn')) {
                const question = e.target.getAttribute('data-question');
                addMessage(question, 'user');
                
                setTimeout(() => {
                    addMessage(responses[question], 'bot');
                }, 500);
            }
        });
    }

    // Mensagem inicial
    setTimeout(() => {
        addMessage("Olá! Sou o assistente do Óleo Recicla SV. Como posso ajudar?", 'bot');
    }, 1000);

    // ============================================
    // GRÁFICOS EM TEMPO REAL
    // ============================================
    const initCharts = () => {
        // Gráfico de Tipos de Óleo
        const oilTypesCtx = document.getElementById('oilTypesChart');
        if (oilTypesCtx) {
            new Chart(oilTypesCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Soja', 'Girassol', 'Canola', 'Milho', 'Outros'],
                    datasets: [{
                        data: [45, 25, 15, 10, 5],
                        backgroundColor: [
                            '#27ae60',
                            '#3498db',
                            '#e74c3c',
                            '#f39c12',
                            '#9b59b6'
                        ],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { padding: 20 }
                        }
                    }
                }
            });
        }

        // Gráfico de Meta Semanal
        const weeklyGoalCtx = document.getElementById('weeklyGoalChart');
        if (weeklyGoalCtx) {
            new Chart(weeklyGoalCtx, {
                type: 'bar',
                data: {
                    labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
                    datasets: [{
                        label: 'Litros coletados',
                        data: [12, 18, 15, 22, 28, 35, 8],
                        backgroundColor: '#27ae60',
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(0,0,0,0.05)' }
                        },
                        x: {
                            grid: { color: 'rgba(0,0,0,0.05)' }
                        }
                    }
                }
            });
        }
    };

    // Contador em Tempo Real de Óleo de Cozinha
    const initOilCounter = () => {
        const oilTodayEl = document.getElementById('oilToday');
        const progressFillEl = document.getElementById('progressFill');
        const percentageEl = document.getElementById('percentage');

        let currentOil = 0;
        const dailyGoal = 50; // Meta diária de 50 litros

        const updateCounter = () => {
            // Simular coleta gradual (0.1 a 0.5 litros por atualização)
            const increment = Math.random() * 0.4 + 0.1;
            currentOil += increment;

            // Limitar a meta diária
            if (currentOil > dailyGoal) currentOil = dailyGoal;

            // Atualizar display
            if (oilTodayEl) {
                oilTodayEl.textContent = Math.floor(currentOil);
            }

            // Atualizar barra de progresso
            const percentage = (currentOil / dailyGoal) * 100;
            if (progressFillEl) {
                progressFillEl.style.width = percentage + '%';
            }

            // Atualizar porcentagem
            if (percentageEl) {
                percentageEl.textContent = Math.floor(percentage) + '%';
            }
        };

        // Iniciar contador
        updateCounter();

        // Atualizar a cada 3-8 segundos (simulando doações)
        setInterval(updateCounter, Math.random() * 5000 + 3000);
    };

    // Simulação de dados em tempo real
    const simulateLiveData = () => {
        const totalDonorsEl = document.getElementById('totalDonors');
        const totalOilEl = document.getElementById('totalOil');
        const waterSavedEl = document.getElementById('waterSaved');

        let totalDonors = 15247;
        let totalOil = 270.5;
        let waterSaved = 50.2;

        setInterval(() => {
            // Simular novos doadores (0-3 por minuto)
            const newDonors = Math.floor(Math.random() * 4);
            totalDonors += newDonors;
            if (totalDonorsEl) totalDonorsEl.textContent = totalDonors.toLocaleString();

            // Simular óleo coletado (0.1-0.5L por minuto)
            const newOil = (Math.random() * 0.4 + 0.1);
            totalOil += newOil;
            if (totalOilEl) totalOilEl.textContent = totalOil.toFixed(1) + 'T';

            // Simular água protegida (baseado no óleo)
            const newWater = newOil * 25000; // 1L óleo = 25kL água
            waterSaved += (newWater / 1000000); // em milhões
            if (waterSavedEl) waterSavedEl.textContent = waterSaved.toFixed(1) + 'M';
        }, 60000); // Atualiza a cada minuto
    };

    // Estatísticas Animadas
    const initAnimatedStats = () => {
        const statsSection = document.querySelector('.stats-section');
        const statNumbers = document.querySelectorAll('.stat-number[data-target]');
        let animated = false;

        const animateStats = () => {
            if (animated) return;
            animated = true;

            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000; // 2 segundos
                const increment = target / (duration / 16); // 60fps
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.floor(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.textContent = target.toLocaleString();
                    }
                };

                updateCounter();
            });
        };

        // Usar Intersection Observer para animar quando a seção entra na viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                }
            });
        }, { threshold: 0.3 });

        if (statsSection) {
            observer.observe(statsSection);
        }
    };

    // Inicializar gráficos e contador
    initCharts();
    initOilCounter();
    simulateLiveData();
    initAnimatedStats();
});
