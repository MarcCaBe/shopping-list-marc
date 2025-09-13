let shoppingList = []

let firstProduct = { 
    item: "Paquete de pañuelos", 
    quantity: 20, 
    comprado: false
}

shoppingList.push(firstProduct);

let secondProduct = { 
    item: "Paquetes de Galletas Rebuenas", 
    quantity: 2, 
    comprado: false
}

shoppingList.push(secondProduct);

let ThirdProduct = { 
    item: "Kit Kat", 
    quantity: 4, 
    comprado: false
}

shoppingList.push(ThirdProduct);

let fourthProduct = { 
    item: "Sacapuntas", 
    quantity: 1, 
    comprado: false
}

shoppingList.push(fourthProduct);

function addItem (list, item, quantity) {
    let newProduct = {
        item: item,
        quantity: quantity,
        comprado: false
    }
    list.push(newProduct)
    return list;
}

shoppingList = addItem(shoppingList, "Servilletas", 6)

console.table(shoppingList);

