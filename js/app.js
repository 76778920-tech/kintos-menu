// js/app.js

// ============================
// Imágenes de los platos
// ============================
// Cambia los nombres por los que tengas en /img si son distintos.
const itemImages = {
  P001: "img/pollo_entero.jpg",
  P002: "img/medio_pollo.jpg",
  P003: "img/cuarto_pollo.jpg",
  C001: "img/combo_familiar.jpg",
  C002: "img/combo_pareja.jpg",
  S001: "img/papas.jpg",
  S002: "img/ensalada.jpg",
  B001: "img/inca_kola.jpg",
  B002: "img/coca_cola.jpg",
  B003: "img/agua.jpg"
};

// ============================
// Datos de menú Kinto´s
// ============================
const menuData = {
  // ESPAÑOL
  es: {
    label: "Español",
    flag: "🇵🇪",
    currency: "S/",
    categories: [
      {
        id: "pollos",
        name: "Pollos a la brasa",
        items: [
          {
            code: "P001",
            name: "1 pollo + papas + ensalada",
            description:
              "Pollo a la brasa entero marinado 24 h, acompañado de papas fritas y ensalada fresca.",
            price: 59.9
          },
          {
            code: "P002",
            name: "1/2 pollo + papas + ensalada",
            description:
              "Media porción ideal para 2 personas, con guarnición clásica.",
            price: 39.9
          },
          {
            code: "P003",
            name: "1/4 de pollo + papas + ensalada",
            description:
              "Porción individual perfecta para disfrutar el sabor de Kinto´s.",
            price: 22.9
          }
        ]
      },
      {
        id: "combos",
        name: "Combos Kinto´s",
        items: [
          {
            code: "C001",
            name: "Combo familiar",
            description:
              "1 pollo + papas familiares + ensalada + 1 bebida 1.5 L.",
            price: 79.9
          },
          {
            code: "C002",
            name: "Combo pareja",
            description:
              "1/2 pollo + papas medianas + ensalada + 2 bebidas personales.",
            price: 49.9
          }
        ]
      },
      {
        id: "porciones",
        name: "Porciones",
        items: [
          {
            code: "S001",
            name: "Papas fritas familiares",
            description: "Papas fritas crocantes para compartir.",
            price: 12.0
          },
          {
            code: "S002",
            name: "Ensalada fresca",
            description:
              "Ensalada de la casa con lechuga, tomate y zanahoria.",
            price: 8.0
          }
        ]
      },
      {
        id: "bebidas",
        name: "Bebidas",
        items: [
          {
            code: "B001",
            name: "Inca Kola 500 ml",
            description: "Gaseosa peruana tradicional.",
            price: 6.0
          },
          {
            code: "B002",
            name: "Coca Cola 1.5 L",
            description: "Gaseosa clásica para compartir.",
            price: 10.0
          },
          {
            code: "B003",
            name: "Agua sin gas 500 ml",
            description: "Agua mineral embotellada.",
            price: 4.0
          }
        ]
      }
    ]
  },

  // ENGLISH
  en: {
    label: "English",
    flag: "🇺🇸",
    currency: "S/",
    categories: [
      {
        id: "pollos",
        name: "Rotisserie chicken",
        items: [
          {
            code: "P001",
            name: "Whole chicken + fries + salad",
            description:
              "Whole Peruvian-style rotisserie chicken, served with crispy fries and fresh salad.",
            price: 59.9
          },
          {
            code: "P002",
            name: "Half chicken + fries + salad",
            description:
              "Half portion, ideal for two guests, with classic sides.",
            price: 39.9
          },
          {
            code: "P003",
            name: "Quarter chicken + fries + salad",
            description:
              "Individual portion to enjoy Kinto´s flavor.",
            price: 22.9
          }
        ]
      },
      {
        id: "combos",
        name: "Kinto´s combos",
        items: [
          {
            code: "C001",
            name: "Family combo",
            description:
              "1 whole chicken + family fries + salad + 1 drink (1.5 L).",
            price: 79.9
          },
          {
            code: "C002",
            name: "Couple combo",
            description:
              "1/2 chicken + medium fries + salad + 2 soft drinks.",
            price: 49.9
          }
        ]
      },
      {
        id: "porciones",
        name: "Sides",
        items: [
          {
            code: "S001",
            name: "Family french fries",
            description: "Crispy french fries to share.",
            price: 12.0
          },
          {
            code: "S002",
            name: "Fresh salad",
            description:
              "House salad with lettuce, tomato and carrot.",
            price: 8.0
          }
        ]
      },
      {
        id: "bebidas",
        name: "Drinks",
        items: [
          {
            code: "B001",
            name: "Inca Kola 500 ml",
            description: "Traditional Peruvian soda.",
            price: 6.0
          },
          {
            code: "B002",
            name: "Coca Cola 1.5 L",
            description: "Classic soda to share.",
            price: 10.0
          },
          {
            code: "B003",
            name: "Still water 500 ml",
            description: "Bottled mineral water.",
            price: 4.0
          }
        ]
      }
    ]
  },

  // PORTUGUÉS
  pt: {
    label: "Português",
    flag: "🇧🇷",
    currency: "S/",
    categories: [
      {
        id: "pollos",
        name: "Frango assado",
        items: [
          {
            code: "P001",
            name: "Frango inteiro + batatas + salada",
            description:
              "Frango assado ao estilo peruano, com batatas crocantes e salada fresca.",
            price: 59.9
          },
          {
            code: "P002",
            name: "1/2 frango + batatas + salada",
            description:
              "Meia porção ideal para duas pessoas, com acompanhamentos clássicos.",
            price: 39.9
          },
          {
            code: "P003",
            name: "1/4 de frango + batatas + salada",
            description:
              "Porção individual para saborear o gosto de Kinto´s.",
            price: 22.9
          }
        ]
      },
      {
        id: "combos",
        name: "Combos Kinto´s",
        items: [
          {
            code: "C001",
            name: "Combo familiar",
            description:
              "1 frango inteiro + batatas família + salada + 1 refrigerante de 1,5 L.",
            price: 79.9
          },
          {
            code: "C002",
            name: "Combo casal",
            description:
              "1/2 frango + batatas médias + salada + 2 refrigerantes individuais.",
            price: 49.9
          }
        ]
      },
      {
        id: "porciones",
        name: "Porções",
        items: [
          {
            code: "S001",
            name: "Batatas fritas familiares",
            description:
              "Batatas fritas crocantes para compartilhar.",
            price: 12.0
          },
          {
            code: "S002",
            name: "Salada fresca",
            description:
              "Salada da casa com alface, tomate e cenoura.",
            price: 8.0
          }
        ]
      },
      {
        id: "bebidas",
        name: "Bebidas",
        items: [
          {
            code: "B001",
            name: "Inca Kola 500 ml",
            description: "Refrigerante peruano tradicional.",
            price: 6.0
          },
          {
            code: "B002",
            name: "Coca Cola 1,5 L",
            description: "Refrigerante clássico para compartilhar.",
            price: 10.0
          },
          {
            code: "B003",
            name: "Água sem gás 500 ml",
            description: "Água mineral engarrafada.",
            price: 4.0
          }
        ]
      }
    ]
  },

  // FRANCÉS
  fr: {
    label: "Français",
    flag: "🇫🇷",
    currency: "S/",
    categories: [
      {
        id: "pollos",
        name: "Poulet rôti",
        items: [
          {
            code: "P001",
            name: "Poulet entier + frites + salade",
            description:
              "Poulet rôti à la péruvienne, servi avec frites croustillantes et salade fraîche.",
            price: 59.9
          },
          {
            code: "P002",
            name: "Demi-poulet + frites + salade",
            description:
              "Demi-portion idéale pour deux personnes, avec garnitures classiques.",
            price: 39.9
          },
          {
            code: "P003",
            name: "Quart de poulet + frites + salade",
            description:
              "Portion individuelle pour découvrir la saveur de Kinto´s.",
            price: 22.9
          }
        ]
      },
      {
        id: "combos",
        name: "Menus Kinto´s",
        items: [
          {
            code: "C001",
            name: "Menu familial",
            description:
              "1 poulet entier + frites familiales + salade + 1 boisson 1,5 L.",
            price: 79.9
          },
          {
            code: "C002",
            name: "Menu duo",
            description:
              "1/2 poulet + frites moyennes + salade + 2 boissons individuelles.",
            price: 49.9
          }
        ]
      },
      {
        id: "porciones",
        name: "Accompagnements",
        items: [
          {
            code: "S001",
            name: "Frites familiales",
            description: "Frites croustillantes à partager.",
            price: 12.0
          },
          {
            code: "S002",
            name: "Salade fraîche",
            description:
              "Salade de la maison avec laitue, tomate et carotte.",
            price: 8.0
          }
        ]
      },
      {
        id: "bebidas",
        name: "Boissons",
        items: [
          {
            code: "B001",
            name: "Inca Kola 500 ml",
            description:
              "Boisson gazeuse péruvienne traditionnelle.",
            price: 6.0
          },
          {
            code: "B002",
            name: "Coca Cola 1,5 L",
            description:
              "Boisson gazeuse classique à partager.",
            price: 10.0
          },
          {
            code: "B003",
            name: "Eau plate 500 ml",
            description: "Eau minérale en bouteille.",
            price: 4.0
          }
        ]
      }
    ]
  },

  // DEUTSCH
  de: {
    label: "Deutsch",
    flag: "🇩🇪",
    currency: "S/",
    categories: [
      {
        id: "pollos",
        name: "Brathähnchen",
        items: [
          {
            code: "P001",
            name: "Ganzes Hähnchen + Pommes + Salat",
            description:
              "Peruanisches Grillhähnchen, serviert mit knusprigen Pommes und frischem Salat.",
            price: 59.9
          },
          {
            code: "P002",
            name: "Halbes Hähnchen + Pommes + Salat",
            description:
              "Halbe Portion, ideal für zwei Personen, mit klassischen Beilagen.",
            price: 39.9
          },
          {
            code: "P003",
            name: "Viertel Hähnchen + Pommes + Salat",
            description:
              "Einzelportion, um den Geschmack von Kinto´s zu genießen.",
            price: 22.9
          }
        ]
      },
      {
        id: "combos",
        name: "Kinto´s Menüs",
        items: [
          {
            code: "C001",
            name: "Familien-Menü",
            description:
              "1 ganzes Hähnchen + Familien-Pommes + Salat + 1 Getränk (1,5 L).",
            price: 79.9
          },
          {
            code: "C002",
            name: "Paar-Menü",
            description:
              "1/2 Hähnchen + mittlere Pommes + Salat + 2 Getränke.",
            price: 49.9
          }
        ]
      },
      {
        id: "porciones",
        name: "Beilagen",
        items: [
          {
            code: "S001",
            name: "Familien-Pommes",
            description:
              "Knusprige Pommes frites zum Teilen.",
            price: 12.0
          },
          {
            code: "S002",
            name: "Frischer Salat",
            description:
              "Haussalat mit Blattsalat, Tomaten und Karotten.",
            price: 8.0
          }
        ]
      },
      {
        id: "bebidas",
        name: "Getränke",
        items: [
          {
            code: "B001",
            name: "Inca Kola 500 ml",
            description:
              "Traditionelle peruanische Limonade.",
            price: 6.0
          },
          {
            code: "B002",
            name: "Coca Cola 1,5 L",
            description:
              "Klassische Limonade zum Teilen.",
            price: 10.0
          },
          {
            code: "B003",
            name: "Stilles Wasser 500 ml",
            description:
              "Mineralwasser in der Flasche.",
            price: 4.0
          }
        ]
      }
    ]
  },

  // ITALIANO
  it: {
    label: "Italiano",
    flag: "🇮🇹",
    currency: "S/",
    categories: [
      {
        id: "pollos",
        name: "Pollo allo spiedo",
        items: [
          {
            code: "P001",
            name: "Pollo intero + patatine + insalata",
            description:
              "Pollo allo spiedo in stile peruviano, con patatine croccanti e insalata fresca.",
            price: 59.9
          },
          {
            code: "P002",
            name: "1/2 pollo + patatine + insalata",
            description:
              "Mezza porzione ideale per due persone, con contorni classici.",
            price: 39.9
          },
          {
            code: "P003",
            name: "1/4 di pollo + patatine + insalata",
            description:
              "Porzione individuale per assaggiare il sapore di Kinto´s.",
            price: 22.9
          }
        ]
      },
      {
        id: "combos",
        name: "Combo Kinto´s",
        items: [
          {
            code: "C001",
            name: "Combo famiglia",
            description:
              "1 pollo intero + patatine formato famiglia + insalata + 1 bibita da 1,5 L.",
            price: 79.9
          },
          {
            code: "C002",
            name: "Combo coppia",
            description:
              "1/2 pollo + patatine medie + insalata + 2 bibite individuali.",
            price: 49.9
          }
        ]
      },
      {
        id: "porciones",
        name: "Contorni",
        items: [
          {
            code: "S001",
            name: "Patatine fritte famiglia",
            description:
              "Patatine fritte croccanti da condividere.",
            price: 12.0
          },
          {
            code: "S002",
            name: "Insalata fresca",
            description:
              "Insalata della casa con lattuga, pomodoro e carota.",
            price: 8.0
          }
        ]
      },
      {
        id: "bebidas",
        name: "Bevande",
        items: [
          {
            code: "B001",
            name: "Inca Kola 500 ml",
            description:
              "Bibita tradizionale peruviana.",
            price: 6.0
          },
          {
            code: "B002",
            name: "Coca Cola 1,5 L",
            description:
              "Bibita classica da condividere.",
            price: 10.0
          },
          {
            code: "B003",
            name: "Acqua naturale 500 ml",
            description:
              "Acqua minerale in bottiglia.",
            price: 4.0
          }
        ]
      }
    ]
  },

  // CHINO
  zh: {
    label: "中文",
    flag: "🇨🇳",
    currency: "S/",
    categories: [
      {
        id: "pollos",
        name: "秘鲁烤鸡",
        items: [
          {
            code: "P001",
            name: "整只烤鸡 + 薯条 + 沙拉",
            description:
              "秘鲁风味烤鸡，配酥脆薯条和新鲜沙拉。",
            price: 59.9
          },
          {
            code: "P002",
            name: "半只烤鸡 + 薯条 + 沙拉",
            description:
              "适合两人的半只烤鸡套餐，附经典配菜。",
            price: 39.9
          },
          {
            code: "P003",
            name: "四分之一烤鸡 + 薯条 + 沙拉",
            description:
              "单人份，适合第一次品尝 Kinto´s 风味。",
            price: 22.9
          }
        ]
      },
      {
        id: "combos",
        name: "Kinto´s 套餐",
        items: [
          {
            code: "C001",
            name: "家庭套餐",
            description:
              "1 只烤鸡 + 家庭装薯条 + 沙拉 + 1.5 升饮料。",
            price: 79.9
          },
          {
            code: "C002",
            name: "双人套餐",
            description:
              "1/2 只烤鸡 + 中份薯条 + 沙拉 + 2 杯饮料。",
            price: 49.9
          }
        ]
      },
      {
        id: "porciones",
        name: "配菜",
        items: [
          {
            code: "S001",
            name: "家庭装薯条",
            description:
              "适合分享的酥脆薯条。",
            price: 12.0
          },
          {
            code: "S002",
            name: "新鲜沙拉",
            description:
              "生菜、番茄和胡萝卜的招牌沙拉。",
            price: 8.0
          }
        ]
      },
      {
        id: "bebidas",
        name: "饮料",
        items: [
          {
            code: "B001",
            name: "因卡可乐 500 ml",
            description:
              "传统秘鲁汽水饮料。",
            price: 6.0
          },
          {
            code: "B002",
            name: "可口可乐 1.5 L",
            description:
              "经典碳酸饮料，适合分享。",
            price: 10.0
          },
          {
            code: "B003",
            name: "矿泉水 500 ml",
            description:
              "瓶装矿泉水。",
            price: 4.0
          }
        ]
      }
    ]
  },

  // JAPANESE
  ja: {
    label: "日本語",
    flag: "🇯🇵",
    currency: "S/",
    categories: [
      {
        id: "pollos",
        name: "ペルー風ロティサリーチキン",
        items: [
          {
            code: "P001",
            name: "丸ごとチキン + フライドポテト + サラダ",
            description:
              "ペルー風ローストチキン。クリスピーなポテトと新鮮なサラダ付き。",
            price: 59.9
          },
          {
            code: "P002",
            name: "1/2 チキン + フライドポテト + サラダ",
            description:
              "2 名様にぴったりのハーフサイズセット。",
            price: 39.9
          },
          {
            code: "P003",
            name: "1/4 チキン + フライドポテト + サラダ",
            description:
              "Kinto´s の味を楽しめる一人前セット。",
            price: 22.9
          }
        ]
      },
      {
        id: "combos",
        name: "Kinto´s コンボ",
        items: [
          {
            code: "C001",
            name: "ファミリーコンボ",
            description:
              "チキン 1 羽 + ファミリーサイズポテト + サラダ + 1.5 L ドリンク。",
            price: 79.9
          },
          {
            code: "C002",
            name: "カップルコンボ",
            description:
              "1/2 チキン + ミディアムポテト + サラダ + ドリンク 2 杯。",
            price: 49.9
          }
        ]
      },
      {
        id: "porciones",
        name: "サイドメニュー",
        items: [
          {
            code: "S001",
            name: "ファミリーフライドポテト",
            description:
              "みんなでシェアできるフライドポテト。",
            price: 12.0
          },
          {
            code: "S002",
            name: "フレッシュサラダ",
            description:
              "レタス、トマト、ニンジン入りの自家製サラダ。",
            price: 8.0
          }
        ]
      },
      {
        id: "bebidas",
        name: "ドリンク",
        items: [
          {
            code: "B001",
            name: "インカコーラ 500 ml",
            description:
              "ペルーの伝統的なソフトドリンク。",
            price: 6.0
          },
          {
            code: "B002",
            name: "コカ・コーラ 1.5 L",
            description:
              "みんなでシェアできる定番炭酸飲料。",
            price: 10.0
          },
          {
            code: "B003",
            name: "ミネラルウォーター 500 ml",
            description:
              "ボトル入りミネラルウォーター。",
            price: 4.0
          }
        ]
      }
    ]
  },

  // KOREAN
  ko: {
    label: "한국어",
    flag: "🇰🇷",
    currency: "S/",
    categories: [
      {
        id: "pollos",
        name: "페루식 로티세리 치킨",
        items: [
          {
            code: "P001",
            name: "통닭 + 감자튀김 + 샐러드",
            description:
              "페루 스타일 로스트 치킨, 바삭한 감자튀김과 신선한 샐러드와 함께 제공됩니다.",
            price: 59.9
          },
          {
            code: "P002",
            name: "1/2 치킨 + 감자튀김 + 샐러드",
            description:
              "2인을 위한 하프 세트, 클래식한 사이드 포함.",
            price: 39.9
          },
          {
            code: "P003",
            name: "1/4 치킨 + 감자튀김 + 샐러드",
            description:
              "Kinto´s의 맛을 즐길 수 있는 1인용 세트.",
            price: 22.9
          }
        ]
      },
      {
        id: "combos",
        name: "Kinto´s 콤보",
        items: [
          {
            code: "C001",
            name: "패밀리 콤보",
            description:
              "통닭 1마리 + 패밀리 사이즈 감자튀김 + 샐러드 + 1.5 L 음료.",
            price: 79.9
          },
          {
            code: "C002",
            name: "커플 콤보",
            description:
              "1/2 치킨 + 미디엄 감자튀김 + 샐러드 + 음료 2잔.",
            price: 49.9
          }
        ]
      },
      {
        id: "porciones",
        name: "사이드",
        items: [
          {
            code: "S001",
            name: "패밀리 감자튀김",
            description:
              "여러 명이 함께 나누어 먹기 좋은 감자튀김.",
            price: 12.0
          },
          {
            code: "S002",
            name: "신선한 샐러드",
            description:
              "양상추, 토마토, 당근이 들어간 하우스 샐러드.",
            price: 8.0
          }
        ]
      },
      {
        id: "bebidas",
        name: "음료",
        items: [
          {
            code: "B001",
            name: "잉카 콜라 500 ml",
            description:
              "전통적인 페루 탄산음료.",
            price: 6.0
          },
          {
            code: "B002",
            name: "코카콜라 1.5 L",
            description:
              "여러 명이 함께 마시기 좋은 클래식 탄산음료.",
            price: 10.0
          },
          {
            code: "B003",
            name: "생수 500 ml",
            description:
              "병에 담긴 미네랄 워터.",
            price: 4.0
          }
        ]
      }
    ]
  }
};

