// Dados dos Serviços
        // Para serviços "A combinar", usamos price: 0 e uma flag 'combinar: true'
        const services = [
            { 
                id: 1, 
                title: "Formatação Simples", 
                price: 120.00, 
                desc: "Formatação completa de computadores e notebooks (sem backup).",
                icon: "fa-desktop",
                combinar: false
            },
            { 
                id: 2, 
                title: "Formatação com Backup", 
                price: 160.00, 
                desc: "Formatação segura salvando seus arquivos importantes.",
                icon: "fa-hdd",
                combinar: false
            },
            { 
                id: 3, 
                title: "Limpeza de Vírus", 
                price: 80.00, 
                desc: "Remoção de malwares, spywares e otimização do sistema.",
                icon: "fa-shield-virus",
                combinar: false
            },
            { 
                id: 4, 
                title: "Ativação Pacote Office", 
                price: 60.00, 
                desc: "Instalação e ativação do Word, Excel e PowerPoint.",
                icon: "fa-file-word",
                combinar: false
            },
            { 
                id: 5, 
                title: "Configuração de Impressora", 
                price: 120.00, 
                desc: "Instalação de drivers e configuração em rede ou USB.",
                icon: "fa-print",
                combinar: false
            },
            { 
                id: 6, 
                title: "Artes para Aniversários", 
                price: 0, 
                desc: "Convites, banners e personalizados. Valor sob consulta.",
                icon: "fa-palette",
                combinar: true
            },
            { 
                id: 7, 
                title: "Memoriais para Túmulos", 
                price: 0, 
                desc: "Criação de artes para homenagens póstumas. Valor sob consulta.",
                icon: "fa-cross",
                combinar: true
            },
            { 
                id: 8, 
                title: "Aulas de Violão", 
                price: 90.00, 
                desc: "Preço por aula avulsa. Consulte nossos pacotes mensais.",
                icon: "fa-guitar",
                combinar: false
            },
            { 
                id: 9, 
                title: "Aulas de Reforço (1º ao 5º ano)", 
                price: 80.00, 
                desc: "Acompanhamento escolar personalizado. Preço por aula.",
                icon: "fa-book-open",
                combinar: false
            }
        ];

        let cart = [];

        // Renderizar Serviços na Tela
        function renderServices() {
            const container = document.getElementById('services-list');
            container.innerHTML = '';

            services.forEach(service => {
                const priceDisplay = service.combinar ? "A combinar" : `R$ ${service.price.toFixed(2).replace('.', ',')}`;
                
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <div class="card-img-placeholder">
                        <i class="fas ${service.icon}"></i>
                    </div>
                    <div class="card-body">
                        <h3 class="card-title">${service.title}</h3>
                        <p class="card-desc">${service.desc}</p>
                        <div class="card-price">${priceDisplay}</div>
                        <button class="btn-add" onclick="addToCart(${service.id})">
                            <i class="fas fa-cart-plus"></i> Adicionar ao Carrinho
                        </button>
                    </div>
                `;
                container.appendChild(card);
            });
        }

        // Adicionar ao Carrinho
        function addToCart(id) {
            const service = services.find(s => s.id === id);
            cart.push(service);
            updateCartUI();
        }

        // Remover do Carrinho
        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCartUI();
        }

        // Atualizar Interface do Carrinho
        function updateCartUI() {
            const cartModal = document.getElementById('cart-modal');
            const itemsContainer = document.getElementById('cart-items-container');
            const countSpan = document.getElementById('cart-count');
            const totalSpan = document.getElementById('cart-total');

            // Mostrar/Ocultar carrinho
            if (cart.length > 0) {
                cartModal.style.display = 'block';
            } else {
                cartModal.style.display = 'none';
            }

            // Atualizar Lista
            itemsContainer.innerHTML = '';
            let total = 0;
            let hasCombinar = false;

            cart.forEach((item, index) => {
                total += item.price;
                if(item.combinar) hasCombinar = true;

                const itemDiv = document.createElement('div');
                itemDiv.className = 'cart-item';
                itemDiv.innerHTML = `
                    <span>${item.title}</span>
                    <div>
                        <span>${item.combinar ? 'A comb.' : 'R$ ' + item.price.toFixed(2)}</span>
                        <span class="cart-item-remove" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></span>
                    </div>
                `;
                itemsContainer.appendChild(itemDiv);
            });

            // Atualizar Totais
            countSpan.innerText = `${cart.length} itens`;
            
            let totalText = `R$ ${total.toFixed(2).replace('.', ',')}`;
            if (hasCombinar) {
                if(total === 0) {
                    totalText += " + Itens a combinar";
                } else {
                    totalText += " (+ valores a combinar)";
                }
                
            }
            totalSpan.innerText = totalText;
        }

        // Finalizar no WhatsApp
        function checkoutWhatsApp() {
            if (cart.length === 0) return;

            const phoneNumber = "5569993494329"; // Seu número
            let message = "*Olá, gostaria de contratar os seguintes serviços da Furtuoso Tech Memory:*\n\n";

            let total = 0;
            let hasCombinar = false;

            cart.forEach(item => {
                const price = item.combinar ? "A combinar" : `R$ ${item.price.toFixed(2)}`;
                message += `✅ ${item.title} - ${price}\n`;
                total += item.price;
                if(item.combinar) hasCombinar = true;
            });

            message += `\n*Total Estimado:* R$ ${total.toFixed(2).replace('.', ',')}`;
            if(hasCombinar) message += " (+ valores a combinar)";
            
            message += "\n\nPodemos agendar?";

            const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        }

        // Iniciar
        renderServices();