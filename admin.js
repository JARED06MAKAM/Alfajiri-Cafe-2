// admin.js - Management Panel Infrastructure Controller

document.addEventListener('DOMContentLoaded', () => {
    // Shared structure definition variables
    const architecturalCategories = ["kibanda", "breakfast", "grills", "coastal", "beverages"];
    const placeholderTitles = {
        kibanda: ["Mukimo Supreme", "Ndengu Stew Core", "Matoke Plate", "Kamande Stew", "Omena Skillet", "Wali wa Nazi Mix", "Fried Karanga Meat", "Managu Greens Pot"],
        breakfast: ["House Milk Tea", "Sweet Potato Log", "Boiled Nduma Root", "Toasted Brown Slices", "Pancakes with Honey", "Ginger Herbal Tea", "Hot Milo Mug", "Mocha Macchiato"],
        grills: ["Smoked Beef Sausages", "Garlic Pork Chops", "Loaded Choma Fries", "Grilled Fish Fillet", "BBQ Kebab Skewers", "Pepper Steak Cut", "Crispy Chicken Wings", "Mixed Meat Platter"],
        coastal: ["Fish Curry Masala", "Mahamri Sweet Trio", "Viazi Karai Basket", "Mshakiki Beef Sticks", "Kaimati Sweet Bites", "Samosa Meat Duo", "Coconut Prawn Pot", "Ukaju Tamarind Drink"],
        beverages: ["Vanilla Bean Shake", "Dark Chocolate Drink", "Mango Fusion Juice", "Passion Fruit Extract", "Iced Latte Cup", "Pineapple Mint Brew", "Hibiscus Herbal Tea", "Chilled Tonic Soda"]
    };

    // SHARED MASTER SEED ENGINE (Ensures database alignment regardless of which view mounts first)
    function structuralDatabaseSync() {
        try {
            let currentStorage = localStorage.getItem('alfajiriMenuDataset');
            if (currentStorage) {
                let parsed = JSON.parse(currentStorage);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed;
                }
            }

            const baseCoreItems = [
                { id: "m1", title: "Classic Mixed Githeri", category: "kibanda", price: 150, desc: "Traditional slow-simmered maize and beans, layered with organic avocado slices.", img: "images/githeri.jpg" },
                { id: "m2", title: "Smoky Beef Stew", category: "kibanda", price: 220, desc: "Tender beef cubes slow-braised in spiced tomato reductions with fresh dhania.", img: "images/beef-stew.jpg" },
                { id: "m3", title: "Chapati Madondo Combo", category: "kibanda", price: 130, desc: "Two flaky yellow-layered chapatis paired with thick, seasoned yellow bean broth.", img: "images/madondo.jpg" },
                { id: "m4", title: "Ugali Sukuma & Beef", category: "kibanda", price: 200, desc: "Milled white maize ugali served with traditional lightly fried collard greens.", img: "images/ugali-beef.jpg" },
                { id: "m5", title: "Cardamom Mandazi Pair", category: "breakfast", price: 40, desc: "Two freshly fried, fluffy sweet dough pastries infused with local spices.", img: "images/mandazi.jpg" },
                { id: "m6", title: "Signature Espresso Shot", category: "breakfast", price: 120, desc: "Pure baseline premium extraction pulled from micro-roasted Arabica cherries.", img: "images/espresso.jpg" },
                { id: "m7", title: "Spanish Estate Omelette", category: "breakfast", price: 180, desc: "Three country-farm eggs whipped with local bell peppers, onions, and tomatoes.", img: "images/omelette.jpg" },
                { id: "m8", title: "Choma Goat Ribs (Half)", category: "grills", price: 650, desc: "Tender local goat cuts slow-roasted over open hardwood charcoal fires.", img: "images/nyama-choma.jpg" },
                { id: "m9", title: "Flame-Grilled Quarter Chicken", category: "grills", price: 450, desc: "Marinated chicken segment glazed in local house pili pili sauces.", img: "images/chicken-grill.jpg" },
                { id: "m10", title: "Swahili Biryani Chicken", category: "coastal", price: 500, desc: "Fragrant basmati rice layers served with heavily spiced coastal masala gravy.", img: "images/biryani.jpg" },
                { id: "m11", title: "Pilau Rice Njeri Edition", category: "coastal", price: 400, desc: "Aromatic spiced beef rice cooked with pure crushed cumin, garlic, and ginger.", img: "images/pilau.jpg" },
                { id: "m12", title: "Premium Strawberry Shake", category: "beverages", price: 250, desc: "Thick double-churned ice cream whipped with fresh sweet berry purees.", img: "images/strawberry-shake.jpg" },
                { id: "m13", title: "Fresh Chilled Lemonade", category: "beverages", price: 120, desc: "Mountain-grown lemons cold pressed with light organic sugar cane syrup.", img: "images/lemonade.jpg" }
            ];

            let compiled = [...baseCoreItems];
            let autoIndex = 14;

            architecturalCategories.forEach(cat => {
                placeholderTitles[cat].forEach((title, i) => {
                    compiled.push({
                        id: "m" + autoIndex,
                        title: title,
                        category: cat,
                        price: 100 + (i * 25),
                        desc: "Artisanal culinary item calibrated perfectly for Nairobi consumer markets using local fresh parameters.",
                        img: `images/placeholder-${cat}.jpg`
                    });
                    autoIndex++;
                });
            });

            localStorage.setItem('alfajiriMenuDataset', JSON.stringify(compiled));
            return compiled;
        } catch (err) {
            console.error("Critical core file sync array exception", err);
            return [];
        }
    }

    // Initialize execution state safely
    let productionCatalog = structuralDatabaseSync();

    const targetTableBody = document.getElementById('registryTableRows');
    const productionForm = document.getElementById('adminProductionForm');

    function refreshMatrixDisplay() {
        if (!targetTableBody) return;

        if (!Array.isArray(productionCatalog) || productionCatalog.length === 0) {
            targetTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#718096; padding:30px;">No operational rows found in active storage memory.</td></tr>`;
            return;
        }

        targetTableBody.innerHTML = productionCatalog.map(rowItem => `
            <tr>
                <td style="color:#e5a93c; font-family:monospace; font-weight:600;">${rowItem.id}</td>
                <td><strong>${rowItem.title}</strong></td>
                <td><span style="background:#1c2026; padding:4px 8px; border:1px solid #232830; border-radius:4px; font-size:0.8rem;">${rowItem.category}</span></td>
                <td>${rowItem.price}.00 Ksh</td>
                <td>
                    <button class="purge-btn" onclick="executeRowPurge('${rowItem.id}')">Drop</button>
                </td>
            </tr>
        `).join('');
    }

    if (productionForm) {
        productionForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const titleVal = document.getElementById('regTitle').value.trim();
            const categoryVal = document.getElementById('regCategory').value;
            const priceVal = parseInt(document.getElementById('regPrice').value);
            const descVal = document.getElementById('regDesc').value.trim();

            if(!titleVal || !priceVal) return;

            const uid = "m" + Date.now();
            const explicitPlaceholderPath = `images/placeholder-${categoryVal}.jpg`;

            const operationalModel = {
                id: uid,
                title: titleVal,
                category: categoryVal,
                price: priceVal,
                desc: descVal,
                img: explicitPlaceholderPath
            };

            // Read fresh data array first before pushing to eliminate background override gaps
            productionCatalog = structuralDatabaseSync();
            productionCatalog.push(operationalModel);
            localStorage.setItem('alfajiriMenuDataset', JSON.stringify(productionCatalog));

            refreshMatrixDisplay();
            productionForm.reset();
            
            if(document.getElementById('regTitle')) {
                document.getElementById('regTitle').focus();
            }
        });
    }

    window.executeRowPurge = function(itemId) {
        if (confirm(`Confirm action: Permanent extraction of item row [${itemId}] from the dataset memory?`)) {
            productionCatalog = structuralDatabaseSync().filter(target => target.id !== itemId);
            localStorage.setItem('alfajiriMenuDataset', JSON.stringify(productionCatalog));
            refreshMatrixDisplay();
        }
    };

    refreshMatrixDisplay();
});