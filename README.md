# Plano de Leitura Bíblica - Método do Avó

Um aplicativo web moderno para acompanhar a leitura da Bíblia em um ano, baseado no método criado pelo avó do desenvolvedor.

## 🎯 Características

- **Plano Estruturado**: 12 meses de leitura bíblica cuidadosamente organizada
- **Rastreamento de Progresso**: Marque os meses conforme os completa
- **Interface Minimalista**: Design limpo e contemplativo
- **Persistência Local**: Seu progresso é salvo automaticamente no navegador
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile

## 📖 Sobre o Método

O método do avó divide a Bíblia em 12 meses, balanceando diferentes tipos de livros:
- Livros históricos do Antigo Testamento
- Livros de sabedoria e poesia
- Livros proféticos
- Evangelhos e epístolas do Novo Testamento

Cada mês contém uma seleção equilibrada de leituras para uma experiência completa ao longo do ano.

## 🚀 Como Usar

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/bible-reading-app.git
cd bible-reading-app

# Instale as dependências
pnpm install

# Inicie o servidor de desenvolvimento
pnpm dev
```

O aplicativo estará disponível em `http://localhost:3000`

### Build para Produção

```bash
pnpm build
pnpm preview
```

## 🛠️ Stack Tecnológico

- **React 19**: Framework UI moderno
- **TypeScript**: Type safety
- **Tailwind CSS 4**: Estilização utilitária
- **Vite**: Build tool rápido
- **Shadcn/ui**: Componentes de UI prontos

## 📁 Estrutura do Projeto

```
client/
├── public/
│   └── bible-reading-plan.json    # Dados do plano de leitura
├── src/
│   ├── components/
│   │   └── MonthCard.tsx           # Card para cada mês
│   ├── hooks/
│   │   └── useBibleProgress.ts     # Hook para gerenciar progresso
│   ├── pages/
│   │   └── Home.tsx                # Página principal
│   ├── App.tsx                     # Componente raiz
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Estilos globais
└── index.html                      # HTML base
```

## 🎨 Design

O aplicativo segue a filosofia de **Minimalismo Espiritual Contemporâneo**:
- Paleta neutra com acento em âmbar dourado
- Espaço em branco generoso para contemplação
- Tipografia hierárquica (Playfair Display + Inter)
- Transições suaves e interações intuitivas

## 💾 Dados

O plano de leitura é armazenado em `client/public/bible-reading-plan.json` e carregado dinamicamente. O progresso do usuário é salvo no localStorage do navegador.

## 📝 Licença

MIT

## 🙏 Créditos

Baseado no método de leitura bíblica criado pelo avó do desenvolvedor.