let currentLanguage = null;

document.addEventListener("DOMContentLoaded", () => {
  const languageScreen = document.getElementById("language-screen");
  const menuScreen = document.getElementById("menu-screen");
  const languageButtonsContainer = document.getElementById("language-buttons");
  const selectedLanguageLabel = document.getElementById("selected-language");
  const categoryList = document.getElementById("category-list");
  const itemList = document.getElementById("item-list");
  const backToLanguagesBtn = document.getElementById("back-to-languages");

  // Crear botones de idioma dinámicamente
  Object.keys(menuData).forEach((langCode) => {
    const lang = menuData[langCode];
    const btn = document.createElement("button");
    btn.className = "lang-btn";
    btn.innerHTML = `<span class="flag">${lang.flag}</span> <span>${lang.label}</span>`;
    btn.addEventListener("click", () => setLanguage(langCode));
    languageButtonsContainer.appendChild(btn);
  });

  function setLanguage(langCode) {
    currentLanguage = langCode;
    const lang = menuData[langCode];

    selectedLanguageLabel.textContent = `${lang.flag} ${lang.label}`;

    languageScreen.classList.add("hidden");
    menuScreen.classList.remove("hidden");

    renderCategories(true);
  }

  function renderCategories(selectFirst = false) {
    const lang = menuData[currentLanguage];
    categoryList.innerHTML = "";

    lang.categories.forEach((cat, index) => {
      const btn = document.createElement("button");
      btn.className = "category-btn";
      btn.textContent = cat.name;

      btn.addEventListener("click", () => {
        const allButtons = categoryList.querySelectorAll(".category-btn");
        allButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderItems(cat);
      });

      categoryList.appendChild(btn);

      if (selectFirst && index === 0) {
        btn.classList.add("active");
        renderItems(cat);
      }
    });

    if (!selectFirst) {
      itemList.innerHTML =
        '<p class="hint">Seleccione una categoría para ver los platos.</p>';
    }
  }

  // Renderizar platos con foto de fondo
  function renderItems(category) {
    const lang = menuData[currentLanguage];
    itemList.innerHTML = "";

    category.items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "item-card";

      const imageSrc = itemImages[item.code] || "img/plato_default.jpg";

      // Fondo con la foto del plato y un degradado oscuro
      card.style.backgroundImage = `
        linear-gradient(120deg, rgba(15,23,42,0.92), rgba(15,23,42,0.6)),
        url("${imageSrc}")
      `;
      card.style.backgroundSize = "cover";
      card.style.backgroundPosition = "center";

      card.innerHTML = `
        <div class="item-body">
          <div class="item-header">
            <h3>${item.name}</h3>
            <span class="price">${lang.currency} ${item.price.toFixed(2)}</span>
          </div>
          <p class="description">${item.description}</p>
        </div>
      `;

      itemList.appendChild(card);
    });
  }

  backToLanguagesBtn.addEventListener("click", () => {
    menuScreen.classList.add("hidden");
    languageScreen.classList.remove("hidden");
    currentLanguage = null;
  });
});
