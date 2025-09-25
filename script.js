     let nomes = [];

    function executarPrograma() {
      let continuar = true;

      while (continuar) {
        let opcao = prompt(
          "Escolha uma operação:\n" +
          "1 - Adicionar nome\n" +
          "2 - Filtrar nomes (por letra inicial)\n" +
          "3 - Buscar nome exato\n" +
          "4 - Transformar nomes em MAIÚSCULAS\n" +
          "5 - Verificar se todos têm mais de 3 caracteres\n" +
          "6 - Sair"
        );

        switch (opcao) {
          case "1":
            adicionarNome();
            break;
          case "2":
            filtrarNomes();
            break;
          case "3":
            buscarNome();
            break;
          case "4":
            transformarNomes();
            break;
          case "5":
            verificarNomes();
            break;
          case "6":
            continuar = false;
            alert("Programa encerrado!");
            break;
          default:
            alert("Opção inválida! Tente novamente.");
        }
      }
    }

    function adicionarNome() {
      let nome = prompt("Digite o nome que deseja adicionar:");
      if (nome) {
        nomes.push(nome);
        exibirOutput("Lista atualizada: " + nomes.join(", "));
      } else {
        alert("Nome inválido!");
      }
    }

    function filtrarNomes() {
      if (nomes.length === 0) {
        alert("A lista está vazia!");
        return;
      }

      let letra = prompt("Digite a letra inicial para filtrar os nomes:");
      if (letra) {
        let filtrados = nomes.filter(n => n.toLowerCase().startsWith(letra.toLowerCase()));
        exibirOutput("Nomes filtrados pela letra '" + letra + "': " + (filtrados.length ? filtrados.join(", ") : "Nenhum nome encontrado."));
      } else {
        alert("Letra inválida!");
      }
    }

    function buscarNome() {
      if (nomes.length === 0) {
        alert("A lista está vazia!");
        return;
      }

      let nomeProcurado = prompt("Digite o nome que deseja buscar:");
      let encontrado = nomes.find(n => n.toLowerCase() === nomeProcurado.toLowerCase());

      if (encontrado) {
        exibirOutput("Nome encontrado: " + encontrado);
      } else {
        exibirOutput("O nome '" + nomeProcurado + "' não foi encontrado.");
      }
    }

    function transformarNomes() {
      if (nomes.length === 0) {
        alert("A lista está vazia!");
        return;
      }

      let maiusculos = nomes.map(n => n.toUpperCase());
      exibirOutput("Nomes em maiúsculas: " + maiusculos.join(", "));
    }

    function verificarNomes() {
      if (nomes.length === 0) {
        alert("A lista está vazia!");
        return;
      }

      let todosValidos = nomes.every(n => n.length > 3);
      exibirOutput("Todos os nomes têm mais de 3 caracteres? <span class='highlight'>" + todosValidos + "</span>");
    }

    function exibirOutput(mensagem) {
      document.getElementById("output").innerHTML = "<p>" + mensagem + "</p>";
      
    }