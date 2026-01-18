# ⚛️ Jsonator

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19.2-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.2-purple.svg)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)](https://www.typescriptlang.org/)

Um visualizador e editor de JSON interativo que transforma estruturas complexas em diagramas claros, navegáveis e editáveis em tempo real.

<p align="center">
  <img src="https://via.placeholder.com/800x450.png?text=Demonstração+do+Jsonator" alt="Jsonator Demo">
</p>

## 📌 Sumário

- [⚛️ Jsonator](#️-jsonator)
  - [📌 Sumário](#-sumário)
  - [✨ Recursos](#-recursos)
  - [🚀 Tecnologias](#-tecnologias)
  - [📥 Instalação](#-instalação)
  - [🎮 Como Usar](#-como-usar)
  - [🛠️ Scripts](#️-scripts)
  - [🤝 Contribuição](#-contribuição)
  - [📄 Licença](#-licença)

---

## ✨ Recursos

- 📊 **Visualização Interativa**: Converte objetos JSON em diagramas hierárquicos usando **ReactFlow**.
- 📝 **Editor Monaco**: Edição profissional com realce de sintaxe e validação.
- 🛠️ **Ferramentas Rápidas**: Botões dedicados para **Format**, **Minify** e **Clear**.
- 🌓 **Tema Dinâmico**: Suporte nativo para modos Light e Dark com transições suaves.
- 📂 **Gestão de Arquivos**: Importação (Upload) e Exportação (Download) de arquivos `.json`.
- 📐 **Layout Automático**: Reorganização inteligente dos nós usando o algoritmo **Dagre**.
- ↔️ **Interface Flexível**: Barra lateral redimensionável para melhor conforto visual.
- 🛑 **Validação Instantânea**: Feedback imediato sobre erros de sintaxe no JSON.

## 🚀 Tecnologias

O projeto foi construído com as melhores ferramentas do ecossistema moderno:

- **Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Visualização**: [ReactFlow](https://reactflow.dev/), [Dagre](https://github.com/dagrejs/dagre)
- **Editor**: [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Ícones**: [Lucide React](https://lucide.dev/)

## 📥 Instalação

Certifique-se de ter o **Node.js** instalado em sua máquina.

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/jsonator.git

# Acesse a pasta
cd jsonator

# Instale as dependências
npm install
```

## 🎮 Como Usar

1. **Edição**: Utilize o editor Monaco na barra lateral esquerda para colar ou digitar seu JSON.
2. **Sincronização**: O diagrama à direita será atualizado automaticamente conforme você digita.
3. **Organização**: Se os nós ficarem bagunçados, clique em **Rearrange** para aplicar o layout automático.
4. **Temas**: Alterne entre o modo claro e escuro usando o botão de tema no cabeçalho.
5. **Arquivos**: Use **Upload** para carregar um arquivo local ou **Download** para salvar suas alterações.

## 🛠️ Scripts

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Cria a versão de produção otimizada. |
| `npm run preview` | Visualiza localmente o build de produção. |
| `npm run lint` | Executa a verificação do linter para garantir qualidade de código. |

## 🤝 Contribuição

Contribuições são o que fazem a comunidade open source um lugar incrível para aprender, inspirar e criar.

1. Faça um **Fork** do projeto.
2. Crie uma **Branch** para sua funcionalidade (`git checkout -b feature/AmazingFeature`).
3. Faça o **Commit** de suas alterações (`git commit -m 'Add some AmazingFeature'`).
4. Faça o **Push** para a Branch (`git push origin feature/AmazingFeature`).
5. Abra um **Pull Request**.

## 📄 Licença

Distribuído sob a licença **MIT**. Veja `LICENSE` para mais informações.

---
<p align="center">Feito com ❤️ por Carlos Henrique de Souza Rostirolla</p>
