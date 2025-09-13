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

console.table(shoppingList);