import { hashPassword } from "../utils/security.js";

function createTimestamp() {
  return new Date().toISOString();
}

export function createSeedStore() {
  const now = createTimestamp();

  return {
    users: [
      {
        id: "user-admin",
        name: "Administrador",
        email: "admin@soujp.com",
        passwordHash: hashPassword("123456"),
        role: "admin",
        createdAt: now,
        updatedAt: now
      }
    ],
    categories: [
      {
        id: "cat-hortifruti",
        name: "Hortifrúti",
        slug: "hortifruti",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-acougue",
        name: "Açougue",
        slug: "acougue",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-frios-laticinios",
        name: "Frios e Laticínios",
        slug: "frios-e-laticinios",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-padaria",
        name: "Padaria",
        slug: "padaria",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-mercearia",
        name: "Mercearia",
        slug: "mercearia",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-bebidas",
        name: "Bebidas",
        slug: "bebidas",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-congelados",
        name: "Congelados",
        slug: "congelados",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-doces",
        name: "Doces",
        slug: "doces",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-snacks",
        name: "Snacks",
        slug: "snacks",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-cafe-manha",
        name: "Café da Manhã",
        slug: "cafe-da-manha",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-higiene-pessoal",
        name: "Higiene Pessoal",
        slug: "higiene-pessoal",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-limpeza",
        name: "Limpeza",
        slug: "limpeza",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-bebes",
        name: "Bebês",
        slug: "bebes",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-pet-shop",
        name: "Pet Shop",
        slug: "pet-shop",
        active: true,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "cat-farmacia",
        name: "Farmácia",
        slug: "farmacia",
        active: true,
        createdAt: now,
        updatedAt: now
      }
    ],
    promotions: [
      {
        id: "promo-tomate",
        name: "Tomate Italiano",
        description: "Tomate fresco selecionado para saladas e molho caseiro.",
        imageUrl: "/uploads/promo-tomate.svg",
        oldPrice: 9.99,
        promotionalPrice: 6.49,
        categoryId: "cat-hortifruti",
        whatsappMessage: "Ola! Tenho interesse na promocao de Tomate Italiano.",
        active: true,
        featured: true,
        startDate: now,
        endDate: "",
        createdAt: now,
        updatedAt: now
      },
      {
        id: "promo-patinho",
        name: "Patinho Bovino",
        description: "Corte fresco ideal para moer, grelhar ou assar no dia a dia.",
        imageUrl: "/uploads/promo-patinho.svg",
        oldPrice: 42.9,
        promotionalPrice: 34.99,
        categoryId: "cat-acougue",
        whatsappMessage: "Ola! Quero saber mais sobre a promocao de Patinho Bovino.",
        active: true,
        featured: true,
        startDate: now,
        endDate: "",
        createdAt: now,
        updatedAt: now
      },
      {
        id: "promo-arroz",
        name: "Arroz Tipo 1 5kg",
        description: "Pacote de arroz branco tipo 1 para abastecer a despensa.",
        imageUrl: "/uploads/promo-arroz.svg",
        oldPrice: 29.9,
        promotionalPrice: 24.9,
        categoryId: "cat-mercearia",
        whatsappMessage: "Ola! Vi a oferta de Arroz Tipo 1 5kg e gostaria de confirmar.",
        active: true,
        featured: false,
        startDate: now,
        endDate: "",
        createdAt: now,
        updatedAt: now
      }
    ],
    settings: {
      id: "settings-main",
      marketName: "SouJP Supermercado",
      logoUrl: "",
      whatsappNumber: "5565999999999",
      address: "Rua Principal, 100 - Centro",
      primaryColor: "#dd3d26",
      secondaryColor: "#ffc84d",
      updatedAt: now
    }
  };
}
