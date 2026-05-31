 var intervalo = null;

        function salvarCookies() {
            var tarefas = [];
            $("#lista-tarefas li").each(function() {
                var texto = $(this).find(".texto").text();
                var concluida = $(this).hasClass("concluida");
                tarefas.push({ texto: texto, concluida: concluida });
            });
            document.cookie = "tarefas=" + encodeURIComponent(JSON.stringify(tarefas)) + "; path=/";
        }

        function carregarCookies() {
            var cookies = document.cookie.split(";");
            for (var i = 0; i < cookies.length; i++) {
                var c = cookies[i].trim();
                if (c.startsWith("tarefas=")) {
                    var valor = c.substring("tarefas=".length);
                    return JSON.parse(decodeURIComponent(valor));
                }
            }
            return [];
        }

        function criarItemLista(texto, concluida) {
            var li = $("<li></li>");
            var span = $("<span class='texto'></span>").text(texto);
            var acoes = $("<div class='acoes'></div>");
            var btnConcluir = $("<button class='btn-concluir'>Concluir</button>");
            var btnRemover = $("<button class='btn-remover'>Remover</button>");

            if (concluida) {
                li.addClass("concluida");
                btnConcluir.text("Desfazer");
            }

            btnConcluir.on("click", function() {
                li.toggleClass("concluida");
                if (li.hasClass("concluida")) {
                    btnConcluir.text("Desfazer");
                } else {
                    btnConcluir.text("Concluir");
                }
                salvarCookies();
            });

            btnRemover.on("click", function() {
                li.remove();
                salvarCookies();
            });

            acoes.append(btnConcluir);
            acoes.append(btnRemover);
            li.append(span);
            li.append(acoes);

            return li;
        }

        $("#btn-adicionar").on("click", function() {
            var texto = $("#campo-tarefa").val().trim();
            if (texto == "") {
                alert("Digite uma tarefa antes de adicionar.");
                return;
            }
            var item = criarItemLista(texto, false);
            $("#lista-tarefas").append(item);
            $("#campo-tarefa").val("");
            salvarCookies();
        });

        $("#campo-tarefa").on("keypress", function(e) {
            if (e.which == 13) {
                $("#btn-adicionar").click();
            }
        });

        $("#btn-iniciar").on("click", function() {
            var tempo = parseInt($("#tempo-input").val());

            if (isNaN(tempo) || tempo <= 0) {
                alert("Digite um tempo válido em segundos.");
                return;
            }

            if (intervalo != null) {
                clearInterval(intervalo);
            }

            $("#alerta-temporizador").hide();
            var restante = tempo;
            $("#contagem").text("TEMPO RESTANTE: " + restante + "s");

            intervalo = setInterval(function() {
                restante--;
                $("#contagem").text("TEMPO RESTANTE: " + restante + "s");

                if (restante <= 0) {
                    clearInterval(intervalo);
                    intervalo = null;
                    $("#contagem").text("");
                    $("#alerta-temporizador").show();
                }
            }, 1000);
        });

        var tarefasSalvas = carregarCookies();
        for (var i = 0; i < tarefasSalvas.length; i++) {
            var item = criarItemLista(tarefasSalvas[i].texto, tarefasSalvas[i].concluida);
            $("#lista-tarefas").append(item);
        }