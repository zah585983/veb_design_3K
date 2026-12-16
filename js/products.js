const products = {
    cages: [
        {
            image: 1,
            name: "Деревянный с вторым этажом",
            description: "Из натурального эко-материала со встроенным домиком и удобным трапиком.",
            price: 10000
        },
        {
            image: 2,
            name: "Металлический",
            description: "Сборная конструкция из прочных металлических прутьев с дверцей.",
            price: 4000
        },
        {
            image: 3,
            name: "Деревянный",
            description: "Экологичный вольер из натурального дерева в едином эко-стиле.",
            price: 7000
        }
    ],

    bowls: [
        {
            image: 4,
            name: "Керамическая",
            description: "Изготавливается из обожженной глины, покрытой глазурью.",
            price: 1500
        },
        {
            image: 5,
            name: "Металлическая",
            description: "Легкая миска из пищевой стали.",
            price: 800
        },
        {
            image: 6,
            name: "Автоматическая",
            description: "Конструкция с резервуаром для автоматической подачи корма.",
            price: 4500
        }
    ],

    food: [
        {
            image: 7,
            name: "Гранулированный корм",
            description: "Сбалансированный состав из травяных гранул, злаков и витаминных добавок.",
            price: 1000
        },
        {
            image: 8,
            name: "Луговое сено",
            description: "Необходимый элемент для правильного пищеварения питомца.",
            price: 500
        },
        {
            image: 9,
            name: "Злаковые лакомства",
            description: "Дополнение к основному рациону питомца.",
            price: null
        }
    ],

    toys: [
        {
            image: 10,
            name: "Морковка-грызунка",
            description: "Помогает питомцу стачивать зубы и спасает от скуки.",
            price: 400
        },
        {
            image: 11,
            name: "Плетеный шар из лозы",
            description: "Экологичный шар из натуральных растительных волокон.",
            price: 800
        },
        {
            image: 12,
            name: "Деревянный тоннель",
            description: "Уютный тоннель из натурального дерева для активных игр.",
            price: null
        }
    ]
};

const productList = document.getElementById("product-list");

const cart = new Set(
    JSON.parse(localStorage.getItem("rabbitCart") || "[]")
);

function showProducts(category) {
    productList.innerHTML = products[category].map(product => {
        const added = cart.has(product.image);

        return `
            <div class="col-12 col-md-6 col-lg-4">
                <article class="product-card">

                    <img src="img/bootstrap/${product.image}.png"
                         alt="${product.name}">

                    <h2>${product.name}</h2>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <p class="price">
                        ${product.price === null
                            ? "Цена уточняется"
                            : `Стоимость: ${product.price}₽`}
                    </p>

                    <button class="cart-btn ${added ? "added" : ""}"
                            data-id="${product.image}">
                        ${added
                            ? "Добавлено в корзину ✓"
                            : "Добавить в корзину"}
                    </button>

                </article>
            </div>
        `;
    }).join("");
}

document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".category").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        showProducts(button.dataset.category);
    });
});


productList.addEventListener("click", event => {
    const button = event.target.closest(".cart-btn");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (cart.has(id)) {
        cart.delete(id);
        button.classList.remove("added");
        button.textContent = "Добавить в корзину";
    } else {
        cart.add(id);
        button.classList.add("added");
        button.textContent = "Добавлено в корзину ✓";
    }

    localStorage.setItem("rabbitCart", JSON.stringify([...cart]));
});

showProducts("cages");